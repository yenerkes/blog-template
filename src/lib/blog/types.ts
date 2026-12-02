export type PostAuthor = {
  name: string;
  avatar?: string;
};

export type PostFrontmatter = {
  title: string;
  description: string;
  slug?: string;
  date: string;
  readingTime?: number;
  tags?: string[];
  category?: string;
  featured?: boolean;
  cover?: string;
  author?: PostAuthor;
  relatedSlugs?: string[];
};

export type PostMeta = PostFrontmatter & {
  slug: string;
  readingTime: number;
};

export type Post = PostMeta & {
  content: string;
};

export type TocItem = {
  id: string;
  title: string;
  level: 2 | 3;
};