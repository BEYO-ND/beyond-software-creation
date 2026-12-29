/** Removes inline backtick markers used for Latin technical terms in dictionaries. */
export function plainText(input: string): string {
  return input.replace(/`/g, "");
}

/** True when the string contains no Sinhala script characters. */
export function hasNoSinhala(input: string): boolean {
  return !/[\u0D80-\u0DFF]/.test(input);
}
