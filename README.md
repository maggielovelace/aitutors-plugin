<a id="top"></a>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset=".github/readme/banner-dark.svg">
  <img src=".github/readme/banner-light.svg" width="100%" alt="AI Tutors · Open plugins · the Atlas">
</picture>

[![Heddy Open Academy](https://img.shields.io/badge/contribute-Heddy%20Open%20Academy-f2b53a)](https://github.com/heddy-academy/open-academy)

**English** · [简体中文](README.zh-CN.md)

Eight AI tutors for UK secondary students, their plugins, skills and brand assets. To add decks or
clips to the free Atlas, go to the **[Heddy Open Academy](https://github.com/heddy-academy/open-academy)**.

**Jump to** · [Contribute](#contribute) · [Tutors](#tutors) · [Skills](#skills) · [Brand](#brand) · [Licences](#licences)

| I want to… | Go to |
|---|---|
| <img src=".github/readme/icons/creators.svg" width="20" height="20" alt=""> make a deck or clips for the Atlas | [Contribute to the Atlas](#contribute) |
| <img src=".github/readme/icons/heddy.svg" width="20" height="20" alt=""> use the tutors in Claude, ChatGPT or Codex | [Use the tutors](#tutors) |
| <img src=".github/readme/icons/model.svg" width="20" height="20" alt=""> use Heddy art, the faculty or an agent skill | [Skills and brand](#skills) |

<a id="contribute"></a>

## <img src=".github/readme/icons/globe.svg" width="24" height="24" alt=""> Contribute to the Atlas: it moved

> The Atlas contributor zone now has its own home: **[heddy-academy/open-academy](https://github.com/heddy-academy/open-academy)**,
> the Heddy Open Academy. Same rules, same checker, same CC BY 4.0, with a front door for AI agents
> ([`AGENTS.md`](https://github.com/heddy-academy/open-academy/blob/main/AGENTS.md)) and the `academy` skill for
> Claude Code and Codex. Pull requests for decks and clips go there, not here.

```bash
gh repo fork heddy-academy/open-academy --clone
```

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
| [`flashcards`](flashcards/README.md) | Cards in our format, ready to import at aitutors.me |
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
| Atlas items | CC BY 4.0, in the [Heddy Open Academy](https://github.com/heddy-academy/open-academy) |
| `flashcards/` · `heddy-chrome/` | MIT |
| `faculty/` · `stickers/` · `heddy-ip/` | Personal use, see each LICENSE.md and the root [LICENSE](LICENSE) |

Questions: [hello@aitutors.me](mailto:hello@aitutors.me) · [aitutors.me](https://aitutors.me) · [YouTube](https://www.youtube.com/@aitutorsme)

<p align="right"><a href="#top">↑ Back to top</a></p>
