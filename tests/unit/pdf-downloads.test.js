import { beforeEach, describe, expect, it, vi } from "vitest";
import { saveAuth } from "../../src/services/AuthService.jsx";
import { downloadMemberResultPdf } from "../../src/services/MemberResultService.jsx";
import { downloadAdminResultPdf } from "../../src/services/AdminResultService.jsx";

beforeEach(() => vi.stubGlobal("fetch", vi.fn()));

describe.each([
  ["member", downloadMemberResultPdf],
  ["admin", downloadAdminResultPdf],
])("Téléchargement PDF pour %s", (role, download) => {
  it("transmet le JWT, utilise le blob, nomme le fichier et libère son URL", async () => {
    saveAuth({ id: 8, role }, "jwt-pdf");
    const blob = new Blob(["%PDF-1.7 test"], { type: "application/pdf" });
    fetch.mockResolvedValue({ ok: true, blob: async () => blob });
    // jsdom ne télécharge pas de fichier : on observe le lien et la libération de l'URL.
    const create = vi.fn().mockReturnValue("blob:http://localhost/pdf-test");
    const revoke = vi.fn();
    vi.stubGlobal("URL", class extends window.URL {
      static createObjectURL = create;
      static revokeObjectURL = revoke;
    });
    let link;
    vi.spyOn(HTMLAnchorElement.prototype, "click").mockImplementation(function () { link = this; });

    expect(await download(42)).toEqual({ success: true });
    expect(fetch).toHaveBeenCalledWith(`http://api.test/api/${role}/results/42/pdf`, expect.objectContaining({ headers: { Authorization: "Bearer jwt-pdf" } }));
    expect(create).toHaveBeenCalledWith(blob);
    expect(link.download).toBe("tirage-runique-42.pdf");
    expect(link.href).toBe("blob:http://localhost/pdf-test");
    expect(document.body.contains(link)).toBe(false);
    expect(revoke).toHaveBeenCalledWith("blob:http://localhost/pdf-test");
  });

  it("signale le refus HTTP sans lire de blob ni déclencher le téléchargement", async () => {
    const blob = vi.fn();
    fetch.mockResolvedValue({ ok: false, blob });
    const click = vi.spyOn(HTMLAnchorElement.prototype, "click").mockImplementation(() => {});
    expect(await download(42)).toMatchObject({ success: false });
    expect(blob).not.toHaveBeenCalled();
    expect(click).not.toHaveBeenCalled();
  });
});
