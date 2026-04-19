import { getAllPosts } from "@/lib/posts";
import type { Metadata } from "next";
import BlogContainer from "@/components/BlogContainer";

export const metadata: Metadata = {
  title: "Estudos & Ensaios — Orosaletheia",
  description: "Exposição fiel das Escrituras fundamentada na fé reformada e no crescimento em Jesus Cristo.",
};

export default function BlogPage() {
  const posts = getAllPosts();

  return (
    <div className="min-h-screen pt-36 pb-16 main-container flex flex-col gap-16">
      {/* Cabeçalho */}
      <div className="fade-up flex flex-col gap-4 max-w-4xl border-l border-accent/20 pl-6 md:pl-8">
        <p className="font-inter text-[10px] tracking-[0.5em] uppercase text-accent font-semibold">
          Estudos & Ensaios
        </p>

        <h1 className="text-[clamp(40px,6vw,72px)] leading-[1.1] font-playfair font-medium tracking-tighter">
          Exposição fiel <br />
          <span className="italic">das Escrituras</span>
        </h1>
        
        <p className="text-muted font-inter text-sm md:text-base max-w-xl leading-relaxed">
          Mensagens e estudos com base na fé reformada, buscando sempre 
          expor a Palavra de forma real e profunda para o crescimento em Jesus Cristo.
        </p>
      </div>

      <BlogContainer initialPosts={posts} />
    </div>
  );
}
