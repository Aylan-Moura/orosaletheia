"use client";

import { useState, useEffect, useRef } from "react";

interface AudioPlayerProps {
  text: string;
}

export default function AudioPlayer({ text }: AudioPlayerProps) {
  const [isPlaying, setIsPlaying] = useState(false);
  const [progress, setProgress] = useState(0);
  const isSupported = typeof window !== "undefined" && !!window.speechSynthesis;
  const utteranceRef = useRef<SpeechSynthesisUtterance | null>(null);

  useEffect(() => {
    if (!isSupported) {
      return;
    }

    // Clean text: remove MDX tags/metadata if needed (basic string cleaning)
    const cleanText = text
      .replace(/---[\s\S]*?---/, "") // remove frontmatter
      .replace(/<[^>]*>?/gm, "") // remove html-like tags
      .replace(/[#*`_]/g, ""); // remove simple markdown chars

    utteranceRef.current = new SpeechSynthesisUtterance(cleanText);
    utteranceRef.current.lang = "pt-BR";
    utteranceRef.current.rate = 0.9; // Slightly slower for better clarity

    utteranceRef.current.onboundary = (event) => {
      // Basic progress approximation
      const charIndex = event.charIndex;
      const totalChars = cleanText.length;
      setProgress((charIndex / totalChars) * 100);
    };

    utteranceRef.current.onend = () => {
      setIsPlaying(false);
      setProgress(0);
    };

    return () => {
      window.speechSynthesis.cancel();
      setIsPlaying(false);
      setProgress(0);
    };
  }, [text]);

  const togglePlay = () => {
    if (isPlaying) {
      window.speechSynthesis.pause();
      setIsPlaying(false);
    } else {
      if (window.speechSynthesis.paused) {
        window.speechSynthesis.resume();
      } else {
        window.speechSynthesis.cancel();
        if (utteranceRef.current) {
          window.speechSynthesis.speak(utteranceRef.current);
        }
      }
      setIsPlaying(true);
    }
  };

  if (!isSupported) return null;

  return (
    <div className="flex flex-col gap-6 p-6 rounded-[2rem] bg-white/5 border border-white/10 backdrop-blur-xl mb-12 animate-fade-in group min-h-[120px] w-full">
      <div className="flex items-center justify-between gap-6">
        <div className="flex items-center gap-6">
          <button
            onClick={togglePlay}
            className="w-14 h-14 rounded-full bg-accent flex items-center justify-center text-white shadow-lg shadow-accent/20 transition-all duration-300 hover:scale-105 active:scale-95"
          >
            {isPlaying ? (
              <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
                <path d="M6 19h4V5H6v14zm8-14v14h4V5h-4z" />
              </svg>
            ) : (
              <svg className="w-6 h-6 ml-1" fill="currentColor" viewBox="0 0 24 24">
                <path d="M8 5v14l11-7z" />
              </svg>
            )}
          </button>
          <div className="flex flex-col">
            <span className="font-playfair text-xl text-white">Ouvir este ensaio</span>
            <span className="font-inter text-[10px] uppercase tracking-widest text-hint">Narração em tempo real</span>
          </div>
        </div>

        <div className="hidden md:flex flex-col items-end gap-1">
          <span className="font-inter text-[10px] uppercase tracking-[0.2em] text-accent font-bold">PT-BR</span>
          <div className="flex gap-1">
            {[1, 2, 3].map((i) => (
              <div 
                key={i} 
                className={`w-0.5 h-3 bg-accent/30 rounded-full ${isPlaying ? 'animate-pulse' : ''}`}
                style={{ animationDelay: `${i * 0.2}s` }}
              />
            ))}
          </div>
        </div>
      </div>

      <div className="relative w-full h-1.5 bg-white/5 rounded-full overflow-hidden">
        <div 
          className="absolute top-0 left-0 h-full bg-accent transition-all duration-500 ease-linear"
          style={{ width: `${progress}%` }}
        />
      </div>
    </div>
  );
}
