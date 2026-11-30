---
name: atlas
description: >-
  Use when the user wants to make a flashcard deck or video clips for the
  aitutors.me Atlas, fix an Atlas card, or contribute to
  maggielovelace/aitutors-plugin (zh: 为 Atlas 做卡组 / 短片). Walks the whole
  trip: pick a topic from atlas/wanted.json, write the file, run atlas-check
  until it is clean, and open the pull request with the template filled in.
  Jotbooks, mind maps and Chinese translations are not open yet.
version: 0.2.0
author: AI Tutors (aitutors.me)
license: "MIT — the skill text; what it helps you make is published under CC BY 4.0"
metadata:
  hermes:
    tags: [education, flashcards, open-educational-resources, github, aitutors]
    category: education
    requires_toolsets: []
  openclaw:
    emoji: "🗺️"
    homepage: https://aitutors.me/atlas
    os: [macos, linux, windows]
    requires:
      bins: [git, node]
---

# Atlas — add a deck or clips to the aitutors.me Atlas

The Atlas is the free library at aitutors.me/atlas. Anyone can add to it through the public repo
`maggielovelace/aitutors-plugin`. Your job is to help the user make **one item**, check it, and
open a pull request in their name. A person reviews every item before it goes live.

The user is the maker. They must be an **adult**. If the user seems to be a child, stop and say
that children make cards in their own aitutors.me account instead.

## Route by task — read only what the task needs

| Task | Read |
|---|---|
| A deck | `atlas/STANDARD.md` §Decks, `atlas/topics/*.json`, `atlas/examples/deck.example.json` |
| Clips for a video | `atlas/STANDARD.md` §Clips, `atlas/topics/*.json`, `atlas/examples/clip.example.json` |
| Fix a card (from an issue) | the issue, then `references/pr-flow.md` §Fixing |
| Branch, commit and pull request | `references/pr-flow.md` §1 Set up, §2 Commit and open the PR |
| Card kinds and wording | the `flashcards` skill's `references/card-format.md` and `qa-checklist.md` |
| Jotbook, mind map, translation | not open yet. Say so, and offer a deck or clips |

All paths are in the user's clone of the repo. Read `atlas/STANDARD.md` before writing anything:
it is short, and the checker enforces it.

## 0. Set up (once)

1. Check you are in a clone of the repo: `git remote -v` shows `aitutors-plugin`.
   If not: `gh repo fork maggielovelace/aitutors-plugin --clone && cd aitutors-plugin`.
2. Check `node --version` is 18 or later. The tools need nothing else.
3. Get the user's GitHub handle: `gh api user --jq .login`. It goes in `madeBy`.
4. Before writing anything, make the item's branch: `references/pr-flow.md` §1 Set up.
   Do it once per item; it is safe to run again.

## 1. Pick a topic

- If the user named a topic, find its id: search `atlas/topics/ks3.json` (Years 7–9) and
  `atlas/topics/gcse.json` (Years 10–11) by name. Confirm the id, subject, strand and year with them.
- If not, offer three from `atlas/wanted.json` that match their subject and year. `deck` items need a
  deck, `clips` items need a video, `review` items are draft decks to read and report on.
- Check nobody has claimed it: `gh issue list --repo maggielovelace/aitutors-plugin --search "<topic id>"`.

## 2. Make the file

**A deck:** `node atlas/tools/new.mjs deck <topicId> --by <handle>` writes a skeleton in
`atlas/decks/<subject>/`. Fill 10–20 cards. A deck covers one year of one strand: set `yearBand`, and
every card's topic must match the deck's subject, strand and year (STANDARD §3). It may use several
such topics. Then:

- One fact per card. A hint that narrows the search and shares no 4+ letter word with the back.
- `hint`, `extra` and `taxonomyNode` on every card; a `misconception` on at least two in three.
- English, British spelling, the UK curriculum. Write every card yourself; never copy a source.
- Never write `serial`.

**Clips:** `node atlas/tools/new.mjs clip <youtubeId> --topic <topicId> --by <handle>`.

- Copy `title`, `channel`, `channelUrl` and `durationSec` from the video page exactly.
- **Never invent chapter times.** Take them from the user, from the video's own chapter list or
  from its transcript. If you cannot see the video, ask the user for the start and end of each part.
- Three key points per chapter, in your own words, on what that chapter teaches.

## 3. Check until clean

```bash
node atlas/tools/atlas-check.mjs atlas/decks/<subject>/<slug>.json
```

Fix every `✗` and run it again until the last line says **All clean.** Read each `!` warning and fix
it if it is right; warnings do not block. Do not edit the tools to make a check pass.

## 4. Show the user, then open the pull request

Show the finished cards (or chapters) as a short table and ask the user to read them. They put their
name on it, so they must agree it is right. Only open the pull request when they say yes.
Then follow `references/pr-flow.md` §2 Commit and open the PR. The branch already exists.

## Hard rules

- Only create or edit files in `atlas/decks/` and `atlas/clips/`. CI fails anything else.
- One item per pull request.
- No personal details anywhere: no names of students or teachers, schools, emails or phone numbers.
- This skill makes **items**. It does not tutor, and it does not describe how the tutors teach.
