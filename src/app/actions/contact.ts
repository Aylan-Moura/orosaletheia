"use server";

import { Resend } from "resend";
import { headers } from "next/headers";
import { escapeHtml, isValidEmail } from "@/lib/sanitize";
import { checkRateLimit } from "@/lib/rateLimit";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function sendContactEmail(formData: FormData) {
  // Rate limiting por IP
  const headerList = await headers();
  const ip = headerList.get("x-real-ip") ?? headerList.get("x-forwarded-for") ?? "unknown";
  const { allowed } = checkRateLimit(`contact:${ip}`, 3, 60_000);

  if (!allowed) {
    return { error: "Muitas tentativas. Aguarde um minuto e tente novamente." };
  }

  // Validação de tipos
  const name = formData.get("name");
  const email = formData.get("email");
  const message = formData.get("message");

  if (typeof name !== "string" || typeof email !== "string" || typeof message !== "string") {
    return { error: "Dados inválidos." };
  }

  const trimmedName = name.trim();
  const trimmedEmail = email.trim();
  const trimmedMessage = message.trim();

  // Validação de presença
  if (!trimmedName || !trimmedEmail || !trimmedMessage) {
    return { error: "Todos os campos são obrigatórios." };
  }

  // Validação de tamanho
  if (trimmedName.length > 100) {
    return { error: "Nome muito longo (máximo 100 caracteres)." };
  }
  if (trimmedEmail.length > 254) {
    return { error: "E-mail muito longo." };
  }
  if (trimmedMessage.length > 5000) {
    return { error: "Mensagem muito longa (máximo 5000 caracteres)." };
  }

  // Validação de formato
  if (!isValidEmail(trimmedEmail)) {
    return { error: "Formato de e-mail inválido." };
  }

  try {
    const { data, error } = await resend.emails.send({
      from: "Orosaletheia <onboarding@resend.dev>", // Mudar para domínio próprio depois
      to: [process.env.CONTACT_EMAIL || "orosaletheia@gmail.com"],
      subject: `Novo Contato: ${escapeHtml(trimmedName)}`,
      replyTo: trimmedEmail,
      html: `
        <h2>Nova mensagem do blog Orosaletheia</h2>
        <p><strong>Nome:</strong> ${escapeHtml(trimmedName)}</p>
        <p><strong>E-mail:</strong> ${escapeHtml(trimmedEmail)}</p>
        <p><strong>Mensagem:</strong></p>
        <p>${escapeHtml(trimmedMessage).replace(/\n/g, "<br>")}</p>
      `,
    });

    if (error) {
      console.error("Resend Error:", error);
      return { error: "Erro ao enviar a mensagem. Tente novamente mais tarde." };
    }

    return { success: true };
  } catch (error) {
    console.error("Server Error:", error);
    return { error: "Erro interno no servidor. Tente novamente mais tarde." };
  }
}
