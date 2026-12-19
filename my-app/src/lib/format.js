/** Formats a rand price such as "R1000" as "R1 000" (South African style). */
export function formatRand(price) {
  const digits = String(price).replace(/[^\d]/g, "");
  return digits ? `R${Number(digits).toLocaleString("en-ZA").replace(/[\s,]/g, "\u00a0")}` : String(price);
}
