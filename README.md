# Bianca Zullo · Portfolio

A SvelteKit 3 and Svelte 5 portfolio with English by default and a permanent dark theme, section-specific scroll-responsive particle artwork, glitch/decode typography, and content from Bianca's CV.

## License

The code, styles, and procedural animations use the [MIT License](LICENSE),
copyright 2026 Bianca Zullo. You may reuse and modify the software, including
commercially, while retaining its copyright and license notices.

Bianca's résumé and original personal portfolio copy are excluded from that
permission. Replace the personal content and branding when adapting this site.
See [LICENSING.md](LICENSING.md) for the scope and third-party notices.

## Run locally

Requires Node.js 22.17 or newer.

```sh
npm install
npm run dev
```

## Verify and build

```sh
npm run check
npm test
npm run build
npm run preview
```

The static adapter prerenders the site into `build/`. The Git repository is the
nested `portfolio/` directory if opening from its parent workspace.

## GitHub Pages deployment

The portfolio is published at <https://biancamzullo.github.io/portfolio/>.
The workflow in `.github/workflows/deploy-pages.yml` checks and builds every push
to `main`, then deploys the static artifact to GitHub Pages. It can also be run
manually from the repository's Actions tab. Pages uses the GitHub Actions source.

The workflow uses Node.js 24 and takes `BASE_PATH` from GitHub Pages configuration.
Local development uses the root path. To reproduce the Pages build locally:

```sh
BASE_PATH=/portfolio npm run build
BASE_PATH=/portfolio npm run preview
```

Open the preview at `http://127.0.0.1:4173/portfolio/`. The résumé uses SvelteKit's
asset helper and the drink-can icon is bundled by Vite, so both work under the
repository path. A `404.html` fallback and `.nojekyll` are included.

## Edit content

- `src/lib/content.ts`: profile links, project details, technical skills.
- `src/routes/+page.svelte`: biography, experience, education, and page layout.
- `src/lib/graphics/particle-scene.ts`: dependency-free Canvas renderer for torus knots, Möbius bands, folded waves, braided filaments, binary curtains, and branching fields.
- `src/lib/ParticleField.svelte` and `src/lib/ProjectArt.svelte`: independently animated project illustrations.
- `src/lib/ScrollFlow.svelte` and `src/lib/graphics/scroll-flow.ts`: gentle scroll-driven camera motion and temporary organic particle transitions between artworks. Text and controls are excluded from the transition layer.
- `src/lib/MathematicalField.svelte` and `src/lib/mathematics.ts`: a lightweight field of ten checked mathematical and quantum-computing identities, including their assumptions. The perspective grid stays in place while 24 equation planes drift sideways at different depths, accompanied by 90 small light particles. Foreground identities glide gently and change every 12 seconds with a brief horizontal-slice glitch that preserves the notation. Pause and reduced motion disable the glitch. Rendering is capped at 24 frames per second and stops offscreen.
- `src/lib/RotatingRole.svelte`: cycles four professional areas, including cybersecurity, every five seconds with glitch decoding, stopping when paused, offscreen, hidden, or reduced motion is enabled.
- `src/lib/SignalText.svelte`: short, accessible text-decoding entrances with hover/focus replay on links and buttons.
- `src/lib/LoadingIntro.svelte`: a short `/00`–`/100` entrance counter over a circular field of `/` symbols and flickering digits, revealed from top to bottom as loading progresses. There is no visible circle outline or outer linework. The loader shares the preloaded, self-hosted Fira Code variable font used throughout the site; its OFL license is included. Its clock starts on the first rendered frame and cannot skip to the end after a long task. Reduced motion uses a stepped counter with static glyphs. Particle and equation scenes initialize only after the intro completes and their artwork approaches the viewport. Startup is queued across separate browser yields. The intro has a bounded completion deadline, and releases scrolling and keyboard interaction after its fade. Without JavaScript, the original page remains readable through the noscript fallback.
- `src/app.css`: responsive layouts and dark design tokens.
- `src/atmosphere.css`: code typography, glow, section dividers, and particle composition.
- `static/Bianca-Zullo-CV.pdf`: the provided downloadable résumé.

A bracketed language button below the navigation switches the full interface between English and hand-written Spanish, including project dialogs, rotating roles, artwork labels, mathematical assumptions, accessibility labels, and page metadata. The selection persists locally and updates the document language. Project names remain unchanged in both languages, including in their dialogs. Proper names, technology names, links, and mathematical expressions stay intact; the supplied résumé PDF remains the original document. The about wave stretches through the full content column on desktop and becomes a section-height backdrop on phones.

On phones, body copy uses at least 16px and interface labels at least 14px; mathematical assumptions wrap rather than shrinking into a single line. Binary digits are 16–18px on narrow canvases. All text uses self-hosted Fira Code with its dotted-zero glyph, including the loader, binary curtain, and mathematical captions, with monospace fallbacks. The phone header keeps its menu button and places a direct `/contact` link immediately to its left. The site uses a permanent dark palette with pale text, icy particles, and a subtle grain. There is no theme toggle or saved-theme override. The hero uses a single animated knot. Each section keeps its own artwork inside a bounded canvas: folded waves in about, a full-height, domain-warped cellular neural web with translucent tapered membranes, secondary branches, finer offshoots, embedded grain, tangled microfibres, and diffused traveling light in experience, and a branching field in contact. The neural web renders once into an offscreen surface and composites three differently framed depth planes; two downsampled, transparent layers sit behind the sharp foreground web. All four edges feather into the page, and a small number of bright signals travel along the actual branch paths with fading wakes. The mathematical-topic legend and binary overlay caption are omitted; “Ideas into systems” is the projects-section caption. The binary curtain overscans an evenly spaced grid to fill the area between the stack divider lines and moves sideways as the visitor scrolls, with independently fading digits that flip between 0 and 1. Horizontal travel follows scrolling; digits animate while the page rests.

Scrolling subtly changes artwork depth, tilt, and framing. Loose particle wisps disperse and gather between nearby scenes during a scroll gesture, then fade away when scrolling stops. The effect follows native scrolling, including reverse scrolling, and never draws permanent connection lines. Text and controls remain clear. Reduced motion disables the transition particles and camera movement.

Animations respect reduced-motion preferences and can be paused. Offscreen project canvases and hidden browser tabs stop drawing. Reduced motion shows settled text and static geometry with immediate section placement. Every project has an animated card that opens a native modal dialog with its approach and outcome or current progress. Public projects include source-code links; VAMO links only to its website. Escape and the close button dismiss the dialog; native focus handling returns visitors to the trigger. Every public-project card also includes a direct source-code link. Contact links open email, WhatsApp, both GitHub profiles, and LinkedIn; there is no form backend.

Repository contents were reviewed on 2026-11-27 using GitHub's public API and raw source. Seven public projects are included across `biancamzullo` and `biancazullo`, alongside VAMO, a private project described by Bianca. README-only repositories (`adversarial-digital-twin`, `async-php-scheduler`, `high-frequency-flash-crash-predictor`) plus the card deck and Diamond ETL Copilot are excluded at Bianca's request. The empty portfolio remote is omitted until its implementation is published. Education has its own `/education` section before `/experience`: the existing degree and digital certificate details sit side by side, with Bianca’s expanded minors list below. VAMO’s project summary and sole developer experience come from Bianca’s supplied description; no employment dates were supplied or invented.

Project descriptions are grounded in repository READMEs and representative source files: `train_model.py` for Grid Smart, reservation services and dashboards for AlojaGo, `src/App.jsx` for the analysis visualizer, and the game engine for Buscaminas. Project illustrations are conceptual visuals rather than screenshots. The footer uses a simple, custom SVG drink-can silhouette with an oval lid and pull tab.

## Mathematical source audit

The formulas are fixed text, never generated or scrambled. Each animated formula carries its assumptions. Category-theory composition is read right to left; the functor is covariant.

| Identity                                            | Conditions                                    | Reference                                                                                                                                                       |
| --------------------------------------------------- | --------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| dim V = rank T + dim ker T                          | T linear; V finite dimensional                | [Dartmouth, rank-nullity](https://math.dartmouth.edu/~trs/PreTeXtProjects/UGLinearAlgebraCompanion-CLI/output/web/sec-rank-nullity.html)                        |
| Sum of vertex degrees = 2 times the number of edges | Finite undirected simple graph                | [OpenStax, Sum of Degrees Theorem](https://openstax.org/books/contemporary-mathematics/pages/12-2-graph-structures)                                             |
| C(n,k) = n! / (k!(n-k)!)                            | Integers 0 ≤ k ≤ n                            | [NIST DLMF, 1.2.1](https://dlmf.nist.gov/1.2#E1)                                                                                                                |
| a^(p-1) ≡ 1 mod p                                   | p prime; a integer; p does not divide a       | [Southampton, Theorem 6.4](https://www.southampton.ac.uk/~wright/1001/fermats-little-theorem.html)                                                              |
| G / ker φ is isomorphic to im φ                     | φ is a group homomorphism                     | [UCSD, Theorem 27](https://mathweb.ucsd.edu/~apollack/math100A_F24_week3.pdf)                                                                                   |
| Order of G = index of H times order of H            | G finite; H a subgroup                        | [UCSD, Theorem 6](https://mathweb.ucsd.edu/~apollack/math100A_F24_week3.pdf)                                                                                    |
| F(g ∘ f) = F(g) ∘ F(f)                              | F covariant; f and g composable in its domain | [Leinster, Basic Category Theory, definition 1.2.1](https://pages.jh.edu/rrynasi1/NewFoundations4Math/Literature/Textbooks/Leinster2014BasicCategoryTheory.pdf) |
| id_B ∘ f = f = f ∘ id_A                             | f: A → B is a morphism                        | [Leinster, definition 1.1.1](https://pages.jh.edu/rrynasi1/NewFoundations4Math/Literature/Textbooks/Leinster2014BasicCategoryTheory.pdf)                        |

Quantum additions use standard Dirac ket notation:

- `|ψ⟩ = α|0⟩ + β|1⟩`, with complex amplitudes satisfying `|α|² + |β|² = 1`, in the computational basis. Source: [IBM Quantum, bits, gates, and circuits](https://quantum.cloud.ibm.com/learning/en/courses/utility-scale-quantum-computing/bits-gates-and-circuits).
- `|Φ⁺⟩ = (|00⟩ + |11⟩) / √2`, the normalized two-qubit Bell state in the computational basis. Source: [IBM Quantum, multiple-system quantum information](https://quantum.cloud.ibm.com/learning/en/courses/basics-of-quantum-information/multiple-systems/quantum-information).

The original Fira Code variable font is retained alongside a dotted-zero variant. `scripts/prepare-dotted-font.py` (Python with fonttools) reproduces that variant by selecting Fira Code’s existing dotted-zero glyph as Unicode `0`; no glyph outlines or mathematical strings are changed. This keeps Canvas digits consistent with HTML and SVG text.

Phone startup does not allocate offscreen project or neural scenes. Hidden particle canvases do not draw on resize, and neural depth buffers exist only for the neural renderer. Phone canvas backing stores are bounded to 900,000 pixels and DPR 1.25. The text decoder settles using elapsed time; phone letter entrances retain opacity/position glitches and glow without per-letter blur filters. The scroll-transition canvas stops repainting when idle.
