export function formatDate(input: string | number | Date | null | undefined): string {
  if (input == null) return "-";
  const d = new Date(input);
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}
