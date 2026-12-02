import process from "node:process";
import fs from "node:fs";
import { spawnSync } from "node:child_process";

if (!fs.existsSync("src/main.jsx")) throw new Error("Lancer ce script depuis le dossier du front.");
const result = spawnSync(process.platform === "win32" ? "npm.cmd" : "npm", ["install", "--save-dev", "--save-exact", "@playwright/test@1.65.2"], { stdio: "inherit", shell: process.platform === "win32" });
if (result.error || result.status !== 0) process.exit(result.status || 1);
const file = JSON.parse(fs.readFileSync("package.json", "utf8"));
file.scripts = { ...file.scripts, "test:e2e": "playwright test", "test:e2e:report": "playwright show-report" };
fs.writeFileSync("package.json", JSON.stringify(file, null, 2) + "\n");
for (const filename of [".gitignore", ".dockerignore"]) {
  const ignored = fs.existsSync(filename) ? fs.readFileSync(filename, "utf8") : "";
  for (const path of ["test-results/", "playwright-report/", "coverage/"]) {
    if (!ignored.includes(path)) fs.appendFileSync(filename, "\n" + path + "\n");
  }
}
console.log("Playwright installé. Installer Chromium : npx playwright install chromium");
