import { render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";
import MemberResultsTable from "../../src/components/tables/MemberResultsTable.jsx";
import UsersAdmin from "../../src/components/tables/UsersAdmin.jsx";
import { saveAuth } from "../../src/services/AuthService.jsx";

const result = { id: 42, draw_name: "Nornes", category_name: "amour", question: "<script>alert(1)</script>", created_at: "2026-12-02T12:00:00Z" };
const member = { id: 8, firstname: "Théoa", email: "membre@example.test", role: "member" };
function reply(body, status = 200) { return { status, json: async () => body }; }

beforeEach(() => vi.stubGlobal("fetch", vi.fn()));

describe("Historique personnel", () => {
  it("affiche le chargement avant les résultats", () => {
    render(<MemberResultsTable results={[]} loading onDelete={vi.fn()} />);
    expect(screen.getByText("Chargement des tirages...")).toBeVisible();
    expect(screen.queryByText("Aucun tirage enregistré pour le moment.")).not.toBeInTheDocument();
  });

  it("explique l'absence de tirage dans un historique vide", () => {
    render(<MemberResultsTable results={[]} loading={false} onDelete={vi.fn()} />);
    expect(screen.getByText("Aucun tirage enregistré pour le moment.")).toBeVisible();
  });

  it("affiche la question comme du texte et transmet le bon identifiant à la suppression", async () => {
    const remove = vi.fn();
    render(<MemberResultsTable results={[result]} loading={false} onDelete={remove} />);
    const row = screen.getByRole("row", { name: /Nornes/ });
    expect(within(row).getByText(result.question)).toBeInTheDocument();
    expect(row.querySelector("script")).toBeNull();
    await userEvent.setup().click(within(row).getByRole("button", { name: "Supprimer" }));
    expect(remove).toHaveBeenCalledExactlyOnceWith(42);
  });

  it("affiche des textes de remplacement si la question et la date sont absentes", () => {
    render(<MemberResultsTable results={[{ ...result, question: null, created_at: null }]} loading={false} onDelete={vi.fn()} />);
    const row = screen.getByRole("row", { name: /Nornes/ });
    expect(within(row).getByText("Date inconnue")).toBeInTheDocument();
    expect(within(row).getByText("Sans question")).toBeInTheDocument();
  });
});

describe("Gestion des comptes dans l'interface administrateur", () => {
  beforeEach(() => {
    saveAuth({ id: 1, role: "admin" }, "jwt-admin");
    fetch.mockResolvedValue(reply({ success: true, users: [member] }));
  });

  it("charge et affiche le prénom, l'adresse et le rôle du compte", async () => {
    render(<UsersAdmin />);
    const row = await screen.findByRole("row", { name: /membre@example.test/ });
    expect(within(row).getByText("Théoa")).toBeInTheDocument();
    expect(fetch).toHaveBeenCalledWith("http://api.test/api/admin/users", expect.objectContaining({ headers: expect.objectContaining({ Authorization: "Bearer jwt-admin" }) }));
  });

  it("affiche le refus de chargement renvoyé par l'API", async () => {
    fetch.mockResolvedValue(reply({ success: false, message: "Accès administrateur refusé." }, 403));
    render(<UsersAdmin />);
    expect(await screen.findByText("Accès administrateur refusé.")).toBeVisible();
  });

  it("envoie le changement de rôle et recharge la liste après confirmation", async () => {
    fetch.mockResolvedValueOnce(reply({ success: true, users: [member] }))
      .mockResolvedValueOnce(reply({ success: true }))
      .mockResolvedValue(reply({ success: true, users: [{ ...member, role: "admin" }] }));
    render(<UsersAdmin />);
    const row = await screen.findByRole("row", { name: /membre@example.test/ });
    await userEvent.setup().click(within(row).getByRole("button", { name: "Admin" }));
    expect(await screen.findByText("Rôle mis à jour.")).toBeVisible();
    expect(fetch).toHaveBeenCalledWith("http://api.test/api/admin/users/8/role", expect.objectContaining({ method: "PUT", body: JSON.stringify({ role: "admin" }) }));
  });

  it.each([false, true])("respecte le choix de confirmation avant suppression (%s)", async (confirmed) => {
    vi.spyOn(window, "confirm").mockReturnValue(confirmed);
    fetch.mockResolvedValueOnce(reply({ success: true, users: [member] }))
      .mockResolvedValueOnce(reply({ success: true }))
      .mockResolvedValue(reply({ success: true, users: [] }));
    render(<UsersAdmin />);
    const row = await screen.findByRole("row", { name: /membre@example.test/ });
    await userEvent.setup().click(within(row).getByRole("button", { name: "Supprimer" }));
    expect(window.confirm).toHaveBeenCalledWith("Supprimer cet utilisateur ?");
    if (confirmed) {
      expect(await screen.findByText("Utilisateur supprimé.")).toBeVisible();
      expect(fetch).toHaveBeenCalledWith("http://api.test/api/admin/users/8", expect.objectContaining({ method: "DELETE" }));
    } else {
      expect(fetch).toHaveBeenCalledTimes(1);
      expect(screen.queryByText("Utilisateur supprimé.")).not.toBeInTheDocument();
    }
  });
});
