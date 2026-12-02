import fs from "node:fs/promises";
import { test, expect, login, API } from "./helpers.mjs";

for (const [route, type, count] of [["/tirage-gratuit", "nornes", 3], ["/tirages-premium", "odin", 9]]) {
  test(`le tirage ${type} s'anime entièrement et ses interprétations apparaissent`, async ({ page }) => {
    await login(page);
    await page.goto(route);
    await page.getByPlaceholder("Quelle situation souhaitez-vous éclaircir ?").fill("Question E2E " + type);
    await page.getByRole("combobox").selectOption("amour");
    const drawn = page.waitForResponse(API + "/draws/" + type);
    await page.getByRole("button", { name: "Commencer le tirage" }).click();
    const result = await (await drawn).json();
    expect(result.success).toBe(true);
    expect(result.draw).toHaveLength(count);
    for (let rune = 1; rune <= count; rune++) {
      await expect(page.getByText(`Cliquez sur le sac pour tirer la rune ${rune}/${count}`, { exact: true }).filter({ visible: true })).toBeVisible();
      await page.getByRole("button", { name: "Sac de runes", exact: true }).click();
    }
    const title = type === "odin" ? "Interprétations du Cercle" : "Interprétations";
    await expect(page.getByRole("heading", { name: title, exact: true })).toBeVisible();
    await expect(page.locator("section").filter({ has: page.getByRole("heading", { name: title, exact: true }) }).last().locator("article")).toHaveCount(count);
    await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth + 1)).toBe(true);
    await page.getByRole("button", { name: "Nouveau tirage", exact: true }).click();
    await expect(page.getByRole("button", { name: "Commencer le tirage" })).toBeVisible();
    await expect(page.getByRole("combobox")).toHaveValue("");
  });
}

test("l'historique retrouve le tirage, télécharge un vrai PDF puis le supprime", async ({ page }) => {
  await login(page);
  await page.goto("/tirage-gratuit");
  await page.getByPlaceholder("Quelle situation souhaitez-vous éclaircir ?").fill("Question E2E historique");
  await page.getByRole("combobox").selectOption("travail");
  const drawn = page.waitForResponse(API + "/draws/nornes");
  await page.getByRole("button", { name: "Commencer le tirage" }).click();
  expect((await (await drawn).json()).success).toBe(true);
  await page.goto("/dashboard-membre");
  await expect(page.getByText(/Question E2E historique/).filter({ visible: true })).toBeVisible();
  const downloaded = page.waitForEvent("download");
  await page.getByRole("button", { name: "PDF", exact: true }).click();
  const pdf = await downloaded;
  expect(pdf.suggestedFilename()).toMatch(/^tirage-runique-\d+\.pdf$/);
  expect((await fs.readFile(await pdf.path())).subarray(0, 5).toString()).toBe("%PDF-");
  page.once("dialog", dialog => dialog.accept());
  await page.getByRole("button", { name: "Supprimer", exact: true }).click();
  await expect(page.getByText("Tirage supprimé avec succès.")).toBeVisible();
  await expect(page.getByText("Aucun tirage enregistré pour le moment.")).toBeVisible();
});
