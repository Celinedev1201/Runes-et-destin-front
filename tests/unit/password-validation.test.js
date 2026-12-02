import { describe, expect, it } from "vitest";
import { getPasswordValidationError } from "../../src/services/PasswordValidationService.jsx";

describe("Validation du mot de passe", () => {
  it.each(["", "Court1!", "a".repeat(9) + "1!"])("refuse un mot de passe trop court : %s", (password) => {
    expect(getPasswordValidationError(password)).toMatch(/au moins 12/);
  });
  it.each(["a".repeat(10) + "1!", "a".repeat(98) + "1!", "ÉléphantBleu1!"])("accepte les bornes et les lettres accentuées : %s", (password) => {
    expect(getPasswordValidationError(password)).toBe("");
  });
  it("refuse 101 caractères", () => expect(getPasswordValidationError("a".repeat(99) + "1!")).toMatch(/trop long/));
  it("exige un chiffre", () => expect(getPasswordValidationError("MotDePasse!!")).toMatch(/chiffre/));
  it.each(["MotDePasse12", "MotDePasse12 ", "MotDePasse12é"])("les lettres et les espaces ne sont pas un caractère spécial : %s", (password) => {
    expect(getPasswordValidationError(password)).toMatch(/caractère spécial/);
  });
});
