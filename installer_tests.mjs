import fs from "node:fs";
import { spawnSync } from "node:child_process";

if (!fs.existsSync("package.json") || !fs.existsSync("src/main.jsx")) {
  console.error("Lance ce script à la racine de Runes-et-destin-front.");
  process.exit(1);
}

const packages = [
  "vitest@5.1.2",
  "@vitest/coverage-v8@5.1.2",
  "@testing-library/react@16.3.3",
  "@testing-library/jest-dom@8.0.0",
  "@testing-library/user-event@14.6.14",
  // Compatible avec Node 24.13.1, contrairement à jsdom 30 et 31.
  "jsdom@29.0.1",
];

const result = spawnSync(process.platform === "win32" ? "npm.cmd" : "npm", [
  "install", "--save-dev", "--save-exact", ...packages,
], { stdio: "inherit", shell: process.platform === "win32" });
if (result.error || result.status !== 0) {
  console.error("Installation interrompue :", result.error?.message || result.status);
  process.exit(result.status || 1);
}

const file = JSON.parse(fs.readFileSync("package.json", "utf8"));
file.scripts = {
  ...file.scripts,
  test: "vitest run",
  "test:watch": "vitest",
  "test:coverage": "vitest run --coverage",
};
fs.writeFileSync("package.json", JSON.stringify(file, null, 2) + "\n");
const ignored = fs.existsSync(".gitignore") ? fs.readFileSync(".gitignore", "utf8") : "";
if (!ignored.split(/\r?\n/).some(line => ["coverage", "coverage/", "/coverage/"].includes(line.trim()))) {
  fs.appendFileSync(".gitignore", "\n# Rapport de couverture des tests\ncoverage/\n");
}
console.log("Outils de test installés. Lance : npm test");
