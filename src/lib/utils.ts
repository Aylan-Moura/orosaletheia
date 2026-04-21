export function formatDate(dateStr: string | undefined | null): string {
  if (!dateStr) return "Data inválida";
  const date = new Date(dateStr);
  if (isNaN(date.getTime())) return "Data inválida";
  return date.toLocaleDateString("pt-BR", {
    day: "numeric",
    month: "long",
    year: "numeric",
  });
}
