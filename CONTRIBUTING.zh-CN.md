# 参与制作 Atlas

[English](CONTRIBUTING.md) · **简体中文**

Atlas 是 [aitutors.me/atlas](https://aitutors.me/atlas) 上的免费学习库，有闪卡卡组和视频短片。你可以用自己的 AI 助手往里添加内容：AI 助手做文件，机器人检查，再由人审读，然后带着你的名字上线。

- [开始之前](#开始之前)
- [用 Claude Code](#用-claude-code)
- [用 Codex](#用-codex)
- [手动制作](#手动制作)
- [提交 Pull Request 之后](#提交-pull-request-之后)
- [修改一张卡](#修改一张卡)
- [其他改动](#其他改动)

## 开始之前

- **仅限成年人。**老师、家教、家长，以及任何对某个科目很熟的人。孩子在自己的 aitutors.me 账号里做卡片，别人看不到，也完全不需要用 GitHub。
- **现在开放：**卡组和短片。Jotbook、思维导图和中文翻译以后开放。
- **先选话题：**从 [atlas/WANTED.md](atlas/WANTED.md)（英文）里挑一个。点它的链接会开一个 issue 认领这个话题，免得两个人做同一份。
- **把规则读一遍：**[atlas/STANDARD.zh-CN.md](atlas/STANDARD.zh-CN.md)。不长，每条规则都有例子。
- **你需要：**一个 GitHub 账号、[git](https://git-scm.com)、[Node 18 或更高版本](https://nodejs.org)，以及 [GitHub CLI](https://cli.github.com)（`gh`）。

卡片和要点都用英文写——Atlas 的英文页面只显示英文。

## 用 Claude Code

```bash
claude plugin marketplace add maggielovelace/aitutors-plugin
claude plugin install flashcards@aitutors-me
gh repo fork maggielovelace/aitutors-plugin --clone
cd aitutors-plugin && claude
```

然后说，例如：

> make an Atlas deck: Year 8 biology, photosynthesis

`atlas` 这个 skill 会和你一起选话题、写卡组、反复检查直到通过、给你过目，等你同意后再提交 Pull Request。同意之前请把每张卡都读一遍——上面署的是你的名字。

## 用 Codex

```bash
codex plugin marketplace add https://github.com/maggielovelace/aitutors-plugin
codex plugin add flashcards@aitutors-me
gh repo fork maggielovelace/aitutors-plugin --clone
cd aitutors-plugin && codex
```

然后说：*use the atlas skill to make an Atlas deck: Year 8 biology, photosynthesis*。

## 手动制作

1. Fork 本仓库并克隆你的 fork：`gh repo fork maggielovelace/aitutors-plugin --clone`。
2. 新建分支：`git switch -c atlas/my-deck`。
3. 新建文件。可以从 [`atlas/examples/`](atlas/examples/) 复制一个，也可以用脚本生成骨架：
   ```bash
   node atlas/tools/new.mjs deck b15 --by your-github-handle
   node atlas/tools/new.mjs clip hkBrw2fG75U --topic c1 --by your-github-handle
   ```
   卡组放在 `atlas/decks/<科目>/<slug>.json`，短片放在 `atlas/clips/<科目>/<youtubeId>.json`。
4. 填好内容，然后反复检查，直到最后一行显示 **All clean.**：
   ```bash
   node atlas/tools/atlas-check.mjs --changed
   ```
   `✓` 通过，`!` 警告（不影响提交），`✗` 必须修改。
5. 提交、推送，然后开 Pull Request。模板里要填几行信息和一个简短的检查清单。

一个 Pull Request 只放一份内容。

## 提交 Pull Request 之后

1. **机器人先检查。**一两分钟内会跑完 *Atlas check*。没通过的话，日志里会写明要改什么，改好后推送到同一个分支即可。
2. **再由人审读。**每张卡都会读，每段视频都会看，最多需要五个上学日。可能会在 Pull Request 里请你修改。
3. **合并**，然后进入下一次每周导入 aitutors.me。
4. **带着你的名字上线。**卡组会分配编号，并写回你的文件；短片会进入短片目录，按话题分组。你的 GitHub 用户名会出现在内容页上，也会出现在 README 的「制作者」名单里。

`atlas/` 下的所有内容都按 [CC BY 4.0](atlas/LICENSE.md)（英文）发布。提交 Pull Request 即表示你同意这一点，并确认内容是你自己的作品。

## 修改一张卡

发现已经上线的 Atlas 卡片有错？请用 [修改一张卡](https://github.com/maggielovelace/aitutors-plugin/issues/new?template=fix.yml) 表单，或者点 aitutors.me 卡片上的「提个修改」链接。想让 AI 助手来改，把 issue 编号告诉它就行，`atlas` skill 知道怎么做。

## 其他改动

来自 fork 的 Pull Request 只能改动 `atlas/decks/` 和 `atlas/clips/`，改了别的地方检查就会失败。想改工具、制作标准、README 或 plugin，请先[开一个 issue](https://github.com/maggielovelace/aitutors-plugin/issues/new/choose)。

有问题：[hello@aitutors.me](mailto:hello@aitutors.me)。
