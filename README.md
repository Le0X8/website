# les.in.ski

My personal website: a business card that turns into a resume when you scroll down.

Built with [SvelteKit](https://svelte.dev/docs/kit), [Tailwind CSS](https://tailwindcss.com) and
[mdsvex](https://mdsvex.pngwn.io), hosted on [Cloudflare Workers](https://workers.cloudflare.com).

## Development

You need Node.js and [pnpm](https://pnpm.io).

```sh
pnpm install
pnpm dev
```

| Command         | What it does                                                               |
| --------------- | -------------------------------------------------------------------------- |
| `pnpm build`    | Creates the production build                                               |
| `pnpm lint`     | Checks formatting and code style                                           |
| `pnpm check`    | Checks types                                                               |
| `pnpm test`     | Tests the production build in a browser, so run `pnpm build` first         |
| `pnpm generate` | Redraws the favicon, touch icon and link preview from `src/lib/profile.ts` |

The tests need a browser once: `pnpm exec playwright install chromium`.

## Where to find things

- `src/lib/profile.ts`: name, job, studies and accounts, used by the card, the resume and the metadata
- `src/lib/resume.ts`: everything else in the resume. The `id`s are part of public links, so keep them.
- `src/lib/components/ProfilePanel.svelte`: the card, the sidebar and the morph between them
- `src/lib/morph.svelte.ts`: decides when to morph, and stops fast scrolling at the top of the resume
- `src/routes/legal`: imprint and privacy policy. Update the date in the policy when changing it.
- `vite.config.ts`, `src/hooks.server.ts`, `_headers`: security headers. New external resources,
  such as embeds, have to be allowed in the Content Security Policy.
