"use client";

import { useState, useEffect, useCallback } from "react";
import type { Post } from "@/lib/types";
import Link from "next/link";
import Comments from "./Comments";
import AudioPlayer from "./AudioPlayer";

function useScrollProgress() {
  const [progress, setProgress] = useState(0);

  useEffect(() => {
    const handleScroll = () => {
      const winScroll = document.documentElement.scrollTop;
      const height = document.documentElement.scrollHeight - document.documentElement.clientHeight;
      const scrolled = height > 0 ? (winScroll / height) * 100 : 0;
      setProgress(scrolled);
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    
    // Trigger RefTagger for dynamic content
    const w = window as unknown as { refTagger?: { tag: () => void } };
    if (typeof w.refTagger !== "undefined" && w.refTagger.tag) {
      w.refTagger.tag();
    }

    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return progress;
}

function useImmersiveMode() {
  const [isImmersive, setIsImmersive] = useState(false);

  useEffect(() => {
    if (isImmersive) {
      document.body.classList.add("immersive-active");
    } else {
      document.body.classList.remove("immersive-active");
    }
    return () => document.body.classList.remove("immersive-active");
  }, [isImmersive]);

  const toggle = useCallback(() => setIsImmersive((v) => !v), []);

  return { isImmersive, toggle };
}

interface PostContainerProps {
  post: Post;
  children: React.ReactNode;
}

export default function PostContainer({ post, children }: PostContainerProps) {
  const progress = useScrollProgress();
  const { isImmersive, toggle } = useImmersiveMode();

  return (
    <div className={`transition-all duration-700 ${isImmersive ? "max-w-3xl mx-auto" : ""}`}>
      {/* Progress Bar */}
      <div className="fixed top-0 left-0 w-full h-1 z-50">
        <div 
          className="h-full bg-accent transition-all duration-300" 
          style={{ width: `${progress}%` }}
        />
      </div>

      {/* Floating Controls */}
      <div className="fixed bottom-12 right-12 z-50 flex flex-col gap-4">
        <button
          onClick={toggle}
          className={`w-14 h-14 rounded-full flex items-center justify-center backdrop-blur-xl border border-white/10 shadow-2xl transition-all duration-500 hover:scale-110 active:scale-95 ${
            isImmersive ? "bg-accent text-white" : "bg-white/5 text-ink"
          }`}
          title={isImmersive ? "Sair do Modo Imersivo" : "Ativar Modo Imersivo"}
        >
          {isImmersive ? (
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
            </svg>
          ) : (
            <svg className="w-6 h-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.247 18 16.5 18c-1.746 0-3.332.477-4.5 1.253" />
            </svg>
          )}
        </button>
      </div>

      <div className="flex flex-col gap-12">
        {/* Audio Player */}
        <div className="w-full">
          <AudioPlayer text={post.content} />
        </div>

        {/* Post Header and Content */}
        <div className="flex flex-col gap-16">
          {children}
        </div>

        {/* Categories Badges in Footer */}
        <div className="flex flex-wrap gap-3 mt-8">
          {post.categories?.map((cat: string) => (
            <span key={cat} className="px-4 py-1.5 bg-white/5 border border-white/10 rounded-full text-[10px] uppercase tracking-widest text-accent font-bold">
              {cat}
            </span>
          ))}
        </div>

        {/* Comentários */}
        <div className={isImmersive ? "hidden" : ""}>
          <Comments postSlug={post.slug} />
        </div>

        {/* Rodapé do post */}
        <footer className={`mt-32 pt-12 border-t border-white/5 flex justify-between items-center ${isImmersive ? "hidden" : ""}`}>
          <Link
            href="/blog"
            className="font-playfair italic text-xl text-ink hover:text-accent transition-colors border-b border-white/10 hover:border-accent"
          >
            ← Voltar aos ensaios
          </Link>
          
          <button 
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="font-inter text-[10px] uppercase tracking-widest text-hint hover:text-ink transition-colors"
          >
            Voltar ao topo ↑
          </button>
        </footer>
      </div>
    </div>
  );
}
