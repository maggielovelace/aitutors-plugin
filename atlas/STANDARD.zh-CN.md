# Atlas 制作标准

[English](STANDARD.md) · **简体中文**

这份标准说明一套好的 Atlas 卡组、一条好的 Atlas 短片应该是什么样子。每条规则都配有反例和正例。标 ⚙ 的规则由 `node atlas/tools/atlas-check.mjs` 自动检查，其余由审核人逐张读卡、逐段看片来把关。

本标准只描述**内容本身**，不涉及怎么用它来教。人和 AI 助手都按同一套标准来做。

- [谁可以参与](#谁可以参与)
- [卡组](#卡组)
- [短片](#短片)
- [提交 Pull Request 之后](#提交-pull-request-之后)
- [许可](#许可)

## 谁可以参与

**仅限成年人。**老师、家教、家长，以及任何对某个科目很熟的人。孩子在自己的 aitutors.me 账号里做卡片，别人看不到，也完全不需要用 GitHub。

## 卡组

一套卡组就是一个 JSON 文件，包含 10–20 张闪卡，对应英国课程里的一条知识线：`atlas/decks/<科目>/<slug>.json`。可以从 [`examples/deck.example.json`](examples/deck.example.json) 改起，也可以运行 `node atlas/tools/new.mjs deck <话题编号>` 生成骨架。完整格式见 [`schema/deck.schema.json`](schema/deck.schema.json)。

| 字段 | |
|---|---|
| `kind` | `"deck"` |
| `slug` | 小写英文单词用连字符连起来，同时也是文件名 ⚙ |
| `subjectCode` | `MATH` `ENLA` `ENLI` `BIOL` `CHEM` `PHYS` `HIST` `GEOG` 之一，所在文件夹是它的小写形式 ⚙ |
| `strandKey` | 卡片所属话题的知识线，取自 `atlas/topics/` ⚙ |
| `title` | 学生看到的标题，例如 "Photosynthesis rate and the starch test, Year 8" |
| `yearBand` | 必填：`"7"`、`"8"` 或 `"9"`。每张卡的话题都必须属于这个年级 ⚙ |
| `stage` | 只用于 GCSE 卡组：`"GCSE"`，此时 `yearBand` 可以是 `"10"` 或 `"11"` ⚙ |
| `madeBy` | 你的 GitHub 用户名，不带 `@`：`["your-handle"]` ⚙ |
| `sources` | 可选：你核对过的 BBC Bitesize 或 Oak National Academy 网页（https 链接）⚙ |
| `cards` | 10–20 张卡 ⚙ |

每张卡都有 `front`（正面）、`back`（答案）、`hint`（提示）、`extra`（补充说明）和 `taxonomyNode`（话题编号），大多数卡还要有 `misconception`（常见错误）。`cardType` 可选，默认是 `basic`。

卡片内容用英文写——Atlas 的英文页面只显示英文。

### 1. 一张卡只考一个点 ⚙

一张卡只问一件事。「说出三个……」要拆成三张卡。

> ✗ **反例：**"Name three things a plant needs for photosynthesis."
>
> ✓ **正例：**"What gas do plants take in for photosynthesis?"

检查脚本会拒绝 "Name the four…"、"List the…"、"Give the reactants and the products" 这类正面。如果答案非得用 "and" 才完整，那就是两张卡。

### 2. 提示只缩小范围 ⚙

提示是帮学生找到答案，绝不能把答案说出来。提示和答案之间，不能有任何一个四个字母及以上的相同单词。

> ✗ **反例：**答案 "Carbon dioxide"，提示 "Carbon with two oxygens."
>
> ✓ **正例：**答案 "Carbon dioxide"，提示 "Animals breathe this gas out."

### 3. 每张卡都归到真实话题 ⚙

`taxonomyNode` 填 [`topics/ks3.json`](topics/ks3.json) 或 [`topics/gcse.json`](topics/gcse.json) 里的话题编号。话题必须和卡组的科目、知识线、年级都一致。一套卡组只覆盖一条知识线的**一个年级**：Atlas 上每条知识线都已经有一套混合年级的卡组，所以社区卡组一定要填 `yearBand`。GCSE 卡组填 `"stage": "GCSE"`，`yearBand` 填 `"10"` 或 `"11"`。

> ✗ **反例：**`"taxonomyNode": "photosynthesis"`
>
> ✓ **正例：**`"taxonomyNode": "b15"`（光合作用的限制因素，8 年级）

能的话，从 [`wanted.json`](wanted.json) 或 [WANTED.md](WANTED.md) 里挑话题——那些正是缺口。

### 4. 大多数卡要写常见错误 ⚙

`misconception` 写学生常犯的错，以及为什么错。至少三分之二的卡要有。

> ✗ **反例：**"Students often get this wrong."
>
> ✓ **正例：**"Plants do not take this sugar up from the soil. They make it in their leaves."

### 5. 每张卡都要讲「为什么」 ⚙

`extra` 是答完之后看的内容：补一个原因，或者连到下一个知识点。不要重复答案。最多 700 个字符；其他字段最多 500 个字符。

> ✗ **反例：**答案 "Chlorophyll"，补充 "The answer is chlorophyll."
>
> ✓ **正例：**补充 "It is found in chloroplasts and absorbs mostly red and blue light."

### 6. 选对卡片类型 ⚙

| `cardType` | 适合 | 正面 |
|---|---|---|
| `basic` | 大多数卡：一问一答 | 一个问题 |
| `basic_reversed` | 需要正反都会的配对，比如单词和词义 | 单词 |
| `type_in` | 需要学生打出来的简短、固定答案 | 一个问题 |
| `cloze` | 一句话里挖一个空 | 正好一个 `{{空}}` |
| `cloze_multi` | 一句话里挖 2–4 个空，每个空自动变成一张卡 | 2–4 个 `{{空}}` |

一套卡组里，大部分卡应该是 `basic`。

> ✗ **反例：**`"cardType": "cloze"`，正面 "Photosynthesis makes glucose and oxygen."（没有空）
>
> ✓ **正例：**`"cardType": "cloze"`，正面 "carbon dioxide + water → {{glucose}} + oxygen"

### 7. 用自己的话写

每张卡都自己写。不要照抄课本、复习网站、试卷或评分标准。可以拿 BBC Bitesize 或 Oak National Academy 核对事实，并把这些网页列在 `sources` 里。

> ✗ **反例：**从往年试卷里粘贴过来的题目，连分值都带着。
>
> ✓ **正例：**你自己写的问题，问的是你核对过的事实。

### 8. 内容正确，并且符合英国课程

事实要符合英国课程：KS3 阶段的国家课程，以及主流的 GCSE 考纲。用英式拼写（colour、centre、litre）。检查脚本会提示常见的美式拼写；这只是警告，不会挡住 Pull Request。

> ✗ **反例：**"What color does iodine turn with starch?"
>
> ✓ **正例：**"Which solution turns blue-black when starch is present?"

### 9. 11 岁孩子能放心看 ⚙

不含个人信息：不写真实学生或老师的名字、学校、邮箱或电话。家长不愿意孩子看到的内容一律不要。

> ✗ **反例：**"Ask Mr Patel in room 12 for the answer."
>
> ✓ **正例：**不出现任何人，只讲科学。

### 10. 几条基本规矩 ⚙

- **slug 要新。**不能和官方 Atlas 卡组（[`topics/taken-slugs.json`](topics/taken-slugs.json)）或其他社区卡组重名。
- **同一套卡组里不能有重复的正面。**
- **不要填 `serial`。**编号在合并后由我们添加，任何时候都不要手动改。
- **标题不能重复。**两套社区卡组不能同名。
- **修改已合并的卡组？**只改文字，不改卡：每张卡和它的编号都要留在原位，也不能加卡。新卡请做成一套新卡组。要删卡或调整顺序，请用[修改一张卡](https://github.com/maggielovelace/aitutors-plugin/issues/new?template=fix.yml)表单。
- **不要加别的字段。**检查脚本会拒绝它不认识的字段。

## 短片

一个短片文件指向一个 YouTube 视频，并把它切成若干带时间的片段。每段对应一个话题，写三条要点：`atlas/clips/<科目>/<youtubeId>.json`。可以从 [`examples/clip.example.json`](examples/clip.example.json) 改起，也可以运行 `node atlas/tools/new.mjs clip <youtubeId> --topic <话题编号>`。完整格式见 [`schema/clip.schema.json`](schema/clip.schema.json)。

你不需要做「短片集」，Atlas 会按话题自动把片段分组。

### 1. 一个视频，一个文件 ⚙

文件名就是视频链接里那 11 个字符的编号（`watch?v=hkBrw2fG75U` → `hkBrw2fG75U.json`）。`title`、`channel`、`channelUrl`、`durationSec` 照 YouTube 上的原样填写。如果这个视频已经在 `atlas/clips/` 里了，就在原文件上修改，不要再建一个。

> ✗ **反例：**`atlas/clips/chem/states-of-matter.json`
>
> ✓ **正例：**`atlas/clips/chem/hkBrw2fG75U.json`

### 2. 片段要和视频对得上 ⚙

每段 30 秒到 15 分钟，按顺序排列，不能重叠，也不能超出视频结尾。片段从一个知识点开始的地方切，不要切在半句话中间。

> ✗ **反例：**第一段 0:00–0:20，第二段从 0:10 开始。
>
> ✓ **正例：**0:40–3:32 讲一个话题，3:32–6:10 讲下一个。

### 3. 每段只对应一个话题 ⚙

`topicId` 必须是短片所属科目下的真实话题编号（英国文学的话题放在 `ENLA` 短片里）。同一个视频里，每个话题只切一段。如果一段视频讲了两个话题，就切成两段，或者选它讲得最好的那个。

> ✗ **反例：**`"topicId": "states of matter"`
>
> ✓ **正例：**`"topicId": "c1"`（粒子模型与物质状态）

### 4. 正好三条要点 ⚙

三句简短的话，用你自己的话写：学生看完这一段应该记住什么。不是逐字稿，也不是整个视频的摘要。要点用英文写。

> ✗ **反例：**"In this video we learn about states of matter."
>
> ✓ **正例：**"Melting and boiling take in energy to overcome the forces between particles."

### 5. 适合课堂的视频

内容符合英国课程，声音清楚，不是披着内容外衣的广告，11 岁孩子看也安全。优先选专门做教学的频道。每一段上线前都会有人看完。

> ✗ **反例：**一条只有几秒钟讲科学的反应类视频。
>
> ✓ **正例：**教学频道的一条简短讲解视频，按话题切好片段。

### 6. 视频始终归原作者所有

短片文件里只有一个链接和你写的片段说明。绝不下载、重新上传或转存视频。频道保留对视频的全部权利；Atlas 从 YouTube 播放视频，并注明频道。

## 提交 Pull Request 之后

1. **机器人先检查。**每个 Pull Request 都会跑 atlas-check，并列出需要修改的地方。
2. **再由人审读。**五个上学日内，审核人会逐张读卡、逐段看片。可能会在 Pull Request 里请你修改。
3. **带着你的名字上线。**合并后的内容每周导入一次 aitutors.me。卡组会分配编号，你的 GitHub 用户名会出现在内容页上，也会出现在 README 的「制作者」名单里。

发现已经上线的 Atlas 卡片有错？请用 [修改一张卡](https://github.com/maggielovelace/aitutors-plugin/issues/new?template=fix.yml) 表单告诉我们。

## 许可

你在 `atlas/` 下添加的所有内容都按 [CC BY 4.0](LICENSE.md) 发布。任何人都可以再利用（包括商业用途），只要注明制作者。短片文件本身由我们授权，但它指向的视频仍归原作者所有。
