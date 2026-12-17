export function formatDate(input: string | number | Date | null | undefined): string {
  if (input == null) return "-";
  const date = new Date(input);
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}
