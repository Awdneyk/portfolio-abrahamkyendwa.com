# Decisions

Judgment calls made while building the redesign from `design_handoff_portfolio_redesign/README.md`. One line each.

## Setup & stack
- Emil Kowalski's `animate` and `emil-design-eng` skills were already available in the Claude Code environment, so I didn't run `npx skills add`.
- Kept the existing `src/` layout (`src/app`, `src/components`, `src/lib`) and the `@/*` alias instead of moving to a root `app/`.
- Next pinned to `^15.5.29`, the newest 15.x with the current security patches. React is `^19.2.1`.
- Replaced `framer-motion` with `motion` (`^14.14.0`, imported from `motion/react`). From v14.2, `x`/`y` are hardware-accelerated.
- Removed unused dev dependencies (prettier, eslint-plugin-*, @typescript-eslint/*) and the legacy `.eslintrc.json`. Linting now runs `eslint .` with the flat config through `eslint-config-next`.
- Deleted the Next starter SVGs in `public/`, `directory.txt`, the old fonts/icons/types/utils folders, the contact page and form, and the old `/projects` index with its stock images. There was no contact API route to delete.
- `package-lock.json` is stale until `npm install` runs, since Node wasn't installed when the code was written.
- Added `sitemap.ts` and `robots.ts` for SEO. `metadataBase` is `https://abrahamkyendwa.com`.
- Fonts are self-hosted with `next/font/local` (latin subset woff2 files in `src/fonts/`, all OFL), not `next/font/google`. A Vercel build failed when Google Fonts served Archivo URLs without a file extension, which crashes Next's font loader. Self-hosting removes the network dependency from the build. Archivo is one variable file covering 400–700.
- Recolored `favicon.svg` to the new tokens. It still uses system-ui text because Danfo can't be embedded in a favicon without outlining it.

## Tokens & accessibility
- **faint** is `#7D7B71`, not `#6B6A61`: the spec value is only 3.55:1 on `#0E0E0C` and fails WCAG AA, while `#7D7B71` is 4.55:1 with the same hue.
- Tag-chip borders use **line-strong** (0.25), per the README; the design file used 0.2.
- Hover styles live in plain CSS under `@media (hover: hover) and (pointer: fine)` rather than Tailwind's `hover:`, which only checks `(hover: hover)`.
- Touch hit targets: a `.tap` class gives links a 44px minimum height on `(pointer: coarse)`. Buttons get 44px on coarse pointers too.
- The Logo SVG is `aria-hidden`, and its link carries the label "Abraham Kyendwa — home".
- The footer nav is labelled "Footer" so it doesn't duplicate the "Main" nav landmark.

## Motion
- The hero load (and the project/info title entrances) is a CSS keyframe, not Motion. It runs on the compositor before hydration, so the LCP text isn't held back by JS; reduced motion turns it off via a media query.
- Project and Info headers get the same CSS entrance (60ms stagger) that the design files show with `fadeUp`. Sections below them use `<Reveal>`.
- Selected Work: with a stagger set, the container only fades and the rows rise 16px, 50ms apart, so the rows don't rise twice.
- With reduced motion, `<Reveal>` renders through the same Motion element and jumps to its final state with a 0ms transition. This avoids a server/client hydration mismatch.
- The hero-name hover animates `letter-spacing`, a layout property, because §6.4 asks for it explicitly. Reduced motion keeps only the color change.
- Mobile menu items stagger 30ms and rise 4px. With reduced motion the menu appears and disappears instantly.
- The work-row "→" sits in its own grid column, so it stays right-aligned when the title line wraps.

## Layout & content
- The nav marks Work active on `/projects/*` and Info active on `/info`. On Home neither is active, matching the design files.
- External ↗ arrows appear where the design files show them (Info contact, "View on GitHub", "View the code on GitHub"). The nav and footer LinkedIn/GitHub links stay arrowless, as in the design.
- The "View the code on GitHub ↗" link under Results shows for Keti only (README §8). It's controlled by `resultsCodeLink` in the data.
- Demo buttons are hidden for every project because each Demo URL is empty. Setting `demo` in `src/lib/projects.ts` shows the button again.
- Placeholders for the RESULTS / DIFFERENTLY copy use the dashed mono box (README) and keep the design files' wording.
- On mobile, section headings sit 16px above their body instead of 40px, since 40px looks broken once the columns stack.
- On mobile the Info photo comes first and is capped at 220px wide; on desktop it's 300px.
- The Info photo placeholder is a dashed circle with no feather mask, since the mask would fade the dashed edge away. The feather applies once `photo` in `src/lib/site.ts` is set.
- The robot diagrams keep the light `#F5F3EC` backing from the design, since they're drawn for a light background.
- The 404 page reuses the Info slim footer and has two minimal lines of copy: "404" / "Nothing here." / "← Back home".
- The home page `<title>` is "Abraham Kyendwa — Work", following the `Abraham Kyendwa — {page}` pattern.

## emil-design-eng self-review (applied)
| Before | After | Why |
| --- | --- | --- |
| `.enter` used `animation-fill-mode: both` | `backwards` | `both` left `filter: blur(0)` on the hero text after the animation, which keeps a compositing layer and can soften text |
| Mobile "Menu" toggle had no press state | `.press` → `scale(0.97)` on `:active` (150ms ease-out) | Pressables should acknowledge the press |
| Hero name showed the I-beam cursor on hover | `cursor: default` (as in Home.dc.html) | The hover is a signature moment, not a text-selection hint |
| Tapping the page under the open mobile menu did nothing | A transparent layer under the panel closes the menu | Matches how people expect a menu to dismiss |
| `.tap` (inline-flex on touch) swallowed the space before arrows ("←ALL WORK") | `column-gap: 0.3em` | Flex drops literal whitespace between text and the arrow span |

## Verification notes
- `next build`, `eslint .` and `tsc --noEmit` pass clean, with no `any`.
- Responsive check: no horizontal scroll on any page at 375 / 768 / 1280 / 1920.
- Contrast scan: every text color on `bg` is ≥ 4.5:1.
- Lighthouse was **not** run, because there is no Chrome binary on the build machine. Run it from Chrome DevTools or PageSpeed Insights after deploying.
- Reduced motion was verified by reading the code (CSS media query + `useReducedMotion`), not by emulation; the preview pane can't emulate `prefers-reduced-motion`.
- `npm audit` flags Next 15's bundled `postcss` (build-time only). The only fix is Next 16, which the README rules out, so I left it.
- `/_vercel/insights` and `/_vercel/speed-insights` return 404 locally. That's expected: those scripts are only served on Vercel deployments.
