export type PostMeta = {
  slug: string;
  title: string;
  date: string;
  excerpt: string;
  readingTime: string;
  coverImage: string | null;
  categories: string[];
};

export type Post = PostMeta & {
  content: string;
};
