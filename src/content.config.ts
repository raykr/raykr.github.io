import { defineCollection } from "astro:content";
import { glob } from "astro/loaders";
import { z } from "astro/zod";

const bio = defineCollection({
  loader: glob({ pattern: "bio.md", base: "./src/content" }),
  schema: z.object({
    name: z.string(),
    chineseName: z.string(),
    institution: z.string(),
    location: z.string(),
  }),
});

const publications = defineCollection({
  loader: glob({ pattern: "**/*.md", base: "./src/content/publications" }),
  schema: z.object({
    title: z.string(),
    authors: z.string(),
    isCorrespondingAuthor: z.boolean().optional(),
    venue: z.string(),
    type: z.enum(["Journal", "Conference", "Preprint", "Report"]),
    preprintUrl: z.string().url().optional(),
    pdfUrl: z.string().url().optional(),
    pdfVersion: z.enum(["Preprint", "Library copy", "Author manuscript", "Published version"]).optional(),
    codeUrl: z.string().url().optional(),
    codeLabel: z.string().optional(),
    doi: z.string().optional(),
    year: z.number().int(),
    citationYear: z.number().int().optional(),
    news: z.string().optional(),
    booktitle: z.string().optional(),
    volume: z.string().optional(),
    number: z.string().optional(),
    pages: z.string().optional(),
    articleNumber: z.string().optional(),
    date: z.string(),
    externalUrl: z.string().url(),
    description: z.string().optional(),
    tags: z.array(z.string()).default([]),
  }),
});

export const collections = { bio, publications };
