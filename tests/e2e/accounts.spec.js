import { test, expect, login, mailToken, PASSWORD, API } from "./helpers.mjs";

test("un membre se connecte, conserve sa session après rechargement puis se déconnecte", async ({ page }) => {
  await login(page);
  await expect(page.getByRole("heading", { name: /Bienvenue, Membre/ })).toBeVisible();
  await page.reload();
  await expect(page).toHaveURL(/\/dashboard-membre$/);
  await expect(page.getByRole("heading", { name: /Bienvenue, Membre/ })).toBeVisible();
  await expect.poll(() => page.evaluate(() => document.documentElement.scrollWidth <= window.innerWidth + 1)).toBe(true);
  await page.getByRole("button", { name: "Déconnexion", exact: true }).click();
  await expect(page).toHaveURL(/\/connexion$/);
  expect(await page.evaluate(() => sessionStorage.getItem("token"))).toBeNull();
});

test("un membre ne peut pas ouvrir l'administration", async ({ page }) => {
  await login(page);
  await page.goto("/admin");
  await expect(page).toHaveURL(/\/dashboard-membre$/);
  await expect(page.getByRole("heading", { name: "Gestion des utilisateurs" })).toHaveCount(0);
});

test("l'inscription, l'e-mail de vérification et la connexion forment un parcours complet", async ({ page, request }) => {
  await page.goto("/inscription");
  await page.getByPlaceholder("Votre prénom", { exact: true }).fill("Théoa Test");
  await page.getByPlaceholder("Votre email", { exact: true }).fill("nouveau@example.test");
  await page.getByPlaceholder("Votre mot de passe", { exact: true }).fill(PASSWORD);
  await page.getByPlaceholder("Confirmez votre mot de passe", { exact: true }).fill(PASSWORD);
  const registered = page.waitForResponse(API + "/api/register");
  await page.getByRole("button", { name: "Créer mon compte", exact: true }).click();
  expect((await (await registered).json()).success).toBe(true);
  const token = await mailToken(request, "/verification-email/");
  await page.goto("/verification-email/" + token);
  await expect(page.getByRole("heading", { name: "Email vérifié", exact: true })).toBeVisible();
  await login(page, "nouveau@example.test");
});

test("le mot de passe oublié permet de définir un nouveau mot de passe puis de se connecter", async ({ page, request }) => {
  await page.goto("/mot-de-passe-oublie");
  await page.getByPlaceholder("Votre email", { exact: true }).fill("membre@example.test");
  const sent = page.waitForResponse(API + "/api/forgot-password");
  await page.getByRole("button", { name: "Envoyer le lien", exact: true }).click();
  expect((await (await sent).json()).success).toBe(true);
  const token = await mailToken(request, "/reset-password/");
  await page.goto("/reset-password/" + token);
  await page.getByPlaceholder("Nouveau mot de passe", { exact: true }).fill("NouveauTest2026!");
  await page.getByPlaceholder("Confirmez le mot de passe", { exact: true }).fill("NouveauTest2026!");
  const changed = page.waitForResponse(API + "/api/reset-password");
  await page.getByRole("button", { name: "Modifier le mot de passe", exact: true }).click();
  expect((await (await changed).json()).success).toBe(true);
  await login(page, "membre", "NouveauTest2026!");
});

test("un membre change son mot de passe dans son espace puis utilise le nouveau", async ({ page }) => {
  await login(page);
  await page.goto("/dashboard-membre/modifier-mot-de-passe");
  await page.getByPlaceholder("Mot de passe actuel", { exact: true }).fill(PASSWORD);
  await page.getByPlaceholder("Nouveau mot de passe", { exact: true }).fill("NouveauTest2026!");
  await page.getByPlaceholder("Confirmez le mot de passe", { exact: true }).fill("NouveauTest2026!");
  const changed = page.waitForResponse(API + "/api/member/password");
  await page.getByRole("button", { name: "Modifier le mot de passe", exact: true }).click();
  expect((await (await changed).json()).success).toBe(true);
  await page.getByRole("button", { name: "Déconnexion", exact: true }).click();
  await login(page, "membre", "NouveauTest2026!");
});

test("la confirmation de suppression du compte ferme la session et empêche la reconnexion", async ({ page, request }) => {
  await login(page);
  await page.goto("/dashboard-membre/supprimer-compte");
  const sent = page.waitForResponse(API + "/api/member/account/delete-request");
  await page.getByRole("button", { name: "Envoyer l'email de confirmation", exact: true }).click();
  expect((await (await sent).json()).success).toBe(true);
  const token = await mailToken(request, "/confirmation-suppression-compte/");
  await page.goto("/confirmation-suppression-compte/" + token);
  await expect(page.getByRole("button", { name: "Retour à l'accueil" })).toBeVisible();
  expect(await page.evaluate(() => sessionStorage.getItem("token"))).toBeNull();
  await page.goto("/connexion");
  await page.getByPlaceholder("Votre email", { exact: true }).fill("membre@example.test");
  await page.getByPlaceholder("Votre mot de passe", { exact: true }).fill(PASSWORD);
  const refused = page.waitForResponse(API + "/api/login");
  await page.getByRole("button", { name: "Me connecter", exact: true }).click();
  expect((await refused).status()).toBe(401);
  await expect(page).toHaveURL(/\/connexion$/);
});
