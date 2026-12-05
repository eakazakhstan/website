import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

/**
 * Events: add one Markdown file per event in src/content/events/.
 * Files with `draft: true` are not published.
 */
const events = defineCollection({
	loader: glob({ pattern: '**/*.md', base: './src/content/events' }),
	schema: z.object({
		title: z.string(),
		date: z.coerce.date(),
		endDate: z.coerce.date().optional(),
		city: z.string(),
		venue: z.string().optional(),
		format: z.enum(['In person', 'Online', 'Hybrid']).default('In person'),
		summary: z.string(),
		registrationUrl: z.url().optional(),
		draft: z.boolean().default(false),
	}),
});

export const collections = { events };
