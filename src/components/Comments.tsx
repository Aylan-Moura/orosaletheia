"use client";

import { useState, useEffect } from "react";
import { formatDate } from "@/lib/utils";
import { supabase } from "@/lib/supabase";
import { escapeHtml } from "@/lib/sanitize";
import { addComment } from "@/app/actions/comments";

type Comment = {
  id: string;
  author: string;
  content: string;
  createdAt: string;
};

export default function Comments({ postSlug }: { postSlug: string }) {
  const [comments, setComments] = useState<Comment[]>([]);
  const [name, setName] = useState("");
  const [content, setContent] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSupabaseAvailable, setIsSupabaseAvailable] = useState(false);

  // Load comments from Supabase (or localStorage fallback)
  useEffect(() => {
    async function fetchComments() {
      const { data, error } = await supabase
        .from("comments")
        .select("*")
        .eq("post_slug", postSlug)
        .order("created_at", { ascending: false });

      if (!error && data) {
        setIsSupabaseAvailable(true);
        setComments(
          data.map((c: { id: string; author: string; content: string; created_at: string }) => ({
            id: c.id,
            author: c.author,
            content: c.content,
            createdAt: c.created_at,
          }))
        );
      } else {
        // Fallback to localStorage if Supabase fails or is not config
        const saved = localStorage.getItem(`comments-${postSlug}`);
        if (saved) {
          try {
            setComments(JSON.parse(saved));
          } catch (e) {
            console.error("Error parsing comments", e);
          }
        }
      }
    }

    fetchComments();
  }, [postSlug]);

  // Handle comment submission
  const handleCommentAction = async (formData: FormData) => {
    const rawName = formData.get("name") as string;
    const rawContent = formData.get("content") as string;
    
    if (!rawName?.trim() || !rawContent?.trim()) return;

    setIsSubmitting(true);
    
    // As chamadas para local storage foram mitigadas via optimismo se erro.
    const result = await addComment(formData);

    if (result.success && result.comment) {
      const createdComment: Comment = {
        id: result.comment.id,
        author: result.comment.author,
        content: result.comment.content,
        createdAt: result.comment.createdAt,
      };
      setComments([createdComment, ...comments]);
    } else {
      // Error in Server Action
      if (result.error) console.error(result.error);
      
      // Fallback to localStorage if Supabase server action fails
      const cleanName = escapeHtml(rawName.trim());
      const cleanContent = escapeHtml(rawContent.trim());
      
      const localComment: Comment = {
        id: Math.random().toString(36).substring(2, 11),
        author: cleanName,
        content: cleanContent,
        createdAt: new Date().toISOString(),
      };
      
      const MAX_LOCAL_COMMENTS = 50;
      const updatedComments = [localComment, ...comments].slice(0, MAX_LOCAL_COMMENTS);
      setComments(updatedComments);
      localStorage.setItem(`comments-${postSlug}`, JSON.stringify(updatedComments));
    }

    setContent("");
    setIsSubmitting(false);
  };

  return (
    <section className="mt-32 border-t border-white/5 pt-24 max-w-4xl mx-auto w-full flex flex-col gap-16">
      <div className="flex flex-col gap-4">
        <h2 className="font-playfair text-3xl md:text-5xl tracking-tighter">Conversas & Reflexões</h2>
        <div className="flex items-center gap-4">
          <p className="font-inter text-xs uppercase tracking-[0.3em] text-accent font-semibold">
            {comments.length} {comments.length === 1 ? 'comentário' : 'comentários'}
          </p>
          {!isSupabaseAvailable && (
            <span className="text-[9px] uppercase tracking-widest text-hint bg-white/5 px-2 py-1 rounded">
              Modo Local
            </span>
          )}
        </div>
      </div>

      <form action={handleCommentAction} className="flex flex-col gap-14 bg-card/10 p-14 md:p-20 rounded-[2.5rem] border border-white/[0.03] shadow-2xl">
        <input type="hidden" name="postSlug" value={postSlug} />
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div className="flex flex-col gap-5">
            <label className="text-[10px] uppercase tracking-widest text-hint font-bold ml-1">Seu Nome</label>
            <input
              type="text"
              name="name"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Como gostaria de ser chamado?"
              className="bg-transparent border-b border-white/10 py-4 px-2 text-ink focus:border-accent outline-none transition-all font-inter placeholder:text-hint/40"
              required
            />
          </div>
        </div>
        <div className="flex flex-col gap-5">
          <label className="text-[10px] uppercase tracking-widest text-hint font-bold ml-1">Sua Reflexão</label>
          <textarea
            name="content"
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="Compartilhe seus pensamentos sobre este ensaio..."
            rows={4}
            className="bg-transparent border border-white/10 p-6 rounded-2xl text-ink focus:border-accent outline-none transition-all font-inter resize-none placeholder:text-hint/40"
            required
          />
        </div>
        <button
          type="submit"
          disabled={isSubmitting}
          className="mt-10 self-start px-14 py-5 bg-accent text-white text-[11px] uppercase tracking-[0.3em] font-bold rounded-full hover:bg-white hover:text-black hover:scale-105 active:scale-95 transition-all duration-500 disabled:opacity-50 disabled:cursor-not-allowed shadow-xl shadow-accent/10"
        >
          {isSubmitting ? "Enviando..." : "Publicar Reflexão"}
        </button>
      </form>

      <div className="flex flex-col gap-16 mt-8">
        {comments.length > 0 ? (
          comments.map((comment) => (
            <article key={comment.id} className="group flex flex-col gap-8 animate-fade-in">
              <div className="flex items-center gap-5">
                <div className="w-10 h-10 rounded-full bg-accent/5 border border-accent/10 flex items-center justify-center font-playfair italic text-accent">
                  {comment.author.charAt(0)}
                </div>
                <div className="flex flex-col">
                  <span className="font-playfair text-xl text-ink leading-none">{comment.author}</span>
                  <time className="font-inter text-[9px] tracking-widest text-hint/60 uppercase mt-2">
                    {formatDate(comment.createdAt)}
                  </time>
                </div>
              </div>
              <div className="max-w-2xl pl-4 relative">
                <p className="font-inter text-muted/90 leading-relaxed text-[15px]">
                  {comment.content}
                </p>
                <div className="absolute top-0 -left-4 w-[1px] h-0 bg-accent/20 group-hover:h-full transition-all duration-700" />
              </div>
            </article>
          ))
        ) : (
          <div className="py-32 flex flex-col items-center gap-8 text-center">
            <div className="w-16 h-[1px] bg-white/5" />
            <p className="text-hint/50 italic font-playfair text-xl">
              O silêncio ainda impera por aqui.<br />
              Inicie a conversa compartilhando sua visão.
            </p>
            <div className="w-16 h-[1px] bg-white/5" />
          </div>
        )}
      </div>
    </section>
  );
}
