# Heddy IP —— 品牌插画、素材与积木 Heddy

[English](README.md) · **简体中文**

这个文件夹里有 **`heddy-ip`** agent skill、一套起步素材库，以及**积木 Heddy**。

- [`heddy-ip` skill](#heddy-ip-skill)
- [现成的素材](#现成的素材)
- [安装 skill](#安装-skill)
- [积木 Heddy](#积木-heddy)

## `heddy-ip` skill

生成 **Heddy**——aitutors.me 的雪鸮吉祥物——的品牌图片、透明贴纸和短视频，并且始终保持角色身份一致
（锁定的角色 DNA、冻结的参考图、提示词模板，以及一套带修复规则的 QA 检查）。生成图片需要 `GEMINI_API_KEY`。
使用手册：[`COOKBOOK.md`](COOKBOOK.md)（英文）。

无论换什么动作、场景或画法，都是同一只猫头鹰：不对称的琥珀色眼睛（左眼更大）、
小小的琥珀色菱形喙、绿色星徽、头顶的绒毛。这份一致性本身就是产品——
这个 skill 存在的意义，就是让「画着画着变成另一只鸟」不可能发生。

| | |
|:---:|:---:|
| ![Heddy 在树枝上挥手](samples/wave-crayon.jpg) | ![月下的 Heddy](samples/night-observatory.jpg) |
| *社交配图——蜡笔绘本画风* | *夜景——同一套 DNA，深色背景规则* |

### 能用来做什么

- **博客与文章配图**——把文章交给它：它会找出最值得配图的 3–6 个观点，先给分镜清单，
  再一张一张生成，让 Heddy「演出」每个概念，而不是站在旁边当装饰。
- **社交媒体图片**——动态图（1:1 / 4:5）、故事和短视频封面（9:16，含安全区）、
  OG 卡片（16:9）、X 横幅——各平台的尺寸规则都写在 skill 里。
- **透明贴纸**——各种姿势的 Heddy 透明 PNG，可以贴到截图、封面和幻灯片上
  （`--cutout` 会自动把背景抠成透明）。
- **表情与姿势图鉴**——三种状态（rest / focus / ready）、安静的庆祝动作、
  以及全部服装配件，做成带标注的网格图：

  ![Heddy 表情图鉴——状态与庆祝](skills/heddy-ip/assets/heddy-storybook/expressions.jpg)

  ![Heddy 姿势图鉴](skills/heddy-ip/assets/heddy-storybook/poses.jpg)

- **短视频**——按 10 秒一段的旁白节奏生成（先配音、每段一张风格基准图、
  每段过一遍角色一致性检查），最后在剪辑里合成。
- **身份修复**——一张图只错了一个特征（喙画弯了、两眼画一样大），
  就只改那一处，绝不重新设计角色。

每次生成都以冻结的身份基准图
（[`reference.jpg`](skills/heddy-ip/assets/heddy-storybook/reference.jpg)）为条件；
每次交付都要过 QA 清单：先看这张图讲没讲清那一个观点，再逐项核对身份特征，最后检查结构。

## 现成的素材

[`media/`](media/) 里带了一套起步素材库：循环 GIF（按运动 DNA
生成的动画 + 短片剪辑）、各种状态与穿搭的独立 SVG、试播短片及其分段 MP4，
以及四张画风方向样张。完整的 369 个文件素材库存放在团队共享的 Drive 文件夹里。

| | | |
|:---:|:---:|:---:|
| ![Heddy 跳跃](media/gif/heddy-hop.gif) | ![雪中的 Heddy](media/gif/heddy-winter-snow.gif) | ![夜读的 Heddy](media/gif/heddy-night-reader.gif) |
| *跳跃（运动 DNA）* | *冬日飘雪* | *夜读* |

## 安装 skill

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

Hermes 第一次加载时会提示您输入 `GEMINI_API_KEY`
（SKILL.md 通过 `required_environment_variables` 声明了它）。

### OpenClaw / Pi / 任何支持 SKILL.md 的 agent

skill 本身就是一个独立文件夹——`heddy-ip/skills/heddy-ip/`
（SKILL.md + 参考文档 + 冻结的参考图 + 一个纯标准库的 Python 生成脚本）。
拷到 agent 的 skills 目录即可；OpenClaw 的元数据（emoji、`requires.bins`）
写在 SKILL.md 的 frontmatter 里，任何能读 SKILL.md 的 agent 都能直接用。

> **角色版权说明：**Heddy 角色本身、角色 DNA 和参考图都是 aitutors.me 的品牌资产。
> 公开这个 skill 是为了让**替 aitutors.me 工作**的 agent 能产出品牌素材——
> 不代表授权把这个角色用在其他产品上。详见 [LICENSE](../LICENSE)。

## 积木 Heddy

![积木 Heddy](lego/renders/hero-3q.png)

把 Heddy 做成一件真的能拼出来的积木桌面雕塑：**1,446 块真实积木零件**，高 217 mm，约
1.5 kg。模型由代码从 `heddy-ip` 的产品几何直接生成，保留 Heddy 的全部身份锚点：左大右小的
琥珀色眼睛、菱形小嘴、一撮呆毛、绿色八角星徽章。它不是长得像积木的 CGI：9 项工程校验全部
通过，包括无零件穿插、无悬空零件、可按步骤拼装也可拆回、重心落在双脚之内（倾斜超过 16.7°
才会倒）、上半身可在隐藏转盘上转动 ±20°。

- **模型**：[`lego/model/heddy.ldr`](lego/model/heddy.ldr)（可用 Studio、LDCad、LeoCAD 打开），
  零件清单 [`bom.csv`](lego/model/bom.csv)，校验报告 [`validation.md`](lego/model/validation.md)
- **拼装说明书**：82 页 PDF，148 步 ——
  [`heddy-lego-instructions.pdf`](lego/instructions/heddy-lego-instructions.pdf)
- **视频**：45 秒 4K 主片、29.7 秒 9:16 竖版、8 秒角色片头 ——
  [`lego/video/`](lego/video/)
- **设计说明**（角色分析、配色映射、工程取舍、已声明的偏差）：
  [`lego/README.zh-CN.md`](lego/README.zh-CN.md)

![积木 Heddy 拆解图](lego/renders/exploded-labelled.png)

零件几何来自 LDraw.org 零件库（CC BY 4.0），字体为 Bricolage Grotesque 与 IBM Plex Sans（OFL）。
商标说明见根目录的 [LICENSE](../LICENSE)。
