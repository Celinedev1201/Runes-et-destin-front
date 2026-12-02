import { beforeEach, describe, expect, it, vi } from "vitest";
import { saveAuth } from "../../src/services/AuthService.jsx";
import { createNornesDraw, createOdinDraw } from "../../src/services/DrawService.jsx";
import { forgotPassword, resetPassword } from "../../src/services/PasswordResetService.jsx";
import { registerUser } from "../../src/services/RegisterService.jsx";
import { getRunes, getRuneById, createRune, updateRune, deleteRune } from "../../src/services/RuneService.jsx";
import { getUsers, updateUserRole, deleteUser } from "../../src/services/UserService.jsx";
import { getMemberResults, deleteMemberResult, downloadMemberResultPdf } from "../../src/services/MemberResultService.jsx";
import { getAdminResults, getAdminResult, deleteAdminResult } from "../../src/services/AdminResultService.jsx";
import { getDailyDraw } from "../../src/services/DailyDrawService.jsx";

describe("Contrats des services HTTP", () => {
  beforeEach(() => vi.stubGlobal("fetch", vi.fn().mockResolvedValue({ status: 200, ok: true, json: async () => ({ success: true }) })));
  it.each([[createNornesDraw, "nornes"], [createOdinDraw, "odin"]])("envoie un tirage anonyme ou connecté (%s)", async (create, path) => {
    await create("Ma question", "amour");
    expect(fetch).toHaveBeenLastCalledWith(`http://api.test/draws/${path}`, expect.objectContaining({ method: "POST", body: JSON.stringify({ question: "Ma question", category: "amour" }) }));
    expect(fetch.mock.calls.at(-1)[1].headers).not.toHaveProperty("Authorization");
    saveAuth({ id: 1, role: "member" }, "jwt");
    await create("Ma question", "amour");
    expect(fetch.mock.calls.at(-1)[1].headers.Authorization).toBe("Bearer jwt");
  });
  it("transmet la confirmation du nouveau mot de passe sous le nom attendu par PHP", async () => {
    await resetPassword("reset-token", "NouveauTest1!", "NouveauTest1!");
    expect(JSON.parse(fetch.mock.calls[0][1].body)).toEqual({ token: "reset-token", password: "NouveauTest1!", password_confirmation: "NouveauTest1!" });
  });
  it("envoie les champs d'inscription et de demande de réinitialisation", async () => {
    await registerUser("Test", "test@example.test", "TestLocal2026!");
    expect(JSON.parse(fetch.mock.calls[0][1].body)).toEqual({ firstname: "Test", email: "test@example.test", password: "TestLocal2026!" });
    await forgotPassword("test@example.test");
    expect(fetch.mock.calls[1][0]).toBe("http://api.test/api/forgot-password");
  });
  it.each([() => forgotPassword("x@example.test"), () => resetPassword("t", "p", "p"), () => registerUser("Test", "x@example.test", "p")])("signale une panne du serveur sur les opérations de compte", async (call) => {
    fetch.mockRejectedValue(new Error("offline"));
    expect(await call()).toMatchObject({ success: false, message: "Impossible de joindre l'API." });
  });
  it.each([[getRunes, "/runes"], [() => getRuneById(12), "/runes/12"], [getDailyDraw, "/daily-draw"]])("utilise une route publique (%s)", async (call, path) => {
    await call();
    expect(fetch).toHaveBeenCalledWith(`http://api.test${path}`);
  });
  it.each([
    [() => createRune({ rune: { nom: "Test" } }), "/runes", "POST"],
    [() => updateRune(12, { rune: { nom: "Test" } }), "/runes/12", "PUT"],
    [() => deleteRune(12), "/runes/12", "DELETE"],
    [getUsers, "/api/admin/users", undefined],
    [() => updateUserRole(12, "member"), "/api/admin/users/12/role", "PUT"],
    [() => deleteUser(12), "/api/admin/users/12", "DELETE"],
    [getAdminResults, "/api/admin/results", undefined],
    [() => getAdminResult(12), "/api/admin/results/12", undefined],
    [() => deleteAdminResult(12), "/api/admin/results/12", "DELETE"],
    [getMemberResults, "/api/member/results", undefined],
    [() => deleteMemberResult(12), "/api/member/results/12", "DELETE"],
  ])("protège les opérations de gestion (%s)", async (call, path, method) => {
    saveAuth({ id: 1, role: "admin" }, "jwt");
    await call();
    expect(fetch.mock.calls[0][0]).toBe(`http://api.test${path}`);
    expect(fetch.mock.calls[0][1].method).toBe(method);
    expect(fetch.mock.calls[0][1].headers.Authorization).toBe("Bearer jwt");
  });
  it("signale un PDF refusé sans créer de lien de téléchargement", async () => {
    fetch.mockResolvedValue({ ok: false });
    expect(await downloadMemberResultPdf(9)).toMatchObject({ success: false });
    expect(document.querySelector("a[download]")).toBeNull();
  });
});
