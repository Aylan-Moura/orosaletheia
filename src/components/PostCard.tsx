import Link from "next/link";
import { formatDate } from "@/lib/utils";
import type { PostMeta } from "@/lib/types";
import Image from "next/image";

export default function PostCard({ post, index }: { post: PostMeta; index?: number }) {
  const displayIndex = index !== undefined ? (index + 1).toString().padStart(2, '0') : null;

  return (
    <Link href={`/blog/${post.slug}`} className="block group">
      <article className="relative aspect-[4/5] md:aspect-[16/20] overflow-hidden rounded-[2rem] bg-card border border-white/5 transition-all duration-700 hover:border-accent/30 hover:shadow-[0_0_80px_-20px_rgba(217,119,6,0.15)] flex flex-col">
        {/* Background Image Container */}
        <div className="absolute inset-0 z-0">
          {post.coverImage ? (
            <Image
              src={post.coverImage}
              alt={post.title}
              fill
              className="object-cover transition-transform duration-1000 group-hover:scale-110 opacity-40 group-hover:opacity-60"
            />
          ) : (
            <div className="absolute inset-0 bg-accent/[0.02]" />
          )}
          
          {/* Gradients to ensure text readability */}
          <div className="absolute inset-0 bg-gradient-to-t from-bg via-bg/20 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-b from-bg/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700" />
        </div>

        {/* Backdrop Index Number */}
        {displayIndex && (
          <span className="absolute top-4 right-8 font-playfair text-[120px] md:text-[160px] leading-none text-white/[0.03] select-none group-hover:text-accent/[0.05] transition-all duration-1000 group-hover:-translate-y-4">
            {displayIndex}
          </span>
        )}

        {/* Categories (Top Left) */}
        <div className="absolute top-8 left-8 z-20 flex flex-wrap gap-2">
          {post.categories.slice(0, 2).map((cat) => (
            <span 
              key={cat}
              className="px-3 py-1 bg-white/5 backdrop-blur-md border border-white/10 rounded-full text-[9px] uppercase tracking-widest text-white/80 font-bold"
            >
              {cat}
            </span>
          ))}
        </div>

        {/* Content Container */}
        <div className="relative z-10 h-full p-6 md:p-8 flex flex-col justify-end transition-transform duration-700 group-hover:-translate-y-2">
          
          {/* Date & Reading Time Row */}
          <div className="flex items-center gap-4 mb-2">
            <span className="font-inter text-[10px] tracking-[0.4em] uppercase text-accent font-bold">
              {formatDate(post.date)}
            </span>
            <div className="w-4 h-[1px] bg-white/10" />
            <span className="font-inter text-[10px] tracking-[0.2em] text-hint uppercase">
              {post.readingTime}
            </span>
          </div>

          {/* Title & Excerpt */}
          <div className="flex flex-col gap-4">
            <h2 className="font-playfair text-3xl md:text-5xl leading-[1.1] text-white tracking-tighter group-hover:text-accent transition-colors duration-500">
              {post.title}
            </h2>
            <p className="font-inter text-sm md:text-base text-muted/70 leading-relaxed line-clamp-2 max-w-sm group-hover:text-muted transition-colors duration-500">
              {post.excerpt}
            </p>
          </div>

          {/* CTA Row (Hidden until hover) */}
          <div className="mt-6 flex items-center gap-4 text-[11px] uppercase tracking-[0.3em] font-inter text-white font-bold opacity-0 group-hover:opacity-100 transition-all duration-700 translate-y-4 group-hover:translate-y-0">
            <span className="w-8 h-[1px] bg-accent" />
            Ler Ensaio 
            <span className="text-lg leading-none -mt-1 group-hover:translate-x-2 transition-transform duration-500">→</span>
          </div>
        </div>

        {/* Bottom decorative bar */}
        <div className="absolute bottom-0 left-0 h-[2px] w-0 bg-accent transition-all duration-700 group-hover:w-full" />
      </article>
    </Link>
  );
}
