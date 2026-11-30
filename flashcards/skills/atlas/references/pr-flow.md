# Opening an Atlas pull request

The user's fork of `maggielovelace/aitutors-plugin` is `origin`. The main repo is `upstream`.

Two steps: **1. Set up** before you write the file, **2. Commit and open the pull request**
once atlas-check is clean. Do step 1 once per item; it is safe to run again.

## 1. Set up (once per item)

```bash
git remote add upstream https://github.com/maggielovelace/aitutors-plugin.git 2>/dev/null || true
git fetch upstream
B=atlas/<slug-or-youtubeId>
git switch "$B" 2>/dev/null || git switch -c "$B" upstream/main
```

The last line moves to the item's branch if it exists, and makes it from `upstream/main` if not.
One branch, one item. Never commit to `main`.

## 2. Commit and open the pull request

Check, commit and push. Do not create the branch again here.

```bash
node atlas/tools/atlas-check.mjs --changed --base upstream/main   # must end with "All clean."
git add atlas/decks/<subject>/<slug>.json          # or atlas/clips/<subject>/<id>.json
git commit -m "feat(atlas): <title> deck"          # or "feat(atlas): clips for <video title>"
git push -u origin HEAD
```

`--base upstream/main` compares with the main repo, which matters when the fork's own `main` is
behind.

Then open the pull request.

Fill `.github/PULL_REQUEST_TEMPLATE.md` into a file, then:

```bash
gh pr create --repo maggielovelace/aitutors-plugin \
  --title "Atlas: <title>" \
  --body-file /path/to/filled-template.md
```

Fill every line of the template:

- **Kind**, **File** and **Topics** (the topic ids you used).
- **Wanted item or claim issue:** the wanted topic, or the issue number if one was opened.
- **Made with:** the agent you are.
- Tick each checklist box only if it is true. The user confirms the adult and licence line.
- Paste the full `atlas-check --changed` output in the last block.

Give the user the pull request link when it is open.

## After it is open

- The **Atlas check** runs on the pull request. If it fails, read its log, fix the file, and push
  again to the same branch.
- The owner reads every card and watches every chapter, within five school days. Answer their
  comments by changing the file and pushing. Do not open a second pull request.
- After merge, a weekly import adds serial numbers to deck files. Pull before editing again.

## Fixing

A fix starts from an issue made with the **Fix a card** form.

```bash
gh issue view <number> --repo maggielovelace/aitutors-plugin
```

The issue's **Deck** box holds a deck slug, or `clips/<slug>` for a clip deck, and usually a card serial.
A clip deck groups chapters by topic, so for `clips/<slug>` look for the clip files in `atlas/clips/`
whose chapters are on that deck's topics.

1. **The item is in `atlas/decks/` or `atlas/clips/`:** it is a community item. Do step 1 with
   the item's slug, edit that file, find the card by its `serial`, change only what the issue is
   about, and keep every card and `serial` in its place. Then do step 2, with a pull request body
   that starts with `Fixes #<number>`.
2. **The item is not in the repo:** it is an official Atlas deck, which lives privately. Do not
   recreate it here. Reply on the issue with the corrected wording and how you checked it, and the
   owner will apply it.

Always tell the user which of the two it was.
