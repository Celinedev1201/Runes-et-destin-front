import { StrictMode } from "react";
import { act, render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { MemoryRouter, Route, Routes } from "react-router";
import { HelmetProvider } from "react-helmet-async";
import { beforeEach, describe, expect, it, vi } from "vitest";
import VerificationEmail from "../../src/pages/public/VerificationEmail.jsx";
import ConfirmDeleteAccount from "../../src/pages/public/ConfirmDeleteAccount.jsx";
import MotDePasseOublie from "../../src/pages/public/MotDePasseOublie.jsx";
import ResetPassword from "../../src/pages/public/ResetPassword.jsx";
import { isLogged, saveAuth } from "../../src/services/AuthService.jsx";

function show(element, path = "/verification-email/:token", entry = "/verification-email/jeton-test") {
  render(<StrictMode><HelmetProvider><MemoryRouter initialEntries={[entry]}><Routes>
    <Route path={path} element={element} />
    <Route path="/" element={<p>Accueil de test</p>} />
    <Route path="/connexion" element={<p>Connexion de test</p>} />
  </Routes></MemoryRouter></HelmetProvider></StrictMode>);
}

function reply(body) { fetch.mockResolvedValue({ json: async () => body }); }
beforeEach(() => vi.stubGlobal("fetch", vi.fn()));

describe("Page de vérification de l'adresse e-mail", () => {
  it("affiche le chargement puis la confirmation, sans doubler la requête en StrictMode", async () => {
    let resolve;
    fetch.mockReturnValue(new Promise(done => { resolve = done; }));
    show(<VerificationEmail />);
    expect(screen.getByRole("heading", { name: "Vérification..." })).toBeVisible();
    await act(async () => resolve({ json: async () => ({ success: true, message: "Adresse vérifiée." }) }));
    expect(await screen.findByRole("heading", { name: "Email vérifié" })).toBeVisible();
    expect(fetch).toHaveBeenCalledExactlyOnceWith("http://api.test/api/verify-email/jeton-test");
    await userEvent.setup().click(screen.getByRole("link", { name: "Aller à la connexion" }));
    expect(screen.getByText("Connexion de test")).toBeVisible();
  });

  it("affiche le refus d'un lien expiré", async () => {
    reply({ success: false, message: "Ce lien a expiré." });
    show(<VerificationEmail />);
    expect(await screen.findByRole("heading", { name: "Vérification impossible" })).toBeVisible();
    expect(screen.getByText("Ce lien a expiré.")).toBeVisible();
  });

  it("affiche une erreur compréhensible en cas de panne réseau", async () => {
    vi.spyOn(console, "error").mockImplementation(() => {});
    fetch.mockRejectedValue(new Error("Offline"));
    show(<VerificationEmail />);
    expect(await screen.findByText("Une erreur est survenue lors de la vérification de votre adresse email.")).toBeVisible();
  });
});

describe("Confirmation de suppression du compte", () => {
  it("efface la session après le succès et permet de retourner à l'accueil", async () => {
    saveAuth({ id: 8, role: "member" }, "jwt-test");
    reply({ success: true, message: "Compte supprimé." });
    show(<ConfirmDeleteAccount />, "/confirmation-suppression-compte/:token", "/confirmation-suppression-compte/jeton-test");
    expect(await screen.findByText("Compte supprimé.")).toBeVisible();
    expect(isLogged()).toBe(false);
    expect(fetch).toHaveBeenCalledExactlyOnceWith("http://api.test/api/member/account/delete-confirm/jeton-test");
    await userEvent.setup().click(screen.getByRole("button", { name: "Retour à l'accueil" }));
    expect(screen.getByText("Accueil de test")).toBeVisible();
  });

  it("conserve la session lorsque le lien est refusé", async () => {
    saveAuth({ id: 8, role: "member" }, "jwt-test");
    reply({ success: false, message: "Lien invalide ou expiré." });
    show(<ConfirmDeleteAccount />, "/confirmation-suppression-compte/:token", "/confirmation-suppression-compte/jeton-test");
    expect(await screen.findByText("Lien invalide ou expiré.")).toBeVisible();
    expect(isLogged()).toBe(true);
  });

  it("signale une panne sans effacer la session", async () => {
    saveAuth({ id: 8, role: "member" }, "jwt-test");
    fetch.mockRejectedValue(new Error("Offline"));
    show(<ConfirmDeleteAccount />, "/confirmation-suppression-compte/:token", "/confirmation-suppression-compte/jeton-test");
    expect(await screen.findByText("Impossible de joindre le serveur.")).toBeVisible();
    expect(isLogged()).toBe(true);
  });
});

describe("Pages de récupération du mot de passe", () => {
  it("désactive le bouton pendant l'envoi du lien puis affiche la réponse", async () => {
    let resolve;
    fetch.mockReturnValue(new Promise(done => { resolve = done; }));
    show(<MotDePasseOublie />, "/mot-de-passe-oublie", "/mot-de-passe-oublie");
    const user = userEvent.setup();
    await user.type(screen.getByPlaceholderText("Votre email"), "membre@example.test");
    await user.click(screen.getByRole("button", { name: "Envoyer le lien" }));
    expect(screen.getByRole("button", { name: "Envoi..." })).toBeDisabled();
    await act(async () => resolve({ json: async () => ({ success: true, message: "Si le compte existe, un lien est envoyé." }) }));
    expect(await screen.findByText("Si le compte existe, un lien est envoyé.")).toBeVisible();
    expect(screen.getByRole("button", { name: "Envoyer le lien" })).toBeEnabled();
    expect(JSON.parse(fetch.mock.calls[0][1].body)).toEqual({ email: "membre@example.test" });
  });

  it("transmet le jeton du lien et les deux mots de passe, puis affiche le succès", async () => {
    reply({ success: true, message: "Nouveau mot de passe enregistré." });
    show(<ResetPassword />, "/reset-password/:token", "/reset-password/jeton-reset");
    const user = userEvent.setup();
    await user.type(screen.getByPlaceholderText("Nouveau mot de passe"), "NouveauTest2026!");
    await user.type(screen.getByPlaceholderText("Confirmez le mot de passe"), "NouveauTest2026!");
    await user.click(screen.getByRole("button", { name: "Modifier le mot de passe" }));
    expect(await screen.findByText("Nouveau mot de passe enregistré.")).toBeVisible();
    expect(JSON.parse(fetch.mock.calls[0][1].body)).toEqual({ token: "jeton-reset", password: "NouveauTest2026!", password_confirmation: "NouveauTest2026!" });
  });
});
