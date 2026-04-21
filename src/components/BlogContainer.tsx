"use client";

import { useState, useMemo, useEffect } from "react";
import Fuse from "fuse.js";
import type { PostMeta } from "@/lib/types";
import PostCard from "./PostCard";

interface BlogContainerProps {
  initialPosts: PostMeta[];
}

export default function BlogContainer({ initialPosts }: BlogContainerProps) {
  const [query, setQuery] = useState("");
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);

  const categories = useMemo(() => {
    const allCats = initialPosts.flatMap((post) => post.categories);
    return Array.from(new Set(allCats)).sort();
  }, [initialPosts]);

  const fuse = useMemo(() => {
    return new Fuse(initialPosts, {
      keys: ["title", "excerpt", "categories"],
      threshold: 0.4,
      ignoreLocation: true,
      getFn: (obj, path) => {
        const value = (obj as Record<string, unknown>)[path as string];
        if (typeof value === 'string') {
          return value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
        }
        return value as string | string[];
      }
    });
  }, [initialPosts]);

  const filteredPosts = useMemo(() => {
    let results = initialPosts;

    if (selectedCategory) {
      results = results.filter((post) => 
        post.categories.includes(selectedCategory)
      );
    }

    if (query) {
      // Normalize query to ignore accents
      const normalizedQuery = query.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
      
      // Buscar em todos os posts via Fuse, depois interseccionar com filtro de categoria
      const searchResults = fuse.search(normalizedQuery).map((r) => r.item);
      
      if (selectedCategory) {
        const filteredSlugs = new Set(results.map(r => r.slug));
        results = searchResults.filter(r => filteredSlugs.has(r.slug));
      } else {
        results = searchResults;
      }
    }

    return results;
  }, [initialPosts, query, selectedCategory, fuse]);

  return (
    <div className="flex flex-col gap-12">
      {/* Search and Filters */}
      <div className="flex flex-col md:flex-row gap-8 justify-between items-start md:items-end border-t border-white/5 pt-12">
        <div className="flex flex-wrap gap-3 max-w-2xl">
          <button
            onClick={() => setSelectedCategory(null)}
            className={`px-6 py-2 rounded-full text-[10px] uppercase tracking-widest font-bold transition-all duration-300 ${
              selectedCategory === null
                ? "bg-accent text-white shadow-lg shadow-accent/20"
                : "bg-white/5 text-hint hover:bg-white/10"
            }`}
          >
            Todos
          </button>
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setSelectedCategory(cat)}
              className={`px-6 py-2 rounded-full text-[10px] uppercase tracking-widest font-bold transition-all duration-300 ${
                selectedCategory === cat
                  ? "bg-accent text-white shadow-lg shadow-accent/20"
                  : "bg-white/5 text-hint hover:bg-white/10"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        <div className="relative w-full md:w-80">
          <input
            type="text"
            placeholder="Buscar ensaios..."
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            className="w-full bg-white/5 border-b border-white/10 py-3 px-4 text-sm font-inter focus:border-accent outline-none transition-all placeholder:text-hint/40"
          />
          <div className="absolute right-4 top-1/2 -translate-y-1/2 text-hint/30 font-inter text-[10px] uppercase tracking-widest">
            {filteredPosts.length} posts
          </div>
        </div>
      </div>

      {/* Grid */}
      {filteredPosts.length === 0 ? (
        <div className="py-32 flex flex-col items-center gap-6">
          <p className="font-playfair italic text-xl text-muted text-center">
            Nenhum ensaio encontrado para essa busca. <br />
            <span className="text-sm font-inter not-italic opacity-50">Tente buscar por termos diferentes ou outras categorias.</span>
          </p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 animate-fade-in">
          {filteredPosts.map((post) => (
            <PostCard key={post.slug} post={post} />
          ))}
        </div>
      )}
    </div>
  );
}
