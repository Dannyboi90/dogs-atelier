# Dog's Couture Atelier

A playful digital dressing table for Dog, a very fluffy cat with blue eyes and a certain attitude. Mix eyeshadow, a finishing touch, a silk drape and jewels (336 combinations), or start from one of six complete looks. Then, if the occasion calls for it, start the Disco Diva.

**[Play Dog's Couture Atelier](https://studio.catnamed.dog)**

Part of [catnamed.dog](https://catnamed.dog), alongside [Meet Dog](https://catnamed.dog/dog/) and [Dog's Room](https://room.catnamed.dog).

## Play

- **Choose each detail** at the dressing table: eyeshadow, finishing touch, drape and jewels.
- **Start from a look:** Sapphire evening, Lilac daydream, Absolutely no occasion, Disco Supernova, Golden hour diva or Ice queen.
- **Surprise me** picks a random combination; **Replay the look** plays her entrance again.
- **Disco Diva** is an optional music player with its own play, stop, volume, transcript and visual-effects controls. Nothing plays until you press play.

Every control is a real button or form control, so the keyboard works too. The portrait canvas also has a localized changing description, and cutout erasing/restoring has a keyboard cursor with undo and explicit focus return.

## It's all imaginary

The portrait and every styling layer are AI-created artwork. The makeup, drapes, jewels and perfume flourishes are digital fiction: no cosmetics, perfume or costumes are ever applied to Dog. There are no accounts, server uploads, analytics, backend or live AI generation, and nothing you choose is sent anywhere. Files are decoded and composed only in the browser. A locale change preserves exact pixels, all five cutout undo states, the wardrobe, placement and names in a short-lived IndexedDB snapshot. The tab-scoped `sessionStorage` entry contains only a random key; the record is deleted before restoration and on failure. The companion stores only three Boolean preferences in origin-local storage: ordinary pause, mute and hide.

## Run it locally

No install or build step is needed to serve the production files. Serve the folder over HTTP (opening `index.html` directly will not load the styling collection):

```sh
python3 -m http.server 4173
```

Then open `http://localhost:4173`.

For the dependency-free unit and source-contract checks, with Node.js 20 or newer:

```sh
npm test
```

The browser regression suite uses Playwright and axe:

```sh
npm install
npx playwright install chromium firefox webkit
npm run test:browser
```

It exercises all 30 published routes and representative left-to-right (LTR) and right-to-left (RTL) interaction flows. It also covers image rejection, upload-to-download behavior, all ten language transitions, in-progress five-point fitting and LTR counter continuity, keyboard cutout editing, camera denial, localized 404 responses, contrast/axe checks, forced colors, and portrait/landscape widths from 320 to 1920 CSS pixels. Release verification runs Chromium, Firefox, and WebKit; setting `CI=1` makes a missing secondary engine fail instead of reporting a skip.

## How it was built

Dog's Couture Atelier was built by Daniel with the help of AI tools. Daniel set the direction, supplied the reference material and the song, made the creative decisions and published the site; the AI tools helped with code, artwork and testing.

This table identifies the tools and services that created, tested and hosted each part of the project.

| Tool | Role in the project |
| --- | --- |
| [GitHub Copilot](https://github.com/features/copilot) Pro | Built the first version of the Atelier and the Disco Diva player |
| [ChatGPT](https://chatgpt.com) by [OpenAI](https://openai.com) and [Magnific](https://www.magnific.com) | Created Dog's portrait, the styling layers and the mirror-ball artwork |
| [Suno](https://suno.com) | Generated the song *Her Name Is Dog (The Main Event)* |
| [Claude](https://claude.ai) by [Anthropic](https://www.anthropic.com) | Moved the Atelier onto the shared catnamed.dog navigation, prepared it for GitHub Pages and wrote this README |
| [GitHub Pages](https://pages.github.com) | Hosts the live site |

## Code structure

Plain HTML, CSS and JavaScript. No framework, no build step, no runtime dependencies.

This table maps the repository files and directories to their responsibilities.

| File | What it does |
| --- | --- |
| `index.html` | The page, the dressing table controls and the Disco Diva player |
| `atelier.css` | Layout and styling for the Atelier |
| `atelier.js` | Loads the manifest, layers the artwork and runs the looks |
| `atelier-manifest.json` | Every artwork layer, its alignment, eye protection, color treatment, category and preset |
| `disco.css`, `disco.js` | The Disco Diva player and its effects |
| `tests/atelier.test.js` | Automated checks, run with `npm test` |
| `tests/photo-safety.test.js` | Image header, size, dimension and locale privacy contracts |
| `tests/ecosystem.test.js` | Route, metadata, localization, 404 and shared-source contracts |
| `tests/browser.mjs` | Full Chromium/Firefox/WebKit route, accessibility and interaction gates |
| `tests/companion.test.js` | Companion privacy, animation scheduling and accessibility source contracts |
| `majlis/accessibility.js`, `majlis/accessibility.css` | Shared canvas description, keyboard cutout, focus/error handling and locale-state restoration |
| `majlis/fit.js` and locale copies | Wardrobe pieces, fitting, and the loading order described below |
| `majlis/unified.js` and locale copies | Wardrobe/booth behavior and serializable creation snapshots |
| `majlis/dog-portrait.webp`, `majlis/atelier-catalog/*.webp` | The pictures the page loads. `majlis/dog.webp` and the four `.png` sheets are the full-quality masters; keep them. |
| `locale/readings-v1.js` | Wording for the ten newer languages. Keep it identical to the copy in Dog's Room. |
| `paw/play.js`, `paw/play.css` | Shared localized companion, reduced-motion controls and collision-safe dock |
| `images/atelier/` | Dog's portrait and the 16 styling layers (WebP, 1024 by 1536) |
| `assets/disco/` | The song, its lyrics and the mirror ball |
| `site-chrome/` | The header, footer, font and colors shared by every catnamed.dog site. Keep it identical to the copy in the catnamed.dog repository. |
| `LICENSE` | MIT License for the code |
| `ASSETS-LICENSE.md` | Rights notice for the artwork, music and lyrics |
| `CNAME` | Tells GitHub Pages to serve the site at studio.catnamed.dog (do not delete) |
| `.nojekyll` | Tells GitHub Pages to publish the files exactly as they are |

The published route matrix is `/`, `/dress-your-pet/` and `/lyrics/` in English, Arabic, Czech, Spanish, French, Hindi, Italian, Brazilian Portuguese, Russian and Urdu. Keep those URLs stable. English metadata uses `en-US`; Arabic and Urdu retain RTL direction.

### Scrolling with the companions

When Daniel and Dog arrive, the page becomes its own scroll area above their strip. The shared rule in `field/site.css` anchors everything on the page to that area. Without it, a visually hidden status line can stick out below, the window behind the page stays scrolled, and half the screen goes blank. `field/site.css` is the same file on all three sites, so change it on all three.

### Dark mode

The pages paint buttons, menus, and fields white, and dark mode turns the text light. `majlis/accessibility.css` gives those controls a dark surface in dark mode. If you add a control with its own background, check it in both modes. The browser checks scan every page in both.

### Loading order

The wardrobe is several megabytes, so the page loads it in stages:

1. Dog's portrait and the sample guest load first and are drawn as soon as each arrives.
2. In the ten languages that arrive as a word table, the words come next, for six seconds at most. The wardrobe waits its turn.
3. Until everything else is in, the status line under the portrait says the wardrobe is being unpacked, in the page's own language. The download button stays off.
4. Previews, the status line, and the drag tip hold their place from the start, so no control moves when the wardrobe arrives.
5. When the wardrobe is ready, every untouched piece takes its fitted position. A piece the visitor already moved, or one restored after a language change, keeps its place.
6. A photo chosen while the page is still starting is handed over once the page is ready.

When you change `majlis/fit.js`, make the same change in its eight locale copies. When you add a status message, add its wording for all twenty editions; `npm test` names any that are missing.

If you replace a master picture, make the matching WebP again (quality 92 for the portrait, 95 with lossless transparency for the sheets) and compare the finished portraits, not only the files.

### Privacy and state boundaries

- Uploaded JPEG, PNG and WebP files are checked by bounded headers before browser decoding.
- The active photo, cutout, wardrobe, placement, mode, names, portrait state and all five undo states cross a locale navigation through a random-keyed IndexedDB record, then the record is deleted before restoration.
- The snapshot uses exact `ImageData`, not a lossy encoding. No original file, name or image is sent to a server.
- If IndexedDB cannot preserve a snapshot, navigation is cancelled and the user is told to download before continuing; the page never silently discards the portrait.
- Do not add analytics, remote upload, external composition, or persistent photo storage without a separate privacy and security review.

### Accessibility maintenance

- Keep the canvas `role="img"`, concise `stageTitle` label and changing `art-summary` description outside cutout mode.
- During cutout mode, remove image semantics, focus the canvas normally, show both the keyboard focus ring and brush cursor, and preserve arrow, Shift+arrow, Enter/Space, Ctrl/Cmd+Z and Escape behavior.
- Associate upload errors with their file inputs, set `aria-invalid` only on validation failure, and move focus to the concise status message.
- Keep the paw companion's gear out of expanded focus outlines, its disclosure in forward tab order, and its live announcements separate from the visual speech bubble.
- Verify normal, RTL, reduced-motion, forced-colors and 320px layouts before changing shared markup, CSS or locale strings.

### Artwork layers

The seventeen aligned WebP layers are losslessly encoded at their original 1024 by 1536 size. Dedicated colorway layers keep the original fabric and makeup texture without recoloring the portrait.

### Disco Diva

The player uses the supplied *Her Name Is Dog (The Main Event)* MP3 unchanged. The full 6.4 MB track is downloaded only when you press play or seek, then held in the browser so seeking stays reliable on any host. The mirror ball is a 768-pixel compressed copy of the original artwork and uses screen blending. The lyrics and spoken passages are in `assets/disco/lyrics.txt`.

## Hosting and deployment

- The repository and the website are both public.
- GitHub Pages serves [Dog's Couture Atelier](https://studio.catnamed.dog) from the root of the `main` branch, with HTTPS enforced.
- DNS lives at Cloudflare: a `studio` CNAME record points to `dannyboi90.github.io`, set to DNS only (grey cloud).
- Every push to `main` goes live within a minute or two. There is no separate deploy step, so test locally first.
- Everything in the repository, including its full history, is public. Never commit anything private.

## Making changes

1. Pull first so your copy matches GitHub.
2. For anything bigger than a typo, create a branch, make the change, run `npm test` and `npm run test:browser`, then check it in Chromium, Firefox and WebKit.
3. Commit with a message that says what changed, push, and open a pull request.
4. Merge into `main` when it's ready. The site updates automatically.

Production smoke checks before merge should cover every published URL plus one full desktop and mobile flow for wardrobe selection, valid and invalid upload, cutout editing, name/signature/paw composition, JPEG download, music, companion controls and language-state restoration. Confirm the response URL, localized page title and direction, local-only network boundary, localized 404, and `robots.txt`. Do not infer a successful production deployment from a local build.

## License

- **Code:** released under the [MIT License](LICENSE).
- **Artwork, music and lyrics:** © 2026 Daniel Nader, all rights reserved. See [ASSETS-LICENSE.md](ASSETS-LICENSE.md). Daniel confirmed his plans with ChatGPT, Magnific and Suno give him full commercial rights to publish their outputs.
- **Inter font:** SIL Open Font License 1.1, see `site-chrome/OFL.txt`.

## Accessibility

- Every control has a name and works with the keyboard.
- With reduced motion turned on, the entrance animations and effects are turned off.
- Music never plays until you start it, and a transcript is available.
- The site follows your device's light or dark appearance.
- The full browser gate enforces WCAG 2.2 AA automated checks on all 30 routes, keyboard/focus visibility, 320px reflow, forced colors and localized error/camera/cutout behavior.
