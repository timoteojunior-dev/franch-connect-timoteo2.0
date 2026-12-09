export const ACADEMIC_LEVELS = [
  "Ensino Secundário — 1º ciclo (7ª–9ª classe)",
  "Ensino Secundário — 2º ciclo (10ª–12ª classe)",
  "Ensino Técnico-Profissional",
  "Ensino Superior — Licenciatura",
  "Ensino Superior — Mestrado/Doutoramento",
  "Professor(a)",
  "Profissional / Autodidata",
] as const;

export function isStrongPassword(value: string) {
  return (
    value.length >= 8 &&
    /[a-z]/.test(value) &&
    /[A-Z]/.test(value) &&
    /\d/.test(value) &&
    /[^A-Za-z0-9]/.test(value)
  );
}
