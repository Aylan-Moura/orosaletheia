import { getPostBySlug, getAllPosts } from "@/lib/posts";
import { formatDate } from "@/lib/utils";
import { MDXRemote } from "next-mdx-remote/rsc";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import PostContainer from "@/components/PostContainer";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  const posts = getAllPosts();
  return posts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  try {
    const post = getPostBySlug(slug);
    return {
      title: `${post.title} — Orosaletheia`,
      description: post.excerpt,
    };
  } catch {
    return {};
  }
}

export default async function PostPage({ params }: Props) {
  const { slug } = await params;

  let post;
  try {
    post = getPostBySlug(slug);
  } catch {
    notFound();
  }

  return (
    <div className="min-h-screen pt-40 pb-16 main-container">
      <PostContainer post={post}>
        {/* Voltar */}
        <Link
          href="/blog"
          className="group inline-flex items-center gap-2 font-inter text-[10px] tracking-[0.3em] uppercase text-hint hover:text-accent transition-colors mb-16"
        >
          <span className="group-hover:-translate-x-1 transition-transform duration-300">←</span> Arquivo
        </Link>

        {/* Título e Meta */}
        <header className="flex flex-col gap-8 max-w-4xl border-l border-accent/20 pl-6 md:pl-8 mb-16">
          <div className="flex items-center gap-6">
            <span className="font-inter text-[10px] tracking-[0.4em] uppercase text-accent font-semibold whitespace-nowrap">
              {formatDate(post.date)}
            </span>
            <div className="h-[1px] flex-1 bg-white/10" />
            <span className="font-inter text-[10px] tracking-[0.2em] text-hint whitespace-nowrap">
              {post.readingTime}
            </span>
          </div>

          <h1 className="text-[clamp(32px,6vw,64px)] leading-[1.2] font-playfair font-medium tracking-tighter">
            {post.title}
          </h1>

          <p className="text-lg md:text-xl font-playfair italic text-muted leading-relaxed">
            {post.excerpt}
          </p>
        </header>

        {/* Conteúdo MDX */}
        <div className="prose max-w-none border-t border-white/5 pt-16">
          <MDXRemote source={post.content} />
        </div>
      </PostContainer>
    </div>
  );
}
