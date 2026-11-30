# Heddy IP — brand art, media and the brick-built Heddy

**English** · [简体中文](README.zh-CN.md)

This folder holds the **`heddy-ip`** agent skill, a starter media library, and **Brick-built Heddy**.

- [The `heddy-ip` skill](#the-heddy-ip-skill)
- [Ready-made media](#ready-made-media)
- [Install the skill](#install-the-skill)
- [Brick-built Heddy](#brick-built-heddy)

## The `heddy-ip` skill

Generate on-model images, cutout stickers, and reels of **Heddy**, the aitutors.me snowy-owl
mascot, with identity governance (locked character DNA, frozen reference sheets, templated
prompts, a QA gate with a repair policy). Generation needs a `GEMINI_API_KEY`. Recipes:
[`COOKBOOK.md`](COOKBOOK.md).

Whatever the pose, scene, or medium, it is always the same owl: asymmetric amber eyes
(left larger), a small amber diamond beak, the spark-green star badge, the head tuft.
That consistency is the product — the skill exists to make identity drift impossible.

| | |
|:---:|:---:|
| ![Heddy waving from a branch](samples/wave-crayon.jpg) | ![Heddy under the moon](samples/night-observatory.jpg) |
| *Feed image — the crayon-storybook rendition* | *Night scene — same DNA, dark ground rules* |

### What teams use it for

- **Blog & article illustration** — feed it a post; it finds the 3–6 ideas worth a
  picture, writes a shot list, and renders one image per idea with Heddy *performing*
  each concept (never decorating it).
- **Social posts** — feed images (1:1 / 4:5), story and reel covers (9:16 with safe
  zones), OG cards (16:9), X banners — sizes and platform rules are encoded in the skill.
- **Cutout stickers** — transparent-PNG Heddy poses for compositing onto screenshots,
  thumbnails and slides (`--cutout` chroma-keys the background to alpha).
- **Expression & pose sheets** — the moods (rest / focus / ready), the quiet celebration
  set, and the wardrobe items, as labelled grids:

  ![Heddy expression sheet — moods and celebrations](skills/heddy-ip/assets/heddy-storybook/expressions.jpg)

  ![Heddy pose sheet](skills/heddy-ip/assets/heddy-storybook/poses.jpg)

- **Short reels** — narrated 10-second blocks (voice first, one style key per block,
  a character-fidelity gate per clip), assembled in the edit.
- **Identity repair** — a render with one wrong anchor (a hooked beak, equalised eyes)
  gets a single-target edit, not a redesign.

Every generation conditions on the frozen identity anchor
([`reference.jpg`](skills/heddy-ip/assets/heddy-storybook/reference.jpg)), and every
delivery passes the QA checklist: thesis test first, then the identity anchors one by one,
then structural integrity.

## Ready-made media

A starter media library ships in [`media/`](media/): looping GIFs
(motion-DNA animations + reel cuts), standalone SVGs of the moods and fits, the
pilot reel and its block clips as MP4s, and the four style-direction stills. The
full 369-file asset library lives in the team's shared Drive folder.

| | | |
|:---:|:---:|:---:|
| ![Heddy hop](media/gif/heddy-hop.gif) | ![Heddy in the snow](media/gif/heddy-winter-snow.gif) | ![Heddy night reader](media/gif/heddy-night-reader.gif) |
| *hop (motion DNA)* | *winter snow* | *night reader* |

## Install the skill

### Claude Code

```bash
/plugin marketplace add maggielovelace/aitutors-plugin
/plugin install heddy-ip@aitutors-me
```

### Codex CLI

```bash
codex plugin marketplace add https://github.com/maggielovelace/aitutors-plugin
codex plugin add heddy-ip@aitutors-me
```

### Hermes Agent

```bash
git clone https://github.com/maggielovelace/aitutors-plugin /tmp/aitutors-plugin
cp -R /tmp/aitutors-plugin/heddy-ip/skills/heddy-ip ~/.hermes/skills/creative/heddy-ip
hermes skills list | grep heddy-ip
```

Hermes prompts for `GEMINI_API_KEY` on first load (the SKILL.md declares it via
`required_environment_variables`).

### OpenClaw / Pi / any SKILL.md agent

The skill is a self-contained folder — `heddy-ip/skills/heddy-ip/` (SKILL.md +
references + frozen reference sheets + a stdlib-only Python generation script).
Copy it onto the agent's skills path; OpenClaw metadata (emoji, `requires.bins`)
is in the SKILL.md frontmatter, and any agent that reads SKILL.md can use it as-is.

> **Character licence note:** the Heddy character and the reference artwork are
> aitutors.me brand IP. The skill is published so that agents working **for
> aitutors.me** can produce brand assets — it is not a licence to use the
> character for other products. See [LICENSE](../LICENSE).

## Brick-built Heddy

![Brick-built Heddy](lego/renders/hero-3q.png)

Heddy as a real, buildable brick desk sculpture: **1,446 real brick elements**, 217 mm
tall, about 1.5 kg. The model is generated in code from the `heddy-ip` product geometry, so
every identity anchor survives: the asymmetric amber eyes (left larger), the diamond beak,
the single tuft and the spark-green star. It is engineered, not a CGI look-alike. All nine
validation checks pass: no parts intersect or float, it builds in step order and comes apart
again, it stands on its own feet (it tips only past 16.7°), and the upper body turns ±20° on a
hidden turntable.

- **Model:** [`lego/model/heddy.ldr`](lego/model/heddy.ldr) (opens in Studio,
  LDCad or LeoCAD), parts list [`bom.csv`](lego/model/bom.csv), validation report
  [`validation.md`](lego/model/validation.md)
- **Instructions:** an 82-page, 148-step booklet —
  [`heddy-lego-instructions.pdf`](lego/instructions/heddy-lego-instructions.pdf)
- **Films:** a 45 s 4K hero film, a 29.7 s 9:16 social cut and an 8 s mascot sting —
  [`lego/video/`](lego/video/)
- **Design notes** (character analysis, colour mapping, engineering trade-offs, declared
  deviations): [`lego/README.md`](lego/README.md)

![Brick-built Heddy, exploded view](lego/renders/exploded-labelled.png)

Part geometry comes from the LDraw.org parts library (CC BY 4.0). Titles are set in
Bricolage Grotesque and IBM Plex Sans (OFL). The trademark notice is in the root
[LICENSE](../LICENSE).
