<a id="top"></a>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset=".github/readme/banner-dark.svg">
  <img src=".github/readme/banner-light.svg" width="100%" alt="AI Tutors · Open plugins · the Atlas">
</picture>

[![atlas: CC BY 4.0](https://img.shields.io/badge/atlas-CC%20BY%204.0-1f8a5b)](atlas/LICENSE.md)
[![makers](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fraw.githubusercontent.com%2Fmaggielovelace%2Faitutors-plugin%2Fmain%2Fatlas%2Fmakers.json&query=%24.counts.makers&label=makers&color=b4690e)](#makers)
[![PRs welcome](https://img.shields.io/badge/PRs-welcome-1a7f37)](CONTRIBUTING.md)

**English** · [简体中文](README.zh-CN.md)

Eight AI tutors for UK secondary students, and **the Atlas**: a free library of flashcards, clips
and Jotbooks that anyone can add to with their own AI agent.

**Jump to** · [Contribute](#contribute) · [Wanted](#wanted) · [Rules](#rules) · [Tutors](#tutors) · [Skills](#skills) · [Brand](#brand) · [Licences](#licences)

| I want to… | Go to |
|---|---|
| <img src=".github/readme/icons/creators.svg" width="20" height="20" alt=""> make a deck or clips for the Atlas | [Contribute to the Atlas](#contribute) |
| <img src=".github/readme/icons/heddy.svg" width="20" height="20" alt=""> use the tutors in Claude, ChatGPT or Codex | [Use the tutors](#tutors) |
| <img src=".github/readme/icons/model.svg" width="20" height="20" alt=""> use Heddy art, the faculty or an agent skill | [Skills and brand](#skills) |

<a id="contribute"></a>

## <img src=".github/readme/icons/globe.svg" width="24" height="24" alt=""> Contribute to the Atlas

> **In short** · Your agent makes the file. A bot checks it, a person reads it, and it goes live on
> [aitutors.me/atlas](https://aitutors.me/atlas) with your name.

### Quick start

```bash
claude plugin marketplace add maggielovelace/aitutors-plugin
claude plugin install flashcards@aitutors-me
gh repo fork maggielovelace/aitutors-plugin --clone
cd aitutors-plugin && claude
```

Then ask: *make an Atlas deck: Year 8 biology, photosynthesis*

<a id="using-codex-instead"></a>
<details>
<summary><b>Using Codex instead</b></summary>

```bash
codex plugin marketplace add https://github.com/maggielovelace/aitutors-plugin
codex plugin add flashcards@aitutors-me
```

Then fork and clone as above, and run `codex` in the folder.

</details>

<details>
<summary><b>Doing it by hand</b></summary>

Copy a file from [`atlas/examples/`](atlas/examples/), edit it, then run
`node atlas/tools/atlas-check.mjs` before you open the pull request.

</details>

<sub>Step by step, with what happens after the pull request: [CONTRIBUTING.md](CONTRIBUTING.md)</sub>

### What you can make

| | | |
|:-:|---|---|
| <img src=".github/readme/icons/decks.svg" width="22" height="22" alt=""> | **Card decks** | ✅ Open |
| <img src=".github/readme/icons/clips.svg" width="22" height="22" alt=""> | **Clips** | ✅ Open |
| <img src=".github/readme/icons/jotbooks.svg" width="22" height="22" alt=""> | Jotbooks · mind maps | Soon |
| <img src=".github/readme/icons/zh.svg" width="22" height="22" alt=""> | Chinese translations | Soon |
| <img src=".github/readme/icons/board.svg" width="22" height="22" alt=""> | Board walkthroughs · 3D brick models | Later |

<a id="wanted"></a>

### Wanted this week

<!-- atlas:wanted:start -->
|  | Topic | Year | Needs |
|:-:|---|:-:|---|
| <img src=".github/readme/icons/clips.svg" width="20" height="20" alt=""> | [Inverse operations](https://github.com/maggielovelace/aitutors-plugin/issues/new?template=request.yml&topic=m11) | 7 | clips |
| <img src=".github/readme/icons/eye.svg" width="20" height="20" alt=""> | [Number, Year 10: counting, powers and roots](https://github.com/maggielovelace/aitutors-plugin/issues/new?template=fix.yml&deck=math-number-y10-counting-powers) | 10 | a review |
| <img src=".github/readme/icons/clips.svg" width="20" height="20" alt=""> | [Energy stores & transfers](https://github.com/maggielovelace/aitutors-plugin/issues/new?template=request.yml&topic=p1) | 7 | clips |
| <img src=".github/readme/icons/eye.svg" width="20" height="20" alt=""> | [Cells and organisation, Year 10: cell types and structures](https://github.com/maggielovelace/aitutors-plugin/issues/new?template=fix.yml&deck=biol-cells-y10-cell-structure) | 10 | a review |
| <img src=".github/readme/icons/clips.svg" width="20" height="20" alt=""> | [Particle model & states](https://github.com/maggielovelace/aitutors-plugin/issues/new?template=request.yml&topic=c1) | 7 | clips |

<sub>[All 700 wanted topics →](atlas/WANTED.md) · rewritten every week</sub>
<!-- atlas:wanted:end -->

<a id="rules"></a>

### The rules, in short

- **One fact per card.** "Name three…" becomes three cards.
- **Hints narrow the search.** They never give the answer away.
- **File it to a real topic** from [`atlas/topics/`](atlas/topics/).
- **Name a common mistake** on most cards.
- **Your own words.** UK curriculum, British spelling.
- **Safe for an 11-year-old.** No personal details.

Full rules: [atlas/STANDARD.md](atlas/STANDARD.md)

<a id="makers"></a>

### Makers

<!-- atlas:makers:start -->
No makers yet. Your name goes here when your first item is approved.
<!-- atlas:makers:end -->

<p align="right"><a href="#top">↑ Back to top</a></p>

<a id="tutors"></a>

## <img src=".github/readme/icons/heddy.svg" width="24" height="24" alt=""> Use the tutors

> **In short** · Mentor checks in each day, then hands over to the right professor. Needs an
> [aitutors.me](https://aitutors.me) subscription.

<table>
<tr>
<td align="center"><a href="faculty/built/README.md"><img src=".github/readme/tutors/mentor.png" width="72" height="72" alt="Mentor"></a><br><b>Mentor</b><br><sub>wellbeing</sub></td>
<td align="center"><a href="faculty/built/README.md"><img src=".github/readme/tutors/pi.png" width="72" height="72" alt="Pi"></a><br><b>Pi</b><br><sub>maths</sub></td>
<td align="center"><a href="faculty/built/README.md"><img src=".github/readme/tutors/quill.png" width="72" height="72" alt="Quill"></a><br><b>Quill</b><br><sub>English</sub></td>
<td align="center"><a href="faculty/built/README.md"><img src=".github/readme/tutors/darwin.png" width="72" height="72" alt="Darwin"></a><br><b>Darwin</b><br><sub>biology</sub></td>
<td align="center"><a href="faculty/built/README.md"><img src=".github/readme/tutors/curie.png" width="72" height="72" alt="Curie"></a><br><b>Curie</b><br><sub>chemistry</sub></td>
<td align="center"><a href="faculty/built/README.md"><img src=".github/readme/tutors/newton.png" width="72" height="72" alt="Newton"></a><br><b>Newton</b><br><sub>physics</sub></td>
<td align="center"><a href="faculty/built/README.md"><img src=".github/readme/tutors/harari.png" width="72" height="72" alt="Harari"></a><br><b>Harari</b><br><sub>history</sub></td>
<td align="center"><a href="faculty/built/README.md"><img src=".github/readme/tutors/mercator.png" width="72" height="72" alt="Mercator"></a><br><b>Mercator</b><br><sub>geography</sub></td>
</tr>
</table>

↳ [`faculty/built/`](faculty/built/README.md) · the busts, their models and build tools

| App | How to add it |
|---|---|
| **Claude** | Follow [aitutors.me/install](https://aitutors.me/install) |
| **ChatGPT** | Plugins → Add plugin marketplace → paste this repo's URL: `https://github.com/maggielovelace/aitutors-plugin` |
| **Codex** | `codex plugin marketplace add https://github.com/maggielovelace/aitutors-plugin`, then `codex plugin add aitutors@aitutors-me` and `codex mcp login aitutors` |

↳ [`INSTALL.md`](INSTALL.md) · every install step, the intro video and what you get

<p align="right"><a href="#top">↑ Back to top</a></p>

<a id="skills"></a>

## <img src=".github/readme/icons/model.svg" width="24" height="24" alt=""> Skills and brand

> **In short** · Two agent skills, and brand assets free for personal use.

### Agent skills

| | |
|---|---|
| [`flashcards`](flashcards/README.md) | Cards and Atlas items in our format, checked before you open a PR |
| [`heddy-ip`](heddy-ip/README.md) | On-model pictures, stickers and reels of Heddy the owl |

<a id="brand"></a>

### Brand assets

<table>
<tr>
<td colspan="2"><a href="heddy-chrome/README.md"><img src="heddy-chrome/store/screenshots/01-desk-digest.png" width="100%" alt="Watch with Heddy in Chrome"></a><br><b>Heddy for Chrome</b> · Watch with Heddy and Add to My Clips on every YouTube page<br><sub>↳ <a href="heddy-chrome/README.md"><code>heddy-chrome/</code></a></sub></td>
</tr>
<tr>
<td width="50%" valign="top"><a href="faculty/built/README.md"><img src="faculty/built/sheet.jpg" width="100%" alt="The brick-built faculty"></a><br><b>The brick-built faculty</b> · Eight tutors, 1,400–1,600 plates each, built in code<br><sub>↳ <a href="faculty/built/README.md"><code>faculty/built/</code></a></sub></td>
<td width="50%" valign="top"><a href="heddy-ip/README.md#brick-built-heddy"><img src=".github/readme/gallery/hero-3q.jpg" width="100%" alt="Brick-built Heddy"></a><br><b>Brick-built Heddy</b> · 1,446 parts, an 82-page instruction booklet<br><sub>↳ <a href="heddy-ip/README.md#brick-built-heddy"><code>heddy-ip/</code></a></sub></td>
</tr>
<tr>
<td width="50%" valign="top"><a href="heddy-ip/lego/README.md"><img src=".github/readme/gallery/exploded-labelled.jpg" width="100%" alt="Brick-built Heddy, exploded view"></a><br><b>How it's built</b> · Real brick geometry, designed piece by piece<br><sub>↳ <a href="heddy-ip/lego/README.md"><code>heddy-ip/lego/README.md</code></a></sub></td>
<td width="50%" valign="top"><a href="stickers/README.md"><img src=".github/readme/gallery/stickers-preview.jpg" width="100%" alt="Heddy stickers"></a><br><b>Heddy stickers</b> · 24 crayon stickers for iMessage<br><sub>↳ <a href="stickers/README.md"><code>stickers/</code></a></sub></td>
</tr>
</table>

<details>
<summary><b>More made with <code>heddy-ip</code></b></summary>
<br>

<a href="heddy-ip/COOKBOOK.md"><img src=".github/readme/gallery/wave-crayon.jpg" width="150" alt="Heddy waving, crayon style"></a>
<a href="heddy-ip/COOKBOOK.md"><img src=".github/readme/gallery/night-observatory.jpg" width="150" alt="Heddy under the moon"></a>
<a href="heddy-ip/README.md#ready-made-media"><img src="heddy-ip/media/gif/heddy-hop.gif" width="150" alt="Heddy hop"></a>
<a href="heddy-ip/README.md#ready-made-media"><img src="heddy-ip/media/gif/heddy-wizard-sparkle.gif" width="150" alt="Heddy wizard sparkle"></a>
<a href="heddy-ip/README.md#ready-made-media"><img src="heddy-ip/media/gif/heddy-night-reader.gif" width="150" alt="Heddy night reader"></a>

↳ [`heddy-ip/COOKBOOK.md`](heddy-ip/COOKBOOK.md) · recipes

</details>

<p align="right"><a href="#top">↑ Back to top</a></p>

<a id="licences"></a>

## <img src=".github/readme/icons/cc.svg" width="24" height="24" alt=""> Licences and help

| | |
|---|---|
| `atlas/` | CC BY 4.0 · credit the maker ([details](atlas/LICENSE.md)) |
| `flashcards/` · `heddy-chrome/` | MIT |
| `faculty/` · `stickers/` · `heddy-ip/` | Personal use, see each LICENSE.md and the root [LICENSE](LICENSE) |

Questions: [hello@aitutors.me](mailto:hello@aitutors.me) · [aitutors.me](https://aitutors.me) · [YouTube](https://www.youtube.com/@aitutorsme)

<p align="right"><a href="#top">↑ Back to top</a></p>
