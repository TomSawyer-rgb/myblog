import { getCollection, type CollectionEntry } from 'astro:content';
import { DEFAULT_COVERS } from '../data/site';

export type BlogPost = CollectionEntry<'blog'>;

export async function getPublishedPosts(): Promise<BlogPost[]> {
  const posts = await getCollection('blog', ({ data }) => !data.draft);
  return posts.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

export function formatDate(date: Date): string {
  return date.toISOString().slice(0, 10).replace(/-/g, '.');
}

export function formatIsoDate(date: Date): string {
  return date.toISOString().slice(0, 10);
}

/** 估算中英文混合字数与阅读时间（分钟） */
export function estimateReading(rawBody: string | undefined): { words: number; minutes: number } {
  const text = (rawBody ?? '')
    .replace(/```[\s\S]*?```/g, ' ')
    .replace(/<[^>]+>/g, ' ')
    .replace(/[#>*_`~\-\[\]()!]/g, ' ');
  const cn = (text.match(/[\u4e00-\u9fa5]/g) ?? []).length;
  const en = (text.replace(/[\u4e00-\u9fa5]/g, ' ').match(/[A-Za-z0-9_]+/g) ?? []).length;
  const words = cn + en;
  const minutes = Math.max(1, Math.round((cn / 320) + (en / 200)));
  return { words, minutes };
}

/** 根据文章 id 稳定哈希或索引分配默认日漫封面图 */
export function resolvePostCover(post: BlogPost, index?: number): string {
  if (post.data.cover) return post.data.cover;
  if (typeof index === 'number') {
    return DEFAULT_COVERS[index % DEFAULT_COVERS.length] ?? DEFAULT_COVERS[0];
  }
  let hash = 0;
  for (let i = 0; i < post.id.length; i += 1) {
    hash = (hash * 31 + post.id.charCodeAt(i)) >>> 0;
  }
  return DEFAULT_COVERS[hash % DEFAULT_COVERS.length] ?? DEFAULT_COVERS[0];
}
