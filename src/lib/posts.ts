import fs from "fs";
import path from "path";
import matter from "gray-matter";
import readingTime from "reading-time";
import { cache } from "react";
import type { Post, PostMeta } from "./types";

const POSTS_DIR = path.join(process.cwd(), "content/posts");

export const getAllPosts = cache((): PostMeta[] => {
  const files = fs.readdirSync(POSTS_DIR);

  return files
    .filter((f) => f.endsWith(".mdx"))
    .map((filename) => {
      const slug = filename.replace(".mdx", "");
      const fullPath = path.join(POSTS_DIR, filename);
      const raw = fs.readFileSync(fullPath, "utf-8");
      const { data, content } = matter(raw);
      const { text: readTime } = readingTime(content);

      return {
        slug,
        title: data.title,
        date: data.date,
        excerpt: data.excerpt ?? "",
        readingTime: readTime,
        coverImage: data.coverImage ?? null,
        categories: data.categories ?? ["Sem categoria"],
      };
    })
    .sort((a, b) => (a.date < b.date ? 1 : -1));
});

export const getPostBySlug = cache((slug: string): Post => {
  const fullPath = path.join(POSTS_DIR, `${slug}.mdx`);
  const raw = fs.readFileSync(fullPath, "utf-8");
  const { data, content } = matter(raw);
  const { text: readTime } = readingTime(content);

  return {
    slug,
    title: data.title,
    date: data.date,
    excerpt: data.excerpt ?? "",
    readingTime: readTime,
    coverImage: data.coverImage ?? null,
    categories: data.categories ?? ["Sem categoria"],
    content,
  };
});
