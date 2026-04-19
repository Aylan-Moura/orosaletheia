"use client";

import { useState } from "react";
import { sendContactEmail } from "@/app/actions/contact";

export default function ContactForm() {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");
  const [errorMessage, setErrorMessage] = useState("");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");
    setErrorMessage("");

    const formData = new FormData(e.currentTarget);
    const result = await sendContactEmail(formData);

    if (result.success) {
      setStatus("success");
      (e.target as HTMLFormElement).reset();
    } else {
      setStatus("error");
      setErrorMessage(result.error || "Ocorreu um erro inesperado.");
    }
  }

  if (status === "success") {
    return (
      <div className="flex flex-col items-center gap-6 animate-fade-in py-12">
        <div className="w-16 h-16 rounded-full bg-accent/20 flex items-center justify-center">
          <svg className="w-8 h-8 text-accent" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
          </svg>
        </div>
        <div className="text-center">
          <h3 className="font-playfair text-2xl mb-2">Mensagem Enviada!</h3>
          <p className="text-muted font-inter">Obrigado por compartilhar conosco. Responderemos em breve.</p>
        </div>
        <button 
          onClick={() => setStatus("idle")}
          className="text-xs uppercase tracking-widest text-accent hover:text-white transition-colors"
        >
          Enviar outra mensagem
        </button>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="w-full max-w-2xl flex flex-col gap-8 md:gap-12 text-left">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <div className="flex flex-col gap-4">
          <label className="text-[10px] uppercase tracking-[0.2em] text-hint font-bold ml-1">Seu Nome</label>
          <input
            type="text"
            name="name"
            required
            placeholder="Como podemos te chamar?"
            className="bg-transparent border-b border-white/10 py-4 px-2 text-ink focus:border-accent outline-none transition-all font-inter placeholder:text-hint/40"
          />
        </div>
        <div className="flex flex-col gap-4">
          <label className="text-[10px] uppercase tracking-[0.2em] text-hint font-bold ml-1">Seu E-mail</label>
          <input
            type="email"
            name="email"
            required
            placeholder="exemplo@email.com"
            className="bg-transparent border-b border-white/10 py-4 px-2 text-ink focus:border-accent outline-none transition-all font-inter placeholder:text-hint/40"
          />
        </div>
      </div>
      
      <div className="flex flex-col gap-4">
        <label className="text-[10px] uppercase tracking-[0.2em] text-hint font-bold ml-1">Sua Mensagem</label>
        <textarea
          name="message"
          required
          placeholder="Compartilhe seu pensamento, dúvida ou estudo..."
          rows={4}
          className="bg-transparent border border-white/10 p-6 rounded-2xl text-ink focus:border-accent outline-none transition-all font-inter resize-none placeholder:text-hint/40"
        />
      </div>

      {status === "error" && (
        <p className="text-red-400 text-sm font-inter">{errorMessage}</p>
      )}

      <button
        type="submit"
        disabled={status === "loading"}
        className="group relative self-center md:self-start px-12 py-5 bg-white text-black text-[11px] uppercase tracking-[0.3em] font-bold rounded-full hover:bg-accent hover:text-white transition-all duration-500 disabled:opacity-50 shadow-xl"
      >
        <span className="relative z-10">
          {status === "loading" ? "Enviando..." : "Enviar Mensagem"}
        </span>
      </button>
    </form>
  );
}
