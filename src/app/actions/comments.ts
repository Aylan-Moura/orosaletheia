"use server";

import { headers } from "next/headers";
import { supabase } from "@/lib/supabase";
import { escapeHtml } from "@/lib/sanitize";
import { checkRateLimit } from "@/lib/rateLimit";

export async function addComment(formData: FormData) {
  // Rate limiting por IP
  const headerList = await headers();
  const ip = headerList.get("x-real-ip") ?? headerList.get("x-forwarded-for") ?? "unknown";
  
  const { allowed } = checkRateLimit(`comments:${ip}`, 5, 60_000); // 5 comentários por minuto

  if (!allowed) {
    return { error: "Muitas tentativas. Aguarde um minuto." };
  }

  const name = formData.get("name");
  const content = formData.get("content");
  const postSlug = formData.get("postSlug");

  if (typeof name !== "string" || typeof content !== "string" || typeof postSlug !== "string") {
    return { error: "Dados inválidos." };
  }

  const cleanName = escapeHtml(name.trim());
  const cleanContent = escapeHtml(content.trim());
  const cleanPostSlug = postSlug.trim();

  if (!cleanName || !cleanContent || !cleanPostSlug) {
    return { error: "Todos os campos são obrigatórios." };
  }

  // Comentários não podem ser astronomicamente grandes
  if (cleanName.length > 50 || cleanContent.length > 5000) {
    return { error: "Os campos excedem o tamanho máximo." };
  }

  const newCommentData = {
    post_slug: cleanPostSlug,
    author: cleanName,
    content: cleanContent,
  };

  try {
    const { data, error } = await supabase
      .from("comments")
      .insert([newCommentData])
      .select();

    if (error) {
      console.error("Supabase Error:", error);
      return { error: "Erro no banco de dados." };
    }

    if (!data || data.length === 0) {
      return { error: "Não foi possível inserir o comentário." };
    }

    return { 
      success: true, 
      comment: {
        id: data[0].id,
        author: data[0].author,
        content: data[0].content,
        createdAt: data[0].created_at,
      }
    };
  } catch (error) {
    console.error("Server Error:", error);
    return { error: "Erro interno no servidor." };
  }
}
