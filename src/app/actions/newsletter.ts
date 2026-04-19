"use server";

import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function subscribeNewsletter(formData: FormData) {
  const email = formData.get("email") as string;

  if (!email) {
    return { error: "O e-mail é obrigatório." };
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
        subject: `Nova Inscrição Newsletter: ${email}`,
        html: `<p>O e-mail <strong>${email}</strong> se inscreveu na newsletter.</p>`,
      });
    } else {
      const { error } = await resend.contacts.create({
        email: email,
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
