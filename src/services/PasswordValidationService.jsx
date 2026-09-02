export const PASSWORD_MIN_LENGTH = 12;
export const PASSWORD_MAX_LENGTH = 100;

export function getPasswordValidationError(password) {
  if (password.length < PASSWORD_MIN_LENGTH) {
    return `Le mot de passe doit contenir au moins ${PASSWORD_MIN_LENGTH} caractères.`;
  }

  if (password.length > PASSWORD_MAX_LENGTH) {
    return "Le mot de passe est trop long.";
  }

  if (!/\d/.test(password)) {
    return "Le mot de passe doit contenir au moins un chiffre.";
  }

  if (!/[^\p{L}\p{N}\s]/u.test(password)) {
    return "Le mot de passe doit contenir au moins un caractère spécial.";
  }

  return "";
}
