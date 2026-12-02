import { act, fireEvent, render, screen, within } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter, Route, Routes } from "react-router";
import { beforeEach, describe, expect, it, vi } from "vitest";
import RuneForm from "../../src/components/forms/RuneForm.jsx";
import RunesManagement from "../../src/pages/admin/RunesManagement.jsx";
import RunesTable from "../../src/components/tables/RunesTable.jsx";
import LastDraws from "../../src/components/pages/admin/LastDraws.jsx";
import { saveAuth } from "../../src/services/AuthService.jsx";

const alpha = { id: 1, nom: "Rune Alpha", symbole: "ᚠ", aettir: "Freyr", etat: "droite", description_courte: "Description Alpha", description_generale: "Texte Alpha" };
const beta = { ...alpha, id: 2, nom: "Rune Beta" };
const reply = (data) => ({ status: 200, json: async () => data });

beforeEach(() => {
  saveAuth({ id: 7, role: "admin" }, "jwt-test");
  vi.stubGlobal("fetch", vi.fn(async (url) => {
    if (url.endsWith("/runes/1")) return reply({ success: true, rune: alpha, interpretations: {} });
    if (url.endsWith("/runes/2")) return reply({ success: true, rune: beta, interpretations: {} });
    return reply({ success: true, runes: [alpha, beta] });
  }));
});

describe("Initialisation du formulaire sans effet de synchronisation", () => {
  it("préremplit les informations et les interprétations sans modifier l'objet reçu", async () => {
    const rune = { ...alpha, interpretations: { droite_generale_passe: "Interprétation Alpha" } };
    const { container } = render(<RuneForm runeToEdit={rune} onSuccess={vi.fn()} onCancel={vi.fn()} />);
    const name = container.querySelector('input[name="nom"]');
    expect(name).toHaveValue("Rune Alpha");
    fireEvent.change(name, { target: { value: "Brouillon local" } });
    expect(rune.nom).toBe("Rune Alpha");
    await userEvent.setup().click(screen.getByRole("button", { name: "Suivant", exact: true }));
    expect(screen.getByDisplayValue("Interprétation Alpha")).toBeInTheDocument();
    expect(rune.interpretations.droite_generale_passe).toBe("Interprétation Alpha");
  });

  it("attend le bouton Enregistrer et envoie les champs de la nouvelle rune", async () => {
    const success = vi.fn();
    fetch.mockResolvedValue(reply({ success: true, rune_id: 3 }));
    const { container } = render(<RuneForm onSuccess={success} onCancel={vi.fn()} />);
    for (const [field, value] of Object.entries(alpha)) {
      const input = container.querySelector(`[name="${field}"]`);
      if (input) fireEvent.change(input, { target: { value } });
    }
    const user = userEvent.setup();
    for (let step = 0; step < 7; step++) await user.click(screen.getByRole("button", { name: "Suivant", exact: true }));
    expect(fetch).not.toHaveBeenCalled();
    await user.click(screen.getByRole("button", { name: "Enregistrer", exact: true }));
    expect(success).toHaveBeenCalledOnce();
    expect(JSON.parse(fetch.mock.calls[0][1].body).rune).toEqual({
      nom: alpha.nom, symbole: alpha.symbole, aettir: alpha.aettir, etat: alpha.etat,
      description_courte: alpha.description_courte, description_generale: alpha.description_generale,
    });
  });
});

async function openAlpha() {
  const view = render(<RunesManagement />);
  const row = await screen.findByRole("row", { name: /Rune Alpha/ });
  await userEvent.setup().click(within(row).getByRole("button", { name: "Modifier", exact: true }));
  await screen.findByDisplayValue("Rune Alpha");
  return view;
}

describe("Réinitialisation de chaque session de l'éditeur", () => {
  it("remplace le brouillon lorsqu'une autre rune est ouverte", async () => {
    await openAlpha();
    fireEvent.change(screen.getByDisplayValue("Rune Alpha"), { target: { value: "Brouillon" } });
    const row = screen.getByRole("row", { name: /Rune Beta/ });
    await userEvent.setup().click(within(row).getByRole("button", { name: "Modifier", exact: true }));
    expect(await screen.findByDisplayValue("Rune Beta")).toBeInTheDocument();
    expect(screen.queryByDisplayValue("Brouillon")).not.toBeInTheDocument();
    expect(screen.getByText("Étape 1 / 8")).toBeInTheDocument();
  });

  it("repart des données enregistrées quand on rouvre la même rune", async () => {
    await openAlpha();
    fireEvent.change(screen.getByDisplayValue("Rune Alpha"), { target: { value: "Brouillon" } });
    const user = userEvent.setup();
    await user.click(screen.getByRole("button", { name: "Suivant", exact: true }));
    const row = screen.getByRole("row", { name: /Rune Alpha/ });
    await user.click(within(row).getByRole("button", { name: "Modifier", exact: true }));
    expect(await screen.findByDisplayValue("Rune Alpha")).toBeInTheDocument();
    expect(screen.getByText("Étape 1 / 8")).toBeInTheDocument();
  });

  it("ouvre une création vide après l'édition d'une rune", async () => {
    const { container } = await openAlpha();
    await userEvent.setup().click(screen.getByRole("button", { name: "Ajouter une rune", exact: true }));
    expect(container.querySelector('input[name="nom"]')).toHaveValue("");
    expect(container.querySelector('textarea[name="description_generale"]')).toHaveValue("");
    expect(screen.getByText("Création", { exact: true })).toBeInTheDocument();
  });
});

it("une ancienne réponse du tableau ne remplace pas celle du rafraîchissement suivant", async () => {
  let resolveFirst;
  fetch.mockReturnValueOnce(new Promise(resolve => { resolveFirst = resolve; }))
    .mockResolvedValueOnce(reply({ success: true, runes: [beta] }));
  const edit = vi.fn();
  const view = render(<RunesTable refreshTable={false} onEdit={edit} />);
  view.rerender(<RunesTable refreshTable onEdit={edit} />);
  expect(await screen.findByRole("row", { name: /Rune Beta/ })).toBeInTheDocument();
  await act(async () => resolveFirst(reply({ success: true, runes: [alpha] })));
  expect(screen.getByRole("row", { name: /Rune Beta/ })).toBeInTheDocument();
  expect(screen.queryByRole("row", { name: /Rune Alpha/ })).not.toBeInTheDocument();
});

it("les derniers tirages affichent les cinq premières entrées et ouvrent l'historique administrateur", async () => {
  const results = Array.from({ length: 7 }, (_, index) => ({ id: index + 1, user_firstname: `Membre ${index}`, draw_name: `Tirage ${index}`, created_at: "2026-12-02T12:00:00Z" }));
  fetch.mockResolvedValue(reply({ success: true, results }));
  render(<MemoryRouter><Routes>
    <Route path="/" element={<LastDraws />} />
    <Route path="/admin/tirages" element={<p>Historique administrateur ouvert</p>} />
  </Routes></MemoryRouter>);
  await screen.findByText("Tirage 0");
  expect(screen.getAllByRole("row")).toHaveLength(6);
  expect(screen.queryByText("Tirage 5")).not.toBeInTheDocument();
  await userEvent.setup().click(screen.getByRole("button", { name: "Voir tous", exact: true }));
  expect(screen.getByText("Historique administrateur ouvert")).toBeVisible();
});
