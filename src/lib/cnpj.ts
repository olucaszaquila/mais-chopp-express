/**
 * Validação de CNPJ, incluindo o formato alfanumérico (IN RFB 2.229/2024, em vigor desde jul/2026):
 * 12 caracteres [0-9A-Z] + 2 dígitos verificadores numéricos.
 * Cada caractere vale (código ASCII - 48), então dígitos continuam valendo 0–9.
 */
export function normalizeCnpj(input: string) {
  return input.toUpperCase().replace(/[^0-9A-Z]/g, "");
}

export function isValidCnpj(input: string) {
  const c = normalizeCnpj(input);
  if (!/^[0-9A-Z]{12}\d{2}$/.test(c)) return false;
  if (/^(\d)\1{13}$/.test(c)) return false;

  const dv = (base: string) => {
    let weight = 2;
    let sum = 0;
    for (let i = base.length - 1; i >= 0; i--) {
      sum += (base.charCodeAt(i) - 48) * weight;
      weight = weight === 9 ? 2 : weight + 1;
    }
    const r = sum % 11;
    return r < 2 ? 0 : 11 - r;
  };

  const d1 = dv(c.slice(0, 12));
  const d2 = dv(c.slice(0, 12) + d1);
  return c.endsWith(`${d1}${d2}`);
}

export function formatCnpj(input: string) {
  const c = normalizeCnpj(input).slice(0, 14);
  return c
    .replace(/^(.{2})(.)/, "$1.$2")
    .replace(/^(.{2})\.(.{3})(.)/, "$1.$2.$3")
    .replace(/^(.{2})\.(.{3})\.(.{3})(.)/, "$1.$2.$3/$4")
    .replace(/^(.{2})\.(.{3})\.(.{3})\/(.{4})(.)/, "$1.$2.$3/$4-$5");
}
