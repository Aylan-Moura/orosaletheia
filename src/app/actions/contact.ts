"use server";

import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function sendContactEmail(formData: FormData) {
  const name = formData.get("name") as string;
  const email = formData.get("email") as string;
  const message = formData.get("message") as string;

  if (!name || !email || !message) {
    return { error: "Todos os campos são obrigatórios." };
  }

  try {
    const { data, error } = await resend.emails.send({
      from: "Orosaletheia <onboarding@resend.dev>", // Mudar para domínio próprio depois
      to: [process.env.CONTACT_EMAIL || "orosaletheia@gmail.com"],
      subject: `Novo Contato: ${name}`,
      replyTo: email,
      html: `
        <h2>Nova mensagem do blog Orosaletheia</h2>
        <p><strong>Nome:</strong> ${name}</p>
        <p><strong>E-mail:</strong> ${email}</p>
        <p><strong>Mensagem:</strong></p>
        <p>${message.replace(/\n/g, "<br>")}</p>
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
