"use server";

import { Resend } from "resend";
import { headers } from "next/headers";
import { escapeHtml, isValidEmail } from "@/lib/sanitize";
import { checkRateLimit } from "@/lib/rateLimit";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function subscribeNewsletter(formData: FormData) {
  // Rate limiting por IP
  const headerList = await headers();
  const ip = headerList.get("x-real-ip") ?? headerList.get("x-forwarded-for") ?? "unknown";
  const { allowed } = checkRateLimit(`newsletter:${ip}`, 3, 60_000);

  if (!allowed) {
    return { error: "Muitas tentativas. Aguarde um minuto e tente novamente." };
  }

  // Validação de tipo
  const email = formData.get("email");

  if (typeof email !== "string") {
    return { error: "Dados inválidos." };
  }

  const trimmedEmail = email.trim();

  if (!trimmedEmail) {
    return { error: "O e-mail é obrigatório." };
  }

  if (trimmedEmail.length > 254) {
    return { error: "E-mail muito longo." };
  }

  if (!isValidEmail(trimmedEmail)) {
    return { error: "Formato de e-mail inválido." };
  }

  try {
    // Nota: Para usar Audiências, você precisa criar uma no painel do Resend 
    // e adicionar o ID no seu arquivo .env como RESEND_AUDIENCE_ID
    const audienceId = process.env.RESEND_AUDIENCE_ID;

    if (!audienceId) {
      console.warn("RESEND_AUDIENCE_ID não configurado. Enviando apenas confirmação por e-mail.");
      // Fallback: Apenas envia um e-mail para você avisando da nova inscrição
      await resend.emails.send({
        from: "Orosaletheia <onboarding@resend.dev>",
        to: [process.env.CONTACT_EMAIL || "orosaletheia@gmail.com"],
        subject: `Nova Inscrição Newsletter: ${escapeHtml(trimmedEmail)}`,
        html: `<p>O e-mail <strong>${escapeHtml(trimmedEmail)}</strong> se inscreveu na newsletter.</p>`,
      });
    } else {
      const { error } = await resend.contacts.create({
        email: trimmedEmail,
        audienceId: audienceId,
      });

      if (error) {
        console.error("Resend Audience Error:", error);
        return { error: "Erro ao se inscrever. Verifique se o e-mail é válido." };
      }
    }

    return { success: true };
  } catch (error) {
    console.error("Server Error:", error);
    return { error: "Erro interno no servidor. Tente novamente mais tarde." };
  }
}
