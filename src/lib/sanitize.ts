/**
 * Escapa caracteres HTML especiais para prevenir XSS/HTML Injection.
 * Usado em server actions que interpolam input de usuário em templates HTML.
 */
export function escapeHtml(str: string): string {
  return str
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#039;");
}

/**
 * Valida formato básico de e-mail.
 * Não substitui validação real (envio de confirmação), mas bloqueia inputs malformados.
 */
export function isValidEmail(email: string): boolean {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
}
