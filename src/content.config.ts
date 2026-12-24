import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

// 文章分類。要新增分類，在這裡加上名稱即可。
export const categories = ['研究', '資料與工具', '教學'] as const;

const articles = defineCollection({
  // 檔名以底線開頭的（例如 _template.md）不會變成文章
  loader: glob({ pattern: '**/[^_]*.md', base: './src/content/articles' }),
  schema: ({ image }) =>
    z.object({
      title: z.string(),
      summary: z.string(),
      date: z.coerce.date(),
      category: z.enum(categories),
      tags: z.array(z.string()).default([]),
      cover: image().optional(),
      // true：只有本機預覽看得到，正式建置時不會產生頁面
      draft: z.boolean().default(false),
    }),
});

const projects = defineCollection({
  loader: glob({ pattern: '**/[^_]*.md', base: './src/content/projects' }),
  schema: z.object({
    title: z.string(),
    summary: z.string(),
    role: z.string(),
    order: z.number(),
    tags: z.array(z.string()).default([]),
    art: z.enum(['music', 'chart', 'routes', 'words']),
    link: z.string().optional(),
    linkText: z.string().default('開啟工具'),
    repo: z.string().url().optional(),
  }),
});

export const collections = { articles, projects };
