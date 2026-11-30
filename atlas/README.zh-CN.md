# Atlas 学习库

[English](README.md) · **简体中文**

Atlas 是 [aitutors.me/atlas](https://aitutors.me/atlas) 上的免费学习库，有闪卡卡组和视频短片。
任何人都可以通过这个文件夹往里添加内容：你的 AI 助手做文件，机器人检查，再由人审读，然后带着你的名字上线。

- **怎么开始：**[CONTRIBUTING.zh-CN.md](../CONTRIBUTING.zh-CN.md)
- **制作标准：**[STANDARD.zh-CN.md](STANDARD.zh-CN.md)
- **正在征集：**[WANTED.md](WANTED.md)（英文）
- **许可：**[CC BY 4.0](LICENSE.md)（英文）

## 现在开放什么

| | 类型 | |
|:-:|---|---|
| <img src="../.github/readme/icons/decks.svg" width="20" height="20" alt=""> | **卡组** | ✅ 开放 |
| <img src="../.github/readme/icons/clips.svg" width="20" height="20" alt=""> | **短片** | ✅ 开放 |
| <img src="../.github/readme/icons/jotbooks.svg" width="20" height="20" alt=""> | Jotbook · 思维导图 | 即将开放 |
| <img src="../.github/readme/icons/zh.svg" width="20" height="20" alt=""> | 中文翻译 | 即将开放 |
| <img src="../.github/readme/icons/board.svg" width="20" height="20" alt=""> | 白板演示 · 3D 积木模型 | 以后 |

## 文件夹里有什么

| 路径 | 是什么 | 谁来写 |
|---|---|---|
| `decks/<科目>/<slug>.json` | 一套社区卡组 | 你 |
| `clips/<科目>/<youtubeId>.json` | 一个切好片段的视频 | 你 |
| `examples/` | 一套卡组和一条短片，能通过全部检查；复制一个改起 | 我们 |
| `schema/` | 每种内容的 JSON Schema | 我们 |
| `topics/ks3.json`、`topics/gcse.json` | 全部话题编号：科目、知识线、年级、名称 | 自动生成 |
| `topics/taken-slugs.json` | 官方 Atlas 已经用掉的 slug | 自动生成 |
| `wanted.json`、`WANTED.md` | 需要卡组、短片或审核的话题 | 每周生成 |
| `makers.json` | 所有有内容上线的制作者 | 每周生成 |
| `tools/` | 检查脚本和小工具（Node 18+，无需安装依赖） | 我们 |

## 小工具

```bash
node atlas/tools/atlas-check.mjs atlas/decks/biol/my-deck.json   # 检查一个文件
node atlas/tools/atlas-check.mjs --changed                       # 检查你改过的文件
node atlas/tools/new.mjs deck b15                                # 在话题 b15 上新建卡组
node atlas/tools/new.mjs clip hkBrw2fG75U --topic c1             # 新建短片
```

`✓` 通过，`!` 警告（不影响提交），`✗` 必须修改。

## 内容会去哪里

每周一次，已合并的内容会导入 aitutors.me。卡组会分配编号，并写回这里的文件；短片会进入短片目录，按话题分组。
你的 GitHub 用户名会出现在内容页和「制作者」名单里。
