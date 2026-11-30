# Contributing to the Atlas

**English** · [简体中文](CONTRIBUTING.zh-CN.md)

The Atlas is the free library of flashcard decks and video clips at
[aitutors.me/atlas](https://aitutors.me/atlas). You can add to it with your own AI agent.
Your agent makes the file, a bot checks it, a person reads it, and it goes live with your name.

- [Before you start](#before-you-start)
- [With Claude Code](#with-claude-code)
- [With Codex](#with-codex)
- [By hand](#by-hand)
- [After you open the pull request](#after-you-open-the-pull-request)
- [Fixing a card](#fixing-a-card)
- [Anything else](#anything-else)

## Before you start

- **Adults only.** Teachers, tutors, parents and anyone who knows a subject well. Children make
  cards in their own aitutors.me account, where nobody else sees them, and never need GitHub.
- **What is open:** card decks and clips. Jotbooks, mind maps and Chinese translations come later.
- **Pick a topic** from [atlas/WANTED.md](atlas/WANTED.md). Its link opens an issue that claims the
  topic, so two people do not make the same thing.
- **Read the rules once:** [atlas/STANDARD.md](atlas/STANDARD.md). It is short, with an example of
  each rule.
- **You need** a GitHub account, [git](https://git-scm.com), [Node 18 or later](https://nodejs.org)
  and the [GitHub CLI](https://cli.github.com) (`gh`).

## With Claude Code

```bash
claude plugin marketplace add maggielovelace/aitutors-plugin
claude plugin install flashcards@aitutors-me
gh repo fork maggielovelace/aitutors-plugin --clone
cd aitutors-plugin && claude
```

Then ask, for example:

> make an Atlas deck: Year 8 biology, photosynthesis

The `atlas` skill picks the topic with you, writes the deck, runs the checker until it is clean,
shows you the cards, and opens the pull request when you say so. Read every card before you agree:
your name goes on it.

## With Codex

```bash
codex plugin marketplace add https://github.com/maggielovelace/aitutors-plugin
codex plugin add flashcards@aitutors-me
gh repo fork maggielovelace/aitutors-plugin --clone
cd aitutors-plugin && codex
```

Then ask: *use the atlas skill to make an Atlas deck: Year 8 biology, photosynthesis*.

## By hand

1. Fork the repo and clone your fork: `gh repo fork maggielovelace/aitutors-plugin --clone`.
2. Make a branch: `git switch -c atlas/my-deck`.
3. Start a file. Either copy one from [`atlas/examples/`](atlas/examples/) or scaffold it:
   ```bash
   node atlas/tools/new.mjs deck b15 --by your-github-handle
   node atlas/tools/new.mjs clip hkBrw2fG75U --topic c1 --by your-github-handle
   ```
   Decks go in `atlas/decks/<subject>/<slug>.json`, clips in `atlas/clips/<subject>/<youtubeId>.json`.
4. Fill it in, then check it until the last line says **All clean.**:
   ```bash
   node atlas/tools/atlas-check.mjs --changed
   ```
   `✓` passed, `!` a warning that does not block, `✗` must be fixed.
5. Commit, push, and open a pull request. The template asks for a few lines and a short checklist.

One item per pull request.

## After you open the pull request

1. **A bot checks it.** The *Atlas check* runs within a minute or two. If it fails, the log says
   what to fix. Push the fix to the same branch.
2. **A person reads it.** Every card is read and every chapter watched. This takes up to five
   school days. You may be asked for changes in the pull request.
3. **It is merged**, and goes into the next weekly import to aitutors.me.
4. **It goes live with your name.** Decks get their serial numbers, written back into your file.
   Clips join the clip catalogue, grouped by topic. Your GitHub handle appears on the item and in the
   README's Makers list.

Everything under `atlas/` is published under [CC BY 4.0](atlas/LICENSE.md). By opening the pull
request you agree to that, and confirm the work is your own.

## Fixing a card

Spotted a mistake in a live Atlas card? Use the
[Fix a card](https://github.com/maggielovelace/aitutors-plugin/issues/new?template=fix.yml) form,
or the **Suggest a fix** link on the card at aitutors.me. If you want your agent to make the fix,
give it the issue number: the `atlas` skill knows what to do.

## Anything else

A pull request from a fork may only change `atlas/decks/` and `atlas/clips/`; the check fails
anything else. For the tools, the Standard, the README or the plugins, please
[open an issue](https://github.com/maggielovelace/aitutors-plugin/issues/new/choose) first.

Questions: [hello@aitutors.me](mailto:hello@aitutors.me).
