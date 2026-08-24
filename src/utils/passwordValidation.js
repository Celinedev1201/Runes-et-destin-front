export const PASSWORD_MIN_LENGTH = 12;
export const PASSWORD_MAX_LENGTH = 100;

/**
 * Returns the first password policy error, or an empty string when valid.
 * The API applies the same rules and remains the security authority.
 */
export function getPasswordValidationError(
  password,
  label = "Le mot de passe",
) {
  if (password.length < PASSWORD_MIN_LENGTH) {
    return `${label} doit contenir au moins ${PASSWORD_MIN_LENGTH} caractères.`;
  }

  if (password.length > PASSWORD_MAX_LENGTH) {
    return `${label} ne doit pas dépasser ${PASSWORD_MAX_LENGTH} caractères.`;
  }

  if (!/\d/u.test(password)) {
    return `${label} doit contenir au moins un chiffre.`;
  }

  if (!/[\p{P}\p{S}]/u.test(password)) {
    return `${label} doit contenir au moins un caractère spécial.`;
  }

  return "";
}
