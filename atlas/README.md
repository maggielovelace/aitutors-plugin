# The Atlas

**English** · [简体中文](README.zh-CN.md)

The Atlas is the free library of flashcard decks and video clips on [aitutors.me/atlas](https://aitutors.me/atlas).
This folder is where anyone can add to it. Your agent makes the file, a bot checks it, a person
reads it, and it goes live with your name.

- **How to start:** [CONTRIBUTING.md](../CONTRIBUTING.md)
- **The rules:** [STANDARD.md](STANDARD.md)
- **What is wanted:** [WANTED.md](WANTED.md)
- **Licence:** [CC BY 4.0](LICENSE.md)

## What is open

| | Kind | |
|:-:|---|---|
| <img src="../.github/readme/icons/decks.svg" width="20" height="20" alt=""> | **Card decks** | ✅ Open |
| <img src="../.github/readme/icons/clips.svg" width="20" height="20" alt=""> | **Clips** | ✅ Open |
| <img src="../.github/readme/icons/jotbooks.svg" width="20" height="20" alt=""> | Jotbooks · mind maps | Soon |
| <img src="../.github/readme/icons/zh.svg" width="20" height="20" alt=""> | Chinese translations | Soon |
| <img src="../.github/readme/icons/board.svg" width="20" height="20" alt=""> | Board walkthroughs · 3D brick models | Later |

## What is in this folder

| Path | What it is | Who writes it |
|---|---|---|
| `decks/<subject>/<slug>.json` | one community deck | you |
| `clips/<subject>/<youtubeId>.json` | one video with timed chapters | you |
| `examples/` | a deck and a clip that pass every check; copy one to start | us |
| `schema/` | the JSON Schema for each kind | us |
| `topics/ks3.json`, `topics/gcse.json` | every topic id: subject, strand, year, name | generated |
| `topics/taken-slugs.json` | slugs the official Atlas already uses | generated |
| `wanted.json`, `WANTED.md` | topics that need a deck, clips or a review | generated weekly |
| `makers.json` | everyone whose items are live | generated weekly |
| `tools/` | the checker and helpers (Node 18+, no installs) | us |

## The tools

```bash
node atlas/tools/atlas-check.mjs atlas/decks/biol/my-deck.json   # check one file
node atlas/tools/atlas-check.mjs --changed                       # check what you changed
node atlas/tools/new.mjs deck b15                                # start a deck on topic b15
node atlas/tools/new.mjs clip hkBrw2fG75U --topic c1             # start a clip
```

`✓` passed, `!` a warning that does not block, `✗` must be fixed.

## Where items go

Every week, merged items are imported into aitutors.me. Decks get their serial numbers, written
back into the file here. Clips join the clip catalogue, grouped by topic. Your GitHub handle
appears on the item and in the Makers list.
