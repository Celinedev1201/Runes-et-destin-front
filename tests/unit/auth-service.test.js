import { beforeEach, describe, expect, it, vi } from "vitest";
import { authFetch, getToken, getUser, isLogged, loginUser, logout, saveAuth } from "../../src/services/AuthService.jsx";

const member = { id: 7, role: "member", email: "membre@example.test" };

describe("Session et appels authentifiés", () => {
  beforeEach(() => vi.stubGlobal("fetch", vi.fn()));

  it("conserve la session uniquement dans sessionStorage", () => {
    saveAuth(member, "token-test");
    expect(getUser()).toEqual(member);
    expect(getToken()).toBe("token-test");
    expect(isLogged()).toBe(true);
    expect(localStorage.length).toBe(0);
  });
  it("tolère une session JSON corrompue", () => {
    sessionStorage.setItem("user", "{broken");
    expect(getUser()).toBeNull();
    expect(isLogged()).toBe(false);
  });
  it("efface le compte et le jeton à la déconnexion", () => {
    saveAuth(member, "token-test");
    logout();
    expect(getUser()).toBeNull();
    expect(getToken()).toBeNull();
    expect(isLogged()).toBe(false);
  });
  it("refuse un appel sans jeton avant de contacter l'API", async () => {
    expect(await authFetch("/api/member/results")).toMatchObject({ status: 401, redirect: "/connexion", success: false });
    expect(fetch).not.toHaveBeenCalled();
  });
  it("transmet le jeton et le corps de la requête", async () => {
    saveAuth(member, "token-test");
    fetch.mockResolvedValue({ status: 200, json: async () => ({ success: true }) });
    await authFetch("/api/member/password", { method: "PUT", body: '{"newPassword":"test"}' });
    expect(fetch).toHaveBeenCalledWith("http://api.test/api/member/password", expect.objectContaining({
      method: "PUT", body: '{"newPassword":"test"}',
      headers: expect.objectContaining({ Authorization: "Bearer token-test", "Content-Type": "application/json" }),
    }));
  });
  it("une réponse 401 efface la session et demande une reconnexion", async () => {
    saveAuth(member, "expired");
    fetch.mockResolvedValue({ status: 401, json: async () => ({ message: "Session expirée." }) });
    expect(await authFetch("/api/member/results")).toMatchObject({ status: 401, redirect: "/connexion", message: "Session expirée." });
    expect(isLogged()).toBe(false);
  });
  it("une réponse 403 conserve la session et signale le refus", async () => {
    saveAuth(member, "token-test");
    fetch.mockResolvedValue({ status: 403, json: async () => ({ success: false, message: "Accès refusé." }) });
    expect(await authFetch("/api/admin/users")).toMatchObject({ status: 403, success: false });
    expect(isLogged()).toBe(true);
  });
  it("gère une panne réseau sans rejeter la promesse", async () => {
    saveAuth(member, "token-test");
    fetch.mockRejectedValue(new TypeError("Failed to fetch"));
    expect(await authFetch("/api/member/results")).toMatchObject({ status: 500, success: false });
    expect(await loginUser(member.email, "TestLocal2026!")).toMatchObject({ success: false, message: "Impossible de joindre l'API." });
  });
  it("envoie les identifiants en POST JSON", async () => {
    fetch.mockResolvedValue({ json: async () => ({ success: true, user: member, token: "ok" }) });
    expect(await loginUser(member.email, "TestLocal2026!")).toMatchObject({ success: true });
    expect(fetch).toHaveBeenCalledWith("http://api.test/api/login", expect.objectContaining({ method: "POST", body: JSON.stringify({ email: member.email, password: "TestLocal2026!" }) }));
  });
});
