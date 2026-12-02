import { act, renderHook } from "@testing-library/react";
import { MemoryRouter } from "react-router";
import { beforeEach, describe, expect, it, vi } from "vitest";
import useLogin from "../../src/hooks/UseLogin.jsx";
import useRegister from "../../src/hooks/UseRegister.jsx";
import useChangePassword from "../../src/hooks/useChangePassword.jsx";
import { getUser, saveAuth } from "../../src/services/AuthService.jsx";

const PASSWORD = "TestLocal2026!";
const wrapper = ({ children }) => <MemoryRouter>{children}</MemoryRouter>;
const event = () => ({ preventDefault: vi.fn() });

// On garde les vrais hooks et services. Seule la frontière réseau est simulée.
function reply(body, status = 200) {
  fetch.mockResolvedValue({ status, ok: status < 400, json: async () => body });
}

beforeEach(() => vi.stubGlobal("fetch", vi.fn()));

describe("Validation du formulaire de connexion", () => {
  it.each([
    ["", PASSWORD, "L'email est obligatoire."],
    ["adresse-invalide", PASSWORD, "L'email n'est pas valide."],
    ["membre@example.test", "", "Le mot de passe est obligatoire."],
  ])("bloque des données invalides avant l'appel réseau (%s)", async (email, password, error) => {
    const { result } = renderHook(() => useLogin(), { wrapper });
    act(() => { result.current.setEmail(email); result.current.setPassword(password); });
    await act(async () => result.current.handleSubmit(event()));
    expect(result.current.error).toBe(error);
    expect(fetch).not.toHaveBeenCalled();
  });

  it("normalise l'adresse, conserve le mot de passe et enregistre la session", async () => {
    reply({ success: true, user: { id: 8, role: "member" }, token: "jwt-test" });
    const { result } = renderHook(() => useLogin(), { wrapper });
    act(() => { result.current.setEmail("  MEMBRE@EXAMPLE.TEST  "); result.current.setPassword(PASSWORD); });
    await act(async () => result.current.handleSubmit(event()));
    expect(JSON.parse(fetch.mock.calls[0][1].body)).toEqual({ email: "membre@example.test", password: PASSWORD });
    expect(getUser()).toEqual({ id: 8, role: "member" });
    expect(result.current.error).toBe("");
  });

  it("affiche le refus de l'API sans créer de session", async () => {
    reply({ success: false, message: "Adresse non vérifiée." }, 403);
    const { result } = renderHook(() => useLogin(), { wrapper });
    act(() => { result.current.setEmail("membre@example.test"); result.current.setPassword(PASSWORD); });
    await act(async () => result.current.handleSubmit(event()));
    expect(result.current.error).toBe("Adresse non vérifiée.");
    expect(getUser()).toBeNull();
  });

  it.each([
    { success: true, token: "jwt" },
    { success: true, user: { id: 8, role: "member" } },
  ])("refuse une réponse de connexion incomplète", async (body) => {
    reply(body);
    const { result } = renderHook(() => useLogin(), { wrapper });
    act(() => { result.current.setEmail("membre@example.test"); result.current.setPassword(PASSWORD); });
    await act(async () => result.current.handleSubmit(event()));
    expect(result.current.error).toBe("Données de connexion invalides.");
    expect(getUser()).toBeNull();
  });
});

describe("Validation du formulaire d'inscription", () => {
  it.each([
    ["", "membre@example.test", PASSWORD, PASSWORD, "Le prénom est obligatoire."],
    ["A", "membre@example.test", PASSWORD, PASSWORD, "Le prénom doit contenir au moins 2 caractères."],
    ["Test", "", PASSWORD, PASSWORD, "L'email est obligatoire."],
    ["Test", "invalide", PASSWORD, PASSWORD, "L'email n'est pas valide."],
    ["Test", "membre@example.test", "", "", "Le mot de passe est obligatoire."],
    ["Test", "membre@example.test", "Court1!", "Court1!", "Le mot de passe doit contenir au moins 12 caractères."],
    ["Test", "membre@example.test", PASSWORD, "", "La confirmation du mot de passe est obligatoire."],
    ["Test", "membre@example.test", PASSWORD, "Different2026!", "Les mots de passe ne correspondent pas."],
  ])("bloque les champs invalides avant l'inscription (%s / %s)", async (firstname, email, password, confirmation, error) => {
    const { result } = renderHook(() => useRegister(), { wrapper });
    act(() => {
      result.current.setFirstname(firstname); result.current.setEmail(email);
      result.current.setPassword(password); result.current.setConfirmPassword(confirmation);
    });
    await act(async () => result.current.handleSubmit(event()));
    expect(result.current.error).toBe(error);
    expect(fetch).not.toHaveBeenCalled();
  });

  it("conserve les champs et affiche l'erreur si l'adresse est déjà utilisée", async () => {
    reply({ success: false, message: "Adresse déjà utilisée." }, 409);
    const { result } = renderHook(() => useRegister(), { wrapper });
    act(() => {
      result.current.setFirstname("Test"); result.current.setEmail("membre@example.test");
      result.current.setPassword(PASSWORD); result.current.setConfirmPassword(PASSWORD);
    });
    await act(async () => result.current.handleSubmit(event()));
    expect(result.current.error).toBe("Adresse déjà utilisée.");
    expect(result.current.firstname).toBe("Test");
    expect(result.current.email).toBe("membre@example.test");
  });
});

describe("Changement de mot de passe connecté", () => {
  it.each([
    ["", "NouveauTest2026!", "NouveauTest2026!", "Le mot de passe actuel est obligatoire."],
    [PASSWORD, "", "", "Le nouveau mot de passe est obligatoire."],
    [PASSWORD, "Court1!", "Court1!", "Le mot de passe doit contenir au moins 12 caractères."],
    [PASSWORD, "NouveauTest2026!", "", "La confirmation du mot de passe est obligatoire."],
    [PASSWORD, "NouveauTest2026!", "Different2026!", "Les mots de passe ne correspondent pas."],
    [PASSWORD, PASSWORD, PASSWORD, "Le nouveau mot de passe doit être différent du mot de passe actuel."],
  ])("refuse un changement invalide sans contacter l'API (%s / %s)", async (current, next, confirmation, error) => {
    const { result } = renderHook(() => useChangePassword());
    act(() => {
      result.current.setCurrentPassword(current); result.current.setNewPassword(next);
      result.current.setConfirmPassword(confirmation);
    });
    await act(async () => result.current.handleSubmit(event()));
    expect(result.current.error).toBe(error);
    expect(fetch).not.toHaveBeenCalled();
  });

  it("envoie les trois champs et vide le formulaire après un succès", async () => {
    saveAuth({ id: 8, role: "member" }, "jwt-test");
    reply({ success: true, message: "Mot de passe modifié." });
    const { result } = renderHook(() => useChangePassword());
    act(() => {
      result.current.setCurrentPassword(PASSWORD); result.current.setNewPassword("NouveauTest2026!");
      result.current.setConfirmPassword("NouveauTest2026!");
    });
    await act(async () => result.current.handleSubmit(event()));
    expect(JSON.parse(fetch.mock.calls[0][1].body)).toEqual({ currentPassword: PASSWORD, newPassword: "NouveauTest2026!", confirmPassword: "NouveauTest2026!" });
    expect(result.current.message).toBe("Mot de passe modifié.");
    expect([result.current.currentPassword, result.current.newPassword, result.current.confirmPassword]).toEqual(["", "", ""]);
  });

  it("conserve le formulaire lorsque le mot de passe actuel est refusé", async () => {
    saveAuth({ id: 8, role: "member" }, "jwt-test");
    reply({ success: false, message: "Mot de passe actuel incorrect." }, 400);
    const { result } = renderHook(() => useChangePassword());
    act(() => {
      result.current.setCurrentPassword(PASSWORD); result.current.setNewPassword("NouveauTest2026!");
      result.current.setConfirmPassword("NouveauTest2026!");
    });
    await act(async () => result.current.handleSubmit(event()));
    expect(result.current.error).toBe("Mot de passe actuel incorrect.");
    expect(result.current.currentPassword).toBe(PASSWORD);
  });
});
