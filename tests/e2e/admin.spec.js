import { test, expect, login, API } from "./helpers.mjs";

test("l'administrateur change le rôle d'un compte puis le supprime", async ({ page }) => {
  await login(page, "admin");
  await page.goto("/admin/users");
  const target = page.locator("tr:visible, article:visible").filter({ hasText: "autre@example.test" });
  await expect(target).toHaveCount(1);
  await target.getByRole("button", { name: "Admin", exact: true }).click();
  await expect(page.getByText("Rôle mis à jour.")).toBeVisible();
  page.once("dialog", dialog => dialog.accept());
  await target.getByRole("button", { name: "Supprimer", exact: true }).click();
  await expect(page.getByText("Utilisateur supprimé.")).toBeVisible();
  await expect(target).toHaveCount(0);
});

test("l'administrateur crée une rune avec l'assistant, la modifie puis la supprime", async ({ page }) => {
  await login(page, "admin");
  await page.goto("/admin/runes");
  await page.getByRole("button", { name: "Ajouter une rune", exact: true }).click();
  await page.locator('input[name="nom"]').fill("AUTOTEST-E2E");
  await page.locator('input[name="symbole"]').fill("ᚠ");
  await page.locator('select[name="aettir"]').selectOption("Freyr");
  await page.locator('textarea[name="description_courte"]').fill("Description courte E2E");
  await page.locator('textarea[name="description_generale"]').fill("Description générale E2E");
  for (let step = 0; step < 7; step++) await page.getByRole("button", { name: "Suivant", exact: true }).click();
  await expect(page.getByRole("button", { name: "Enregistrer", exact: true })).toBeVisible();
  const created = page.waitForResponse(response => response.url() === API + "/runes" && response.request().method() === "POST");
  await page.getByRole("button", { name: "Enregistrer", exact: true }).click();
  expect((await (await created).json()).success).toBe(true);
  const target = page.locator("tr:visible, article:visible").filter({ hasText: "AUTOTEST-E2E" });
  await expect(target).toHaveCount(1);
  await target.getByRole("button", { name: "Modifier", exact: true }).click();
  await page.locator('input[name="nom"]').fill("AUTOTEST-E2E-modifiée");
  for (let step = 0; step < 7; step++) await page.getByRole("button", { name: "Suivant", exact: true }).click();
  const changed = page.waitForResponse(response => response.url().startsWith(API + "/runes/") && response.request().method() === "PUT");
  // Le bouton final de l'assistant est distinct de ceux de la table.
  await page.locator("form").getByRole("button", { name: "Modifier", exact: true }).click();
  expect((await (await changed).json()).success).toBe(true);
  await expect(target).toContainText("AUTOTEST-E2E-modifiée");
  page.once("dialog", dialog => dialog.accept());
  await target.getByRole("button", { name: "Supprimer", exact: true }).click();
  await expect(target).toHaveCount(0);
});
