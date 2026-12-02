import { test, expect } from "./helpers.mjs";

test("un visiteur est redirigé vers la connexion pour les espaces privés", async ({ page }) => {
  for (const route of ["/dashboard-membre", "/admin", "/tirage-gratuit"]) {
    await page.goto(route);
    await expect(page).toHaveURL(/\/connexion$/);
    await expect(page.getByRole("button", { name: "Me connecter", exact: true })).toBeVisible();
  }
});

test("le glossaire charge, filtre les runes et affiche un résultat vide", async ({ page }) => {
  await page.goto("/glossaire-des-runes");
  await expect(page.locator("main article")).toHaveCount(9);
  await page.getByPlaceholder("Nom de la rune...").fill("Fehu");
  await expect(page.locator("main article").first().getByRole("heading")).toContainText(/Fehu/i);
  await page.getByPlaceholder("Nom de la rune...").fill("RuneQuiNExistePas");
  await expect(page.getByText("Aucune rune ne correspond à votre recherche.")).toBeVisible();
  await expect(page.locator("main article")).toHaveCount(0);
});

test("la pagination avance puis un filtre revient sur la première page", async ({ page }) => {
  await page.goto("/glossaire-des-runes");
  await expect(page.getByText("Page 1 / 5", { exact: true })).toBeVisible();
  await page.getByRole("button", { name: "Suivant", exact: true }).click();
  await expect(page.getByText("Page 2 / 5", { exact: true })).toBeVisible();
  await page.getByPlaceholder("Bienfait recherché...").fill("a");
  await expect(page.getByText(/Page 1 \//)).toBeVisible();
});

test("une fiche rune s'ouvre depuis le glossaire et permet d'y revenir", async ({ page }) => {
  await page.goto("/glossaire-des-runes");
  const first = page.locator("main article").first();
  await expect(first).toBeVisible();
  const name = await first.getByRole("heading").textContent();
  await first.getByRole("link", { name: "Découvrir" }).click();
  await expect(page).toHaveURL(/\/glossaire-des-runes\/\d+$/);
  await expect(page.locator("#contenu-principal").getByRole("heading", { level: 1, name: new RegExp(name, "i") })).toBeVisible();
  await page.getByRole("link", { name: "Retour au glossaire" }).click();
  await expect(page).toHaveURL(/\/glossaire-des-runes$/);
});

test("une rune inconnue affiche une erreur lisible", async ({ page }) => {
  await page.goto("/glossaire-des-runes/0");
  await expect(page.getByText("Rune introuvable.", { exact: true })).toBeVisible();
});

test("le tirage quotidien permet d'ouvrir puis refermer une interprétation", async ({ page }) => {
  await page.goto("/tirage-du-jour");
  await expect(page.locator("main article")).toHaveCount(3);
  const first = page.locator("main article").first();
  await first.getByRole("button", { name: "Lire l’interprétation" }).click();
  await expect(first.getByRole("button", { name: "Refermer" })).toBeVisible();
  await first.getByRole("button", { name: "Refermer" }).click();
  await expect(first.getByRole("button", { name: "Lire l’interprétation" })).toBeVisible();
});

test("la navigation principale fonctionne au format de l'écran", async ({ page, isMobile }) => {
  await page.goto("/");
  if (isMobile) {
    await page.getByRole("button", { name: "Ouvrir le menu principal" }).click();
    await expect(page.getByRole("button", { name: "Fermer le menu principal" })).toHaveAttribute("aria-expanded", "true");
  }
  await page.getByRole("navigation", { name: "Navigation principale" }).getByRole("link", { name: "Glossaire des Runes" }).click();
  await expect(page).toHaveURL(/\/glossaire-des-runes$/);
  if (isMobile) await expect(page.getByRole("button", { name: "Ouvrir le menu principal" })).toBeVisible();
  await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1)).toBe(true);
});
