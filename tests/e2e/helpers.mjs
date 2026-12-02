import process from "node:process";
import { test as base, expect } from "@playwright/test";
import { spawnSync } from "node:child_process";
import { resolve } from "node:path";

export const API = "http://127.0.0.1:18085";
export const MAIL = "http://127.0.0.1:18086";
export const PASSWORD = "TestLocal2026!";

const test = base.extend({
  databaseReady: [async ({ request }, use) => {
  const status = await request.get(API + "/api/status");
  expect(status.headers()["x-runes-test-environment"]).toBe("runes_destins_test");
  const backend = process.env.RUNES_E2E_BACK_ROOT || resolve("../Runes-et-destin-back");
  const native = process.env.RUNES_E2E_NATIVE_PHP;
  const command = native || "docker";
  const args = native ? ["tests/Functional/prepare-e2e.php"] : [
    "compose", "-f", "compose.functional.yaml", "-f", "compose.e2e.yaml",
    "exec", "-T", "api-test", "php", "tests/Functional/prepare-e2e.php",
  ];
  const fixtures = spawnSync(command, args, { cwd: backend, encoding: "utf8" });
  if (fixtures.error || fixtures.status !== 0) {
    throw new Error("Préparation de la base E2E impossible : " + (fixtures.error?.message || fixtures.stdout + fixtures.stderr));
  }
  expect((await request.post(MAIL + "/__test/reset")).ok()).toBe(true);
  await use();
  }, { auto: true }],
});

export async function login(page, actor = "membre", password = PASSWORD) {
  await page.goto("/connexion");
  await page.getByPlaceholder("Votre email", { exact: true }).fill(actor.includes("@") ? actor : actor + "@example.test");
  await page.getByPlaceholder("Votre mot de passe", { exact: true }).fill(password);
  await page.getByRole("button", { name: "Me connecter", exact: true }).click();
  await expect(page).toHaveURL(actor === "admin" ? /\/admin$/ : /\/dashboard-membre$/);
}

export async function mailToken(request, route) {
  const response = await request.get(MAIL + "/__test/mails");
  const { mails } = await response.json();
  expect(mails.length).toBeGreaterThan(0);
  const token = mails.at(-1).htmlContent.match(new RegExp(route + "([a-f0-9]{64})"))?.[1];
  expect(token).toHaveLength(64);
  return token;
}

export { test, expect };
