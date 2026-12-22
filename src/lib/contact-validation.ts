export interface ContactValues {
  name: string;
  email: string;
  process: string;
}

export type ContactErrors = Partial<Record<keyof ContactValues, string>>;

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export function validateContact(values: ContactValues): ContactErrors {
  const errors: ContactErrors = {};
  const name = values.name.trim();
  const email = values.email.trim();
  const process = values.process.trim();

  if (name.length < 2) errors.name = "Contame tu nombre.";
  else if (name.length > 80) errors.name = "El nombre es demasiado largo.";

  if (!email) errors.email = "Necesito un email para responderte.";
  else if (!EMAIL_RE.test(email) || email.length > 200) errors.email = "Ese email no parece válido.";

  if (process.length < 10) errors.process = "Contame un poco más (al menos 10 caracteres).";
  else if (process.length > 1000) errors.process = "Máximo 1000 caracteres.";

  return errors;
}
