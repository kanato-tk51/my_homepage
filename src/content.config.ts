import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const articles = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/articles" }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    publishedAt: z.coerce.date(),
    updatedAt: z.coerce.date().optional(),
    tags: z.array(z.string()).default([]),
    externalUrl: z.url().optional(),
    draft: z.boolean().default(false),
  }),
});

const works = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/works" }),
  schema: z.object({
    title: z.string(),
    description: z.string(),
    role: z.string().optional(),
    period: z.string().optional(),
    technologies: z.array(z.string()).default([]),
    repositoryUrl: z.url().optional(),
    demoUrl: z.url().optional(),
    featured: z.boolean().default(false),
  }),
});

const activities = defineCollection({
  loader: glob({ pattern: "**/*.{md,mdx}", base: "./src/content/activities" }),
  schema: z.object({
    title: z.string(),
    date: z.coerce.date(),
    category: z.enum(["event", "talk", "article", "project", "learning", "other"]),
    url: z.url().optional(),
    description: z.string().optional(),
    tags: z.array(z.string()).default([]),
  }),
});

export const collections = {
  articles,
  works,
  activities,
};
