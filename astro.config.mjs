// @ts-check
import { defineConfig } from 'astro/config';

// https://astro.build/config
export default defineConfig({
	site: 'https://eakazakhstan.org', // TODO: confirm production domain (also in src/data/site.ts)
	trailingSlash: 'always',
});
