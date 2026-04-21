import Link from "next/link";
import { getAllPosts } from "@/lib/posts";
import { formatDate } from "@/lib/utils";
import Image from "next/image";
import PostCard from "@/components/PostCard";
import ContactForm from "@/components/ContactForm";

export default function Home() {
  const posts = getAllPosts().slice(0, 3);

  return (
    <div className="pt-24 bg-bg text-ink min-h-screen flex flex-col gap-40 md:gap-64">
      {/* HERO SECTION */}
      <section className="relative min-h-[90vh] flex items-center pt-16 md:pt-32 overflow-hidden bg-bg">
        {/* Background Image */}
        <div className="absolute inset-0 z-0">
          <Image
            src="/images/montanha.jpg"
            alt="Vista da montanha"
            fill
            priority
            className="object-cover opacity-50"
          />
          {/* Overlays for legibility */}
          <div className="absolute inset-0 bg-gradient-to-r from-bg via-bg/80 to-transparent lg:w-2/3" />
          <div className="absolute inset-0 bg-gradient-to-t from-bg via-transparent to-transparent" />
        </div>

        <div className="main-container relative z-10 w-full">
          <div className="flex flex-col gap-12 md:gap-16 max-w-4xl">
            <h1 className="fade-up text-[clamp(56px,12vw,120px)] leading-[1.1] font-playfair font-medium tracking-tighter text-white">
              Orosaletheia
            </h1>
            <div className="fade-up-delay flex flex-col gap-8 md:gap-12 border-l-2 border-accent pl-6 md:pl-8">
              <p className="text-2xl md:text-5xl font-playfair italic text-ink/90 leading-tight max-w-3xl">
                &quot;Crescendo em conhecimento e fé <br className="hidden md:block" /> através das Escrituras&quot;
              </p>
              <p className="text-muted text-base md:text-xl leading-relaxed font-inter max-w-xl">
                Nascido de um desejo profundo de expor fielmente a Palavra. 
                Fundamentados na fé reformada, buscamos a verdade revelada em Jesus Cristo 
                através de estudos e pregações expositivas.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* RECENT ESSAYS */}
      <section className="py-32 md:py-48 bg-card/10">
        <div className="main-container">
          <div className="flex flex-col md:flex-row items-start md:items-end justify-between gap-8 mb-16 border-b border-white/5 pb-8">
            <div className="flex flex-col gap-4">
              <p className="font-inter text-[10px] uppercase tracking-[0.5em] text-accent font-semibold">
                Arquivos
              </p>
              <h2 className="text-4xl md:text-6xl font-playfair leading-tight">Ensaios Recentes</h2>
            </div>
            <Link 
              href="/blog" 
              className="group flex items-center gap-6 text-xs uppercase tracking-[0.3em] font-inter text-muted hover:text-ink transition-all duration-300"
            >
              Explorar todos 
              <span className="w-16 h-[1px] bg-muted/20 group-hover:bg-accent group-hover:w-24 transition-all duration-300" />
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 md:gap-20">
            {posts.length > 0 && (
              <div className="lg:col-span-7 flex flex-col">
                <PostCard post={posts[0]} index={0} />
              </div>
            )}
            <div className="lg:col-span-5 flex flex-col gap-12 md:gap-20">
              {posts.slice(1, 3).map((post, idx) => (
                <PostCard key={post.slug} post={post} index={idx + 1} />
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CONTACT SECTION */}
      <section id="contact" className="py-40 md:py-64 relative overflow-hidden bg-bg flex flex-col items-center">
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-accent/[0.03] blur-[160px] rounded-full pointer-events-none" />
        
        <div className="main-container relative z-10 flex flex-col items-center text-center gap-16 md:gap-24">
          <div className="flex flex-col gap-8 items-center">
            <p className="font-inter text-[11px] uppercase tracking-[0.6em] text-accent font-semibold">
              Contato
            </p>
            <h2 className="text-5xl md:text-8xl font-playfair tracking-tighter leading-[1.1] text-white max-w-4xl">
              Vamos <br /> 
              <span className="italic">crescer juntos</span>
            </h2>
            <p className="text-muted text-lg md:text-xl font-inter max-w-2xl mx-auto leading-relaxed">
              Este espaço nasceu para compartilhar a sã doutrina. 
              Se você deseja compartilhar sua visão, dúvida ou estudo conosco, utilize o formulário abaixo.
            </p>
          </div>

          <ContactForm />

          <div className="pt-8 border-t border-white/5 w-full flex flex-col items-center gap-4">
            <p className="text-[10px] uppercase tracking-widest text-hint">Ou se preferir</p>
            <a
              href={`mailto:${process.env.CONTACT_EMAIL || "orosaletheia@gmail.com"}`}
              className="text-muted hover:text-accent transition-colors font-inter text-sm"
            >
              {process.env.CONTACT_EMAIL || "orosaletheia@gmail.com"}
            </a>
          </div>
        </div>
      </section>

    </div>
  );
}
