<a id="top"></a>

<picture>
  <source media="(prefers-color-scheme: dark)" srcset=".github/readme/banner-dark.zh-CN.svg">
  <img src=".github/readme/banner-light.zh-CN.svg" width="100%" alt="AI Tutors · 开放插件 · Atlas 学习库">
</picture>

[![atlas: CC BY 4.0](https://img.shields.io/badge/atlas-CC%20BY%204.0-1f8a5b)](atlas/LICENSE.md)
[![makers](https://img.shields.io/badge/dynamic/json?url=https%3A%2F%2Fraw.githubusercontent.com%2Fmaggielovelace%2Faitutors-plugin%2Fmain%2Fatlas%2Fmakers.json&query=%24.counts.makers&label=makers&color=b4690e)](#makers)
[![PRs welcome](https://img.shields.io/badge/PRs-welcome-1a7f37)](CONTRIBUTING.zh-CN.md)

[English](README.md) · **简体中文**

八位面向英国中学生的 AI 导师，以及 **Atlas**：一个免费学习库，有闪卡、短片和 Jotbook，任何人都能用自己的 AI 助手往里添加内容。

**跳转** · [参与制作](#contribute) · [征集中](#wanted) · [规则](#rules) · [导师](#tutors) · [技能](#skills) · [品牌素材](#brand) · [许可](#licences)

| 我想…… | 去这里 |
|---|---|
| <img src=".github/readme/icons/creators.svg" width="20" height="20" alt=""> 为 Atlas 做卡组或短片 | [参与制作 Atlas](#contribute) |
| <img src=".github/readme/icons/heddy.svg" width="20" height="20" alt=""> 在 Claude、ChatGPT 或 Codex 里使用导师 | [使用 AI 导师](#tutors) |
| <img src=".github/readme/icons/model.svg" width="20" height="20" alt=""> 使用 Heddy 图片、教授模型或 AI 技能 | [技能与品牌素材](#skills) |

<a id="contribute"></a>

## <img src=".github/readme/icons/globe.svg" width="24" height="24" alt=""> 参与制作 Atlas

> **一句话** · 你的 AI 助手做文件，机器人检查，再由人审读，然后带着你的名字上架 [aitutors.me/atlas](https://aitutors.me/zh/atlas)。

### 快速开始

```bash
claude plugin marketplace add maggielovelace/aitutors-plugin
claude plugin install flashcards@aitutors-me
gh repo fork maggielovelace/aitutors-plugin --clone
cd aitutors-plugin && claude
```

然后说：*make an Atlas deck: Year 8 biology, photosynthesis*

<a id="using-codex-instead"></a>
<details>
<summary><b>改用 Codex</b></summary>

```bash
codex plugin marketplace add https://github.com/maggielovelace/aitutors-plugin
codex plugin add flashcards@aitutors-me
```

然后照上面的步骤 fork 并克隆仓库，在文件夹里运行 `codex`。

</details>

<details>
<summary><b>手动制作</b></summary>

从 [`atlas/examples/`](atlas/examples/) 复制一个文件来改，提交 Pull Request 前运行 `node atlas/tools/atlas-check.mjs`。

</details>

<sub>分步说明，以及提交 Pull Request 之后会发生什么：[CONTRIBUTING.zh-CN.md](CONTRIBUTING.zh-CN.md)</sub>

### 你可以做什么

| | | |
|:-:|---|---|
| <img src=".github/readme/icons/decks.svg" width="22" height="22" alt=""> | **卡组** | ✅ 开放 |
| <img src=".github/readme/icons/clips.svg" width="22" height="22" alt=""> | **短片** | ✅ 开放 |
| <img src=".github/readme/icons/jotbooks.svg" width="22" height="22" alt=""> | Jotbook · 思维导图 | 即将开放 |
| <img src=".github/readme/icons/zh.svg" width="22" height="22" alt=""> | 中文翻译 | 即将开放 |
| <img src=".github/readme/icons/board.svg" width="22" height="22" alt=""> | 白板演示 · 3D 积木模型 | 以后 |

<a id="wanted"></a>

### 本周征集

<!-- atlas:wanted:start -->
|  | 话题 | 年级 | 需要 |
|:-:|---|:-:|---|
| <img src=".github/readme/icons/clips.svg" width="20" height="20" alt=""> | [Inverse operations](https://github.com/maggielovelace/aitutors-plugin/issues/new?template=request.yml&topic=m11) | 7 | 短片 |
| <img src=".github/readme/icons/eye.svg" width="20" height="20" alt=""> | [Number, Year 10: counting, powers and roots](https://github.com/maggielovelace/aitutors-plugin/issues/new?template=fix.yml&deck=math-number-y10-counting-powers) | 10 | 审核 |
| <img src=".github/readme/icons/clips.svg" width="20" height="20" alt=""> | [Energy stores & transfers](https://github.com/maggielovelace/aitutors-plugin/issues/new?template=request.yml&topic=p1) | 7 | 短片 |
| <img src=".github/readme/icons/eye.svg" width="20" height="20" alt=""> | [Cells and organisation, Year 10: cell types and structures](https://github.com/maggielovelace/aitutors-plugin/issues/new?template=fix.yml&deck=biol-cells-y10-cell-structure) | 10 | 审核 |
| <img src=".github/readme/icons/clips.svg" width="20" height="20" alt=""> | [Particle model & states](https://github.com/maggielovelace/aitutors-plugin/issues/new?template=request.yml&topic=c1) | 7 | 短片 |

<sub>[全部 700 个征集话题 →](atlas/WANTED.md) · 每周自动更新</sub>
<!-- atlas:wanted:end -->

<a id="rules"></a>

### 规则（简版）

- **一张卡只考一个点。**「说出三个……」要拆成三张。
- **提示只缩小范围。**绝不泄露答案。
- **归到真实话题**，编号见 [`atlas/topics/`](atlas/topics/)。
- **写上常见错误**，大多数卡都要有。
- **用自己的话写。**英国课程，英式拼写。
- **11 岁孩子能放心看。**不含个人信息。

完整规则：[atlas/STANDARD.zh-CN.md](atlas/STANDARD.zh-CN.md)

<a id="makers"></a>

### 制作者

<!-- atlas:makers:start -->
还没有制作者。你的第一份内容通过审核后，名字会出现在这里。
<!-- atlas:makers:end -->

<p align="right"><a href="#top">↑ 回到顶部</a></p>

<a id="tutors"></a>

## <img src=".github/readme/icons/heddy.svg" width="24" height="24" alt=""> 使用 AI 导师

> **一句话** · Mentor 每天先签到，再交给对应的教授。需要 [aitutors.me](https://aitutors.me/zh) 订阅。

<table>
<tr>
<td align="center"><a href="faculty/built/README.zh-CN.md"><img src=".github/readme/tutors/mentor.png" width="72" height="72" alt="Mentor"></a><br><b>Mentor</b><br><sub>状态</sub></td>
<td align="center"><a href="faculty/built/README.zh-CN.md"><img src=".github/readme/tutors/pi.png" width="72" height="72" alt="Pi"></a><br><b>Pi</b><br><sub>数学</sub></td>
<td align="center"><a href="faculty/built/README.zh-CN.md"><img src=".github/readme/tutors/quill.png" width="72" height="72" alt="Quill"></a><br><b>Quill</b><br><sub>英语</sub></td>
<td align="center"><a href="faculty/built/README.zh-CN.md"><img src=".github/readme/tutors/darwin.png" width="72" height="72" alt="Darwin"></a><br><b>Darwin</b><br><sub>生物</sub></td>
<td align="center"><a href="faculty/built/README.zh-CN.md"><img src=".github/readme/tutors/curie.png" width="72" height="72" alt="Curie"></a><br><b>Curie</b><br><sub>化学</sub></td>
<td align="center"><a href="faculty/built/README.zh-CN.md"><img src=".github/readme/tutors/newton.png" width="72" height="72" alt="Newton"></a><br><b>Newton</b><br><sub>物理</sub></td>
<td align="center"><a href="faculty/built/README.zh-CN.md"><img src=".github/readme/tutors/harari.png" width="72" height="72" alt="Harari"></a><br><b>Harari</b><br><sub>历史</sub></td>
<td align="center"><a href="faculty/built/README.zh-CN.md"><img src=".github/readme/tutors/mercator.png" width="72" height="72" alt="Mercator"></a><br><b>Mercator</b><br><sub>地理</sub></td>
</tr>
</table>

↳ [`faculty/built/`](faculty/built/README.zh-CN.md) · 半身像、模型和搭建工具

| 应用 | 怎么添加 |
|---|---|
| **Claude** | 按 [aitutors.me/zh/install](https://aitutors.me/zh/install) 操作 |
| **ChatGPT** | Plugins → Add plugin marketplace → 粘贴本仓库地址：`https://github.com/maggielovelace/aitutors-plugin` |
| **Codex** | `codex plugin marketplace add https://github.com/maggielovelace/aitutors-plugin`，然后 `codex plugin add aitutors@aitutors-me` 和 `codex mcp login aitutors` |

↳ [`INSTALL.zh-CN.md`](INSTALL.zh-CN.md) · 完整安装步骤、中文介绍视频，以及装好之后有什么

<p align="right"><a href="#top">↑ 回到顶部</a></p>

<a id="skills"></a>

## <img src=".github/readme/icons/model.svg" width="24" height="24" alt=""> 技能与品牌素材

> **一句话** · 两个 AI 技能，以及可免费个人使用的品牌素材。

### AI 技能

| | |
|---|---|
| [`flashcards`](flashcards/README.zh-CN.md) | 按我们的格式做卡片和 Atlas 内容，提交 PR 前自动检查 |
| [`heddy-ip`](heddy-ip/README.zh-CN.md) | 生成形象统一的 Heddy 猫头鹰图片、贴纸和短视频 |

<a id="brand"></a>

### 品牌素材

<table>
<tr>
<td colspan="2"><a href="heddy-chrome/README.zh-CN.md"><img src="heddy-chrome/store/screenshots/zh-CN/01-desk-digest.png" width="100%" alt="Watch with Heddy 中文截图"></a><br><b>Heddy Chrome 扩展</b> · 在每个 YouTube 页面加上「和 Heddy 一起看」和「加入我的短片」<br><sub>↳ <a href="heddy-chrome/README.zh-CN.md"><code>heddy-chrome/</code></a></sub></td>
</tr>
<tr>
<td width="50%" valign="top"><a href="faculty/built/README.zh-CN.md"><img src="faculty/built/sheet.jpg" width="100%" alt="积木教授团"></a><br><b>积木教授团</b> · 八位导师，每位 1,400–1,600 块板件，由代码搭建<br><sub>↳ <a href="faculty/built/README.zh-CN.md"><code>faculty/built/</code></a></sub></td>
<td width="50%" valign="top"><a href="heddy-ip/README.zh-CN.md#积木-heddy"><img src=".github/readme/gallery/hero-3q.jpg" width="100%" alt="积木 Heddy"></a><br><b>积木 Heddy</b> · 1,446 个零件，82 页拼装说明<br><sub>↳ <a href="heddy-ip/README.zh-CN.md#积木-heddy"><code>heddy-ip/</code></a></sub></td>
</tr>
<tr>
<td width="50%" valign="top"><a href="heddy-ip/lego/README.zh-CN.md"><img src=".github/readme/gallery/exploded-labelled.jpg" width="100%" alt="积木 Heddy 拆解图"></a><br><b>拆开看结构</b> · 真实积木结构，一块块设计<br><sub>↳ <a href="heddy-ip/lego/README.zh-CN.md"><code>heddy-ip/lego/README.zh-CN.md</code></a></sub></td>
<td width="50%" valign="top"><a href="stickers/README.zh-CN.md"><img src=".github/readme/gallery/stickers-preview.jpg" width="100%" alt="Heddy 贴纸"></a><br><b>Heddy 贴纸</b> · 24 张蜡笔风 iMessage 贴纸<br><sub>↳ <a href="stickers/README.zh-CN.md"><code>stickers/</code></a></sub></td>
</tr>
</table>

<details>
<summary><b>更多 <code>heddy-ip</code> 作品</b></summary>
<br>

<a href="heddy-ip/COOKBOOK.md"><img src=".github/readme/gallery/wave-crayon.jpg" width="150" alt="蜡笔风的 Heddy 在挥手"></a>
<a href="heddy-ip/COOKBOOK.md"><img src=".github/readme/gallery/night-observatory.jpg" width="150" alt="月下的 Heddy"></a>
<a href="heddy-ip/README.zh-CN.md#现成的素材"><img src="heddy-ip/media/gif/heddy-hop.gif" width="150" alt="Heddy 跳跃"></a>
<a href="heddy-ip/README.zh-CN.md#现成的素材"><img src="heddy-ip/media/gif/heddy-wizard-sparkle.gif" width="150" alt="魔法师 Heddy"></a>
<a href="heddy-ip/README.zh-CN.md#现成的素材"><img src="heddy-ip/media/gif/heddy-night-reader.gif" width="150" alt="夜读的 Heddy"></a>

↳ [`heddy-ip/COOKBOOK.md`](heddy-ip/COOKBOOK.md) · 使用教程（英文）

</details>

<p align="right"><a href="#top">↑ 回到顶部</a></p>

<a id="licences"></a>

## <img src=".github/readme/icons/cc.svg" width="24" height="24" alt=""> 许可与帮助

| | |
|---|---|
| `atlas/` | CC BY 4.0 · 需注明制作者（[详情](atlas/LICENSE.md)，英文） |
| `flashcards/` · `heddy-chrome/` | MIT |
| `faculty/` · `stickers/` · `heddy-ip/` | 仅限个人使用，详见各 LICENSE.md 和根目录的 [LICENSE](LICENSE) |

有问题：[hello@aitutors.me](mailto:hello@aitutors.me) · [aitutors.me](https://aitutors.me/zh) · [YouTube](https://www.youtube.com/@aitutorsme)

<p align="right"><a href="#top">↑ 回到顶部</a></p>
