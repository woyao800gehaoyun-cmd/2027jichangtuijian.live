import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';

const articleSchema = z.object({
  pageId: z.string(),
  title: z.string(),
  seoTitle: z.string().optional(),
  description: z.string(),
  h1: z.string(),
  primaryKeyword: z.string(),
  secondaryKeywords: z.array(z.string()).default([]),
  searchIntent: z.enum(['informational', 'commercial', 'comparison', 'transactional', 'troubleshooting']),
  tier: z.enum(['S', 'A', 'B', 'C', 'D']).default('B'),
  topic: z.string(),
  parentPage: z.string().default('/'),
  relatedSlugs: z.array(z.string()).default([]),
  publishedAt: z.string(),
  updatedAt: z.string(),
  verifiedAt: z.string(),
  contentStatus: z.enum(['DRAFT', 'REVIEW', 'VERIFIED', 'PUBLISHED', 'NEEDS_UPDATE']).default('PUBLISHED'),
  verificationStatus: z.enum(['VERIFIED', 'PARTIAL', 'PENDING_VERIFICATION']).default('VERIFIED'),
  author: z.string().default('2026–2027 机场推荐编辑部'),
  sources: z.array(z.string()).default(['公开技术文档与网络协议规范', '本站评测方法论']),
  faqs: z
    .array(
      z.object({
        question: z.string(),
        answer: z.string(),
      })
    )
    .default([]),
});

export const collections = {
  articles: defineCollection({
    loader: glob({ pattern: '**/*.{md,mdx}', base: './src/content/articles' }),
    schema: articleSchema,
  }),
};
