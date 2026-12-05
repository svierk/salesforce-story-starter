# 📖 Salesforce Story Starter

A starter for **interactive explainers, points of view and training modules** - for enablement, pitches and bids. Each story is one page with chapters to read and try out: calculators, before-and-after sliders, self-checks, filter maps, checklists and a quiz. It runs in any browser, needs no backend, and goes out as a link, as **one offline HTML file** or as an **A4 PDF** for a bid portal.

![Salesforce Story Starter: a point of view with a business-case calculator and a five-step roadmap](docs/preview.jpg)

**[Open the live demo](https://svierk.github.io/salesforce-story-starter/)** - switch between English and German in the header; `⎙ PDF` prints the story you are reading.

The two samples share one topic, DevOps on Salesforce:

- **A point of view for a fictitious client, _Larkspur Mobility_** - situation, insight with dated sources, a maturity self-check, an illustrative business-case calculator, a phased roadmap and the next steps.
- **A training module, _Salesforce DevOps in 10 minutes_** - why source control, the pipeline in five steps, the four keys, a checklist to try this week and a quiz.

Rebrand it, replace the samples, or keep only the kit - the [📖 Story Smith](https://github.com/svierk/salesforce-skills/tree/main/plugins/story-smith) skill builds stories from it.

## What you get

| Part                    | What it does                                                                                                                                                              |
| ----------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **Story page**          | Hero with chapter links, a sticky chapter navigation that follows the reader, sections that reveal on scroll, quiz and dated sources at the end                           |
| **Interactive kit**     | `Calculator`, `Compare`, `Assessment`, `FilterMap`, `Steps`, `Checklist`, `Cards`, `Stats`, `Quiz` - each fed from plain content files, each with a final state for print |
| **Two languages**       | English first, German optional per text (`{ en, de? }`); `?lang=de`, the switch in the header or the browser language                                                     |
| **Deep links**          | `#larkspur-pov`, `#larkspur-pov/case`, `#devops-basics/try` - for slides, mails, screenshot scripts and demo videos                                                       |
| **Single-file export**  | `npm run export` writes one HTML file with scripts, styles and the font embedded - it opens offline with a double click                                                   |
| **PDF**                 | `npm run pdf` prints every story to A4: light theme, every chapter on a new page, final values, quiz answers, source links spelled out                                    |
| **Honest numbers**      | `Disclaimer` labels illustrative calculations and fictitious data; `Sources` shows when each source was accessed                                                          |
| **Brand in one place**  | Colour tokens and font in `src/brand/theme.css`, names in `src/brand/brand.ts`, the mark in `src/brand/Logo.tsx`                                                          |
| **Checks in a browser** | Playwright clicks through every story on the dev server and on the export file and fails on any console error; CI prints the PDFs as an artifact                          |

## Run

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # static build in dist/, deployable to any web host
npm run export     # one self-contained HTML file in export/ to share
npm run pdf        # export/<story>.pdf for every story - add -- --lang de for German
npm run test:e2e   # Playwright, on the dev server and on the export
```

## Write a story

1. **Copy a sample.** Copy `src/stories/devops-basics/` (training) or `src/stories/larkspur-pov/` (point of view), change `id` in `Story.tsx`, and add the story to [src/stories/index.ts](src/stories/index.ts). With a single story in the list, the home page opens it directly.
2. **Content first.** Every text lives in `content.ts`: the hero, the chapters, the inputs of each building block, the quiz, the sources. `Story.tsx` only arranges the building blocks.
3. **Storyline.** A point of view runs situation → insight → what it means for you → what it is worth → how to get there → next steps. A training module answers _Understand_ and _Apply_ in every chapter. The tags in [src/kit/tags.ts](src/kit/tags.ts) show the lens of each part.
4. **Facts and numbers.** Every claim gets a source with a URL and the date you read it. Calculations get their assumptions in the open and the `illustrative` label; sample clients get `fictitious`.

| Building block  | Use it for                                                                              |
| --------------- | --------------------------------------------------------------------------------------- |
| `Calculator`    | A business case the reader can play with - inputs, levers, a total against a baseline   |
| `Compare`       | Before and after, side by side with a slider                                            |
| `Assessment`    | A self-check over a few dimensions that ends in a maturity band and a recommendation    |
| `FilterMap`     | Many items in a few groups - pains, practices, capabilities - filtered with one click   |
| `Steps`         | A process or a roadmap, one step open at a time                                         |
| `Checklist`     | Something to do after reading - progress stays in the browser, confetti when it is done |
| `Cards`/`Stats` | Three or four points or numbers at a glance - `Stats` counts up when it comes into view |
| `Quiz`          | A few questions at the end of a training, with the reason behind each answer            |

## Share it

| With                                | How                                                                                                                                                                                 |
| ----------------------------------- | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Readers                             | `npm run export` → `export/<name>.html`, one file with everything embedded. Send it by chat, mail or a team site; it opens offline in any desktop browser.                          |
| A bid portal or a print-out         | `npm run pdf` → `export/<story>.pdf` and `export/<story>-de.pdf`. The PDF shows every chapter expanded with the final values - the interactive parts become lists and tables.       |
| Colleagues who change it            | Access to the repository, then `npm install && npm run dev`.                                                                                                                        |
| Everyone, for neutral material only | GitHub Pages, as this repository does. A story in a client's brand, with client content or about a live bid stays in a private repository without Pages - delete `pages.yml` there. |

## Record a video

The deep links and `?lang=` make every take repeatable: the [🎬 Demo Designer](https://github.com/svierk/salesforce-skills/tree/main/plugins/demo-designer) records a walkthrough with captions, chapter cards and subtitles from a storyboard that opens `#<story>/<chapter>` one after the other. With reduced motion the page skips its animations, which keeps takes short.

Images go through `asset()` in [src/asset.ts](src/asset.ts), so the export can embed them - use it for every new file in `public/`.

## Make it yours

1. **Brand.** Names in [src/brand/brand.ts](src/brand/brand.ts), colours and the font in [src/brand/theme.css](src/brand/theme.css), the official logo in [src/brand/Logo.tsx](src/brand/Logo.tsx). The print theme sits at the end of `theme.css` - check that the accents stay readable on white.
2. **Font.** The starter uses Inter (open licence) from `@fontsource-variable/inter`. For a brand typeface, install its fontsource package or add the font files with an `@font-face` - check the licence before committing them.
3. **Kinds.** `StoryKind` in [src/stories/types.ts](src/stories/types.ts) lists what a story can be (training, point of view, bid page, pre-read) - the home page shows it as a tag.

## Structure

```
src/
  brand/      brand.ts (names) · theme.css (tokens, font, print colours) · Logo.tsx
  kit/        StoryPage · Section, Part, Disclaimer · Calculator · Compare · Assessment · FilterMap
              Steps · Checklist · Cards, Stats · Quiz · Sources · motion (reveal, count-up, print state)
  stories/    index.ts (registry) · devops-basics/ · larkspur-pov/ - each content.ts + Story.tsx
  i18n.tsx    languages, Localized texts, the UI strings
  print.css   A4 layout for the PDF and the browser's print dialog
  App.tsx     header, home page, hash routes
scripts/      export.mjs (single-file export) · pdf.mjs (A4 PDFs from the export)
e2e/          Playwright specs per story, print mode, layout and deep links
```

## Layout rules that save a round of screenshots

- Every interactive block has a **print state** - `usePrinting()` renders the final values, all steps open, the quiz with its answers. A new block needs one too, or the PDF shows an empty box.
- Content that **reveals on scroll** is visible from the start in print and with reduced motion - the e2e tests check that nothing stays hidden.
- Result panels next to inputs are **sticky and aligned to the top**, so they stay in view while the reader works through a long list.
- Grids use **`minmax(0, 1fr)`** and wide sections clip their decoration (`overflow-x: clip`) - nothing may push the page sideways on a phone.
- Deep links re-aim while the font and the chapters above settle, and stop as soon as the reader scrolls.

## License

[MIT](LICENSE). The sample client, its numbers and its people are fictitious; the sources are real and dated. Brand assets you add - logos, typefaces, photos - stay under their owners' terms.
