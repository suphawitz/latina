/** Zero-padded 2-digit index ("01"). */
export function pad2(n: number): string {
  return String(n).padStart(2, "0");
}
