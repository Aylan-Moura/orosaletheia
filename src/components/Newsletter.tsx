"use client";

import { useState } from "react";
import { subscribeNewsletter } from "@/app/actions/newsletter";

export default function Newsletter() {
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus("loading");

    const formData = new FormData(e.currentTarget);
    const result = await subscribeNewsletter(formData);

    if (result.success) {
      setStatus("success");
      (e.target as HTMLFormElement).reset();
    } else {
      setStatus("error");
    }
  }

  return (
    <section className="newsletter-section py-24 border-t border-white/5 bg-black/50 backdrop-blur-md">
      <div className="main-container max-w-5xl">
        <div className="flex flex-col lg:flex-row items-center justify-between gap-12 text-center lg:text-left">
          <div className="flex flex-col gap-4 max-w-md">
            <h3 className="font-playfair text-3xl md:text-4xl text-white">Inscreva-se na Newsletter</h3>
            <p className="font-inter text-muted text-sm md:text-base">
              Receba reflexões profundas e estudos bíblicos diretamente na sua caixa de entrada.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="w-full max-w-md flex flex-col gap-4">
            <div className="flex flex-col md:flex-row gap-3">
              <input
                type="email"
                name="email"
                required
                placeholder="Seu melhor e-mail"
                className="flex-grow bg-white/5 border border-white/10 rounded-full px-8 py-4 text-ink focus:border-accent outline-none transition-all font-inter"
              />
              <button
                type="submit"
                disabled={status === "loading" || status === "success"}
                className="px-10 py-4 bg-white text-black font-bold rounded-full hover:bg-accent hover:text-white transition-all duration-500 whitespace-nowrap disabled:opacity-50"
              >
                {status === "loading" ? "Enviando..." : status === "success" ? "Inscrito!" : "Inscrever"}
              </button>
            </div>
            {status === "success" && (
              <p className="text-accent text-xs font-inter ml-4 animate-fade-in">
                Quase lá! Verifique sua caixa de entrada para confirmar.
              </p>
            )}
            {status === "error" && (
              <p className="text-red-400 text-xs font-inter ml-4">
                Ocorreu um erro. Tente novamente mais tarde.
              </p>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
