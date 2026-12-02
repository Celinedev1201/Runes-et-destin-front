import { act, fireEvent, render, screen, waitFor } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter, Route, Routes } from "react-router";
import { beforeEach, describe, expect, it, vi } from "vitest";
import LoginForm from "../../src/components/forms/LoginForm.jsx";
import RegisterForm from "../../src/components/forms/RegisterForm.jsx";
import ChangePasswordForm from "../../src/components/forms/ChangePasswordForm.jsx";
import useLogin from "../../src/hooks/UseLogin.jsx";
import { getUser, saveAuth } from "../../src/services/AuthService.jsx";

function Login() { return <LoginForm login={useLogin()} />; }
function show(element) {
  render(<MemoryRouter initialEntries={["/formulaire"]}><Routes>
    <Route path="/formulaire" element={element} />
    <Route path="/admin" element={<p>Destination administrateur</p>} />
    <Route path="/dashboard-membre" element={<p>Destination membre</p>} />
    <Route path="/inscription" element={<p>Destination inscription</p>} />
    <Route path="/connexion" element={<p>Destination connexion</p>} />
    <Route path="/mot-de-passe-oublie" element={<p>Destination mot de passe oublié</p>} />
  </Routes></MemoryRouter>);
}

beforeEach(() => vi.stubGlobal("fetch", vi.fn()));

describe("Connexion à travers le vrai formulaire", () => {
  it.each([["member", "Destination membre"], ["admin", "Destination administrateur"]])("redirige vers l'espace du rôle %s après le clic", async (role, destination) => {
    fetch.mockResolvedValue({ json: async () => ({ success: true, user: { id: 8, role }, token: "jwt-test" }) });
    show(<Login />);
    const user = userEvent.setup();
    await user.type(screen.getByPlaceholderText("Votre email"), "membre@example.test");
    await user.type(screen.getByPlaceholderText("Votre mot de passe"), "TestLocal2026!");
    await user.click(screen.getByRole("button", { name: "Me connecter" }));
    expect(await screen.findByText(destination)).toBeVisible();
    expect(getUser()).toEqual({ id: 8, role });
  });

  it("affiche le refus de connexion et reste sur le formulaire", async () => {
    fetch.mockResolvedValue({ json: async () => ({ success: false, message: "Identifiants incorrects." }) });
    show(<Login />);
    const user = userEvent.setup();
    await user.type(screen.getByPlaceholderText("Votre email"), "membre@example.test");
    await user.type(screen.getByPlaceholderText("Votre mot de passe"), "MauvaisMot2026!");
    await user.click(screen.getByRole("button", { name: "Me connecter" }));
    expect(await screen.findByText("Identifiants incorrects.")).toBeVisible();
    expect(screen.getByRole("button", { name: "Me connecter" })).toBeVisible();
    expect(getUser()).toBeNull();
  });

  it.each([
    ["Créer un compte", "Destination inscription"],
    ["Mot de passe oublié ?", "Destination mot de passe oublié"],
  ])("le bouton %s navigue sans soumettre le formulaire", async (button, destination) => {
    show(<Login />);
    await userEvent.setup().click(screen.getByRole("button", { name: button }));
    expect(await screen.findByText(destination)).toBeVisible();
    expect(fetch).not.toHaveBeenCalled();
  });
});

describe("Inscription à travers le vrai formulaire", () => {
  it("affiche l'erreur de confirmation sans envoyer de requête", async () => {
    show(<RegisterForm />);
    const user = userEvent.setup();
    await user.type(screen.getByPlaceholderText("Votre prénom"), "Test");
    await user.type(screen.getByPlaceholderText("Votre email"), "nouveau@example.test");
    await user.type(screen.getByPlaceholderText("Votre mot de passe"), "TestLocal2026!");
    await user.type(screen.getByPlaceholderText("Confirmez votre mot de passe"), "Different2026!");
    await user.click(screen.getByRole("button", { name: "Créer mon compte" }));
    expect(screen.getByText("Les mots de passe ne correspondent pas.")).toBeVisible();
    expect(fetch).not.toHaveBeenCalled();
  });

  it("normalise les données, affiche le succès puis redirige après deux secondes", async () => {
    vi.useFakeTimers();
    fetch.mockResolvedValue({ json: async () => ({ success: true, message: "Consultez votre messagerie." }) });
    show(<RegisterForm />);
    // fireEvent ne dépend pas des temporisations de user-event ; le délai du hook reste contrôlé.
    fireEvent.change(screen.getByPlaceholderText("Votre prénom"), { target: { value: "  Théoa  " } });
    fireEvent.change(screen.getByPlaceholderText("Votre email"), { target: { value: "NOUVEAU@EXAMPLE.TEST" } });
    fireEvent.change(screen.getByPlaceholderText("Votre mot de passe"), { target: { value: "TestLocal2026!" } });
    fireEvent.change(screen.getByPlaceholderText("Confirmez votre mot de passe"), { target: { value: "TestLocal2026!" } });
    await act(async () => fireEvent.submit(screen.getByRole("button", { name: "Créer mon compte" }).closest("form")));
    expect(JSON.parse(fetch.mock.calls[0][1].body)).toEqual({ firstname: "Théoa", email: "nouveau@example.test", password: "TestLocal2026!" });
    expect(screen.getByText("Consultez votre messagerie.")).toBeVisible();
    expect(screen.getByPlaceholderText("Votre mot de passe")).toHaveValue("");
    act(() => vi.advanceTimersByTime(1999));
    expect(screen.queryByText("Destination connexion")).not.toBeInTheDocument();
    act(() => vi.advanceTimersByTime(1));
    expect(screen.getByText("Destination connexion")).toBeVisible();
  });
});

describe("Changement de mot de passe dans le formulaire", () => {
  it("affiche la confirmation et efface les trois champs après le succès", async () => {
    saveAuth({ id: 8, role: "member" }, "jwt-test");
    fetch.mockResolvedValue({ status: 200, json: async () => ({ success: true, message: "Mot de passe modifié." }) });
    show(<ChangePasswordForm />);
    const user = userEvent.setup();
    await user.type(screen.getByPlaceholderText("Mot de passe actuel"), "TestLocal2026!");
    await user.type(screen.getByPlaceholderText("Nouveau mot de passe"), "NouveauTest2026!");
    await user.type(screen.getByPlaceholderText("Confirmez le mot de passe"), "NouveauTest2026!");
    await user.click(screen.getByRole("button", { name: "Modifier le mot de passe" }));
    expect(await screen.findByText("Mot de passe modifié.")).toBeVisible();
    await waitFor(() => expect(screen.getByPlaceholderText("Mot de passe actuel")).toHaveValue(""));
    expect(screen.getByPlaceholderText("Nouveau mot de passe")).toHaveValue("");
    expect(screen.getByPlaceholderText("Confirmez le mot de passe")).toHaveValue("");
  });
});
