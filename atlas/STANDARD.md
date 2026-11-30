# The Atlas Standard

**English** · [简体中文](STANDARD.zh-CN.md)

What a good Atlas deck and a good Atlas clip look like. Every rule has a bad and a good example.
Rules marked ⚙ are checked by `node atlas/tools/atlas-check.mjs`. The rest are checked by a person
who reads every card and watches every chapter.

This Standard describes the **items**, not how to teach with them. It is the same for people and
for AI agents.

- [Who can contribute](#who-can-contribute)
- [Decks](#decks)
- [Clips](#clips)
- [After you open the pull request](#after-you-open-the-pull-request)
- [Licence](#licence)

## Who can contribute

**Adults only.** Teachers, tutors, parents and anyone who knows a subject well. Children make cards
in their own aitutors.me account, where nobody else sees them. They never need GitHub.

## Decks

A deck is one JSON file of 10–20 flashcards on one strand of the UK curriculum:
`atlas/decks/<subject>/<slug>.json`. Start from [`examples/deck.example.json`](examples/deck.example.json),
or run `node atlas/tools/new.mjs deck <topicId>`. The full shape is in
[`schema/deck.schema.json`](schema/deck.schema.json).

| Field | |
|---|---|
| `kind` | `"deck"` |
| `slug` | lower-case words joined by hyphens, also the file name ⚙ |
| `subjectCode` | `MATH` `ENLA` `ENLI` `BIOL` `CHEM` `PHYS` `HIST` `GEOG`, and the folder is its lower-case form ⚙ |
| `strandKey` | the strand of every card's topic, from `atlas/topics/` ⚙ |
| `title` | what a student sees, e.g. "Photosynthesis rate and the starch test, Year 8" |
| `yearBand` | required: `"7"`, `"8"` or `"9"`. Every card's topic is in that year ⚙ |
| `stage` | only for GCSE decks: `"GCSE"`, and then `yearBand` may be `"10"` or `"11"` ⚙ |
| `madeBy` | your GitHub handle, without `@`: `["your-handle"]` ⚙ |
| `sources` | optional https links to BBC Bitesize or Oak National Academy pages you checked against ⚙ |
| `cards` | 10–20 cards ⚙ |

Each card has `front`, `back`, `hint`, `extra` and `taxonomyNode`, and most have a `misconception`.
`cardType` is optional and defaults to `basic`.

### 1. One fact per card ⚙

A card asks for one thing. "Name three…" becomes three cards.

> ✗ **Bad:** "Name three things a plant needs for photosynthesis."
>
> ✓ **Good:** "What gas do plants take in for photosynthesis?"

The checker refuses fronts like "Name the four…", "List the…" and "Give the reactants and the
products". If an answer needs "and" to be complete, it is two cards.

### 2. Hints narrow the search ⚙

A hint helps the student find the answer. It never gives it away. A hint may not share any word of
four or more letters with the back.

> ✗ **Bad:** back "Carbon dioxide", hint "Carbon with two oxygens."
>
> ✓ **Good:** back "Carbon dioxide", hint "Animals breathe this gas out."

### 3. File every card to a real topic ⚙

`taxonomyNode` is a topic id from [`topics/ks3.json`](topics/ks3.json) or
[`topics/gcse.json`](topics/gcse.json). Every topic must have the deck's subject, strand and year.
A deck covers **one year** of one strand: every strand already has its mixed-year deck on the
Atlas, so a community deck always sets `yearBand`. A GCSE deck sets `"stage": "GCSE"` and a
`yearBand` of `"10"` or `"11"`.

> ✗ **Bad:** `"taxonomyNode": "photosynthesis"`
>
> ✓ **Good:** `"taxonomyNode": "b15"` (Limiting factors for photosynthesis, Year 8)

Pick a topic from [`wanted.json`](wanted.json) or [WANTED.md](WANTED.md) if you can. Those are the gaps.

### 4. Name a common mistake on most cards ⚙

`misconception` says what students often get wrong, and why it is wrong. At least two in three
cards need one.

> ✗ **Bad:** "Students often get this wrong."
>
> ✓ **Good:** "Plants do not take this sugar up from the soil. They make it in their leaves."

### 5. Every card says why ⚙

`extra` is read after answering. It adds a reason or a link to the next idea. It does not repeat
the back. Up to 700 characters; the other fields up to 500.

> ✗ **Bad:** back "Chlorophyll", extra "The answer is chlorophyll."
>
> ✓ **Good:** extra "It is found in chloroplasts and absorbs mostly red and blue light."

### 6. Pick the right card type ⚙

| `cardType` | Use it for | Front |
|---|---|---|
| `basic` | most cards: one question, one answer | a question |
| `basic_reversed` | pairs that should work both ways, such as a word and its meaning | the word |
| `type_in` | short exact answers the student should type | a question |
| `cloze` | a sentence with one gap | exactly one `{{gap}}` |
| `cloze_multi` | a sentence with two to four gaps; each gap becomes its own card | 2–4 `{{gaps}}` |

Most cards in a deck should be `basic`.

> ✗ **Bad:** `"cardType": "cloze"`, front "Photosynthesis makes glucose and oxygen." (no gap)
>
> ✓ **Good:** `"cardType": "cloze"`, front "carbon dioxide + water → {{glucose}} + oxygen"

### 7. Your own words

Write every card yourself. Do not copy from textbooks, revision sites, exam papers or mark schemes.
You may check facts against BBC Bitesize or Oak National Academy and list those pages in `sources`.

> ✗ **Bad:** a front pasted from a past paper, with its marks.
>
> ✓ **Good:** a question you wrote, on a fact you checked.

### 8. Right, and right for the UK

Facts must be correct for the UK curriculum: the National Curriculum at Key Stage 3, and the
main GCSE specifications. Write in English, with British spelling (colour, centre, litre). The checker warns about
common American spellings; a warning does not block the pull request.

> ✗ **Bad:** "What color does iodine turn with starch?"
>
> ✓ **Good:** "Which solution turns blue-black when starch is present?"

### 9. Safe for an 11-year-old ⚙

No personal details: no names of real students or teachers, no schools, no email addresses or
phone numbers. Nothing a parent would not want their child to read.

> ✗ **Bad:** "Ask Mr Patel in room 12 for the answer."
>
> ✓ **Good:** no people at all, just the science.

### 10. A few house rules ⚙

- **A new slug.** It may not be an official Atlas slug ([`topics/taken-slugs.json`](topics/taken-slugs.json)) or another community deck's.
- **No repeated fronts** in one deck.
- **No `serial`.** Serial numbers are added after merge. Never edit one by hand.
- **Unique titles.** No two community decks share a title.
- **Editing a merged deck?** Change the words, not the cards: keep every card, and its serial, in its place, and add no cards. New cards go in a new deck. To remove or reorder cards, use the [Fix a card](https://github.com/maggielovelace/aitutors-plugin/issues/new?template=fix.yml) form.
- **No other fields.** The checker refuses fields it does not know.

## Clips

A clip file points at one YouTube video and cuts it into timed chapters. Each chapter belongs to
one topic and has three key points: `atlas/clips/<subject>/<youtubeId>.json`. Start from
[`examples/clip.example.json`](examples/clip.example.json), or run
`node atlas/tools/new.mjs clip <youtubeId> --topic <topicId>`. The full shape is in
[`schema/clip.schema.json`](schema/clip.schema.json).

You never make a "clip deck". The Atlas groups chapters by topic for you.

### 1. One video, one file ⚙

The file name is the 11-character id from the video link (`watch?v=hkBrw2fG75U` → `hkBrw2fG75U.json`).
Copy `title`, `channel`, `channelUrl` and `durationSec` from YouTube exactly. A video already in
`atlas/clips/` gets an edit, not a second file.

> ✗ **Bad:** `atlas/clips/chem/states-of-matter.json`
>
> ✓ **Good:** `atlas/clips/chem/hkBrw2fG75U.json`

### 2. Chapters fit the video ⚙

Each chapter runs 30 seconds to 15 minutes. Chapters are in order, do not overlap and end by the
end of the video. Start a chapter where the idea starts, not mid-sentence.

> ✗ **Bad:** one chapter 0:00–0:20, the next starting at 0:10.
>
> ✓ **Good:** 0:40–3:32 on one topic, then 3:32–6:10 on the next.

### 3. One topic per chapter ⚙

`topicId` is a real topic id in the clip's subject (English literature topics go in an `ENLA` clip). Time each topic once per video. If a stretch of video covers two topics, split
it into two chapters, or pick the one it teaches best.

> ✗ **Bad:** `"topicId": "states of matter"`
>
> ✓ **Good:** `"topicId": "c1"` (Particle model and states)

### 4. Exactly three key points ⚙

Three short sentences in your own words: what a student should take away from that chapter.
Not a transcript, not a summary of the whole video.

> ✗ **Bad:** "In this video we learn about states of matter."
>
> ✓ **Good:** "Melting and boiling take in energy to overcome the forces between particles."

### 5. A video fit for a classroom

Accurate for the UK curriculum, clear sound, no adverts dressed as content, nothing unsafe for an
11-year-old. Prefer channels made for teaching. A person watches every chapter before it goes live.

> ✗ **Bad:** a reaction video with a few seconds of science in it.
>
> ✓ **Good:** a short explainer from a teaching channel, chaptered by topic.

### 6. The video stays its owner's

A clip file holds a link and your chapter notes. Never download, re-upload or re-host a video.
The channel keeps every right to it; the Atlas plays it from YouTube and credits the channel.

## After you open the pull request

1. **A bot checks it.** atlas-check runs on every pull request and posts what to fix.
2. **A person reads it.** Every card is read and every chapter watched, within five school days.
   You may be asked for changes in the pull request.
3. **It goes live with your name.** Once a week merged items are imported into aitutors.me. Decks
   get their serial numbers, and your handle appears on the item and in the README's Makers list.

Spotted a mistake in an Atlas card that is already live? Use the
[Fix a card](https://github.com/maggielovelace/aitutors-plugin/issues/new?template=fix.yml) form.

## Licence

Everything you add under `atlas/` is published under [CC BY 4.0](LICENSE.md). Anyone may reuse it,
commercially too, as long as they credit the makers. A clip file is ours to license; the video it
points to stays its owner's.
