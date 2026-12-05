## Development

Use bun (not npm). The dev server runs through portless at https://eakazakhstan.localhost:

```
bun run dev       # portless eakazakhstan astro dev
bun run check     # astro check (needs TypeScript 6)
bun run build
```

Manage the background server with `bunx astro dev stop`, `bunx astro dev status`, and `bunx astro dev logs`.

## Brand

Follow https://guidelines.effectivealtruism.org/ (summary in README.md). Use the tokens in
`src/styles/global.css` and the logo files in `public/brand/`. Never recolour or rebuild the logo.

## Documentation

Full documentation: https://docs.astro.build

Consult these guides before working on related tasks:

- [Adding pages, dynamic routes, or middleware](https://docs.astro.build/en/guides/routing/)
- [Working with Astro components](https://docs.astro.build/en/basics/astro-components/)
- [Adding or managing content](https://docs.astro.build/en/guides/content-collections/)
- [Adding styles](https://docs.astro.build/en/guides/styling/)
- [Supporting multiple languages](https://docs.astro.build/en/guides/internationalization/)
