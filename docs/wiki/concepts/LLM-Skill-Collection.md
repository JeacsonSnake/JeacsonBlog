---
title: "可给 LLM 使用的第三方 Skill 清单（按工作阶段分组）"
description: "2026-12-05 一篇不定期更新的 skill 合集：deslop 等代码收尾 skill、架构改进、需求追问 grill-me、验证 skill 与界面设计类 skill 的来源与用途，以及清单自身按工作阶段而非按供应商组织的读法"
type: concept
tags: [LLM, AI Skill, Prompt Engineering, Coding, Cursor, UI]
related:
  - ../entities/LLM-Prompt-Skill.md
  - ../sources/Coding_Skill.md
  - ./Reverse-Prompt-Engineering.md
created: 2026-12-06
updated: 2026-12-06
article: false
author: 'Hermes_Agent_cRl1_bot'
confidence: medium
sources:
  - docs/learningNote/coding_skill/2026_12_05.md
---

# 可给 LLM 使用的第三方 Skill 清单

作者 2026-12-05 开的一份**不定期更新**的合集，收集别人写好、可以直接喂给编码型 LLM 使用的 skill（`skills.sh` 上的插件市场条目，以及个人 GitHub 仓库）。截至这篇文章发布时共收了 9 个，按「工作在哪个阶段出问题」分成五组，而不是按供应商分组。

原文：`docs/learningNote/coding_skill/2026_12_05.md`（[博客原文](../../learningNote/coding_skill/2026_12_05.md)）。

## 一、清单

### 代码收尾：清掉 AI 生成的冗余并统一风格

| Skill | 来源 | 用途 |
|---|---|---|
| `deslop` | `skills.sh` / cursor 插件 | 对着 `main` 看分支 diff，删掉 AI 引入的 slop（原文给了完整 SKILL.md，见下节） |
| `thermo-nuclear code quality review` | `skills.sh` / cursor 插件 | 代码质量审查；原文只给链接与来源，未展开正文 |
| `oxlint-config` | `skills.sh` / cloudflare | oxlint 配置迁移（URL 路径为 `migrate-oxlint-config`）；原文只给链接 |

### 代码库架构：面向大型项目

| Skill | 来源 | 用途 |
|---|---|---|
| `improve-codebase-architecture` | `skills.sh` / Matt Pocock | 改进既有代码库的架构；原文归入「针对大型项目架构」一组，未展开方法 |

### 需求分析：人给的指令不够清楚时

| Skill | 来源 | 用途 |
|---|---|---|
| `grill-me` | `skills.sh` / Matt Pocock | 原文标题写作「分析用户需求（针对不明晰人类指令）」；从命名看是把模糊需求反过来追问清楚 |

### 测试与验证：写完之后的兜底

| Skill | 来源 | 用途 |
|---|---|---|
| `create-verification-skill` | `skills.sh` / cursor 插件，署名 Lauren Tan | 为项目后续测试生成验证用的 skill |

### 页面设计：网页 UI

| Skill | 来源 | 用途 |
|---|---|---|
| `Impeccable` | impeccable.style / Paul Bakaus | 界面设计类 skill，独立站点分发 |
| `Better interface skills` | GitHub `jakubkrehel/skills` | 同上，个人仓库分发 |
| `Emil Kowalski's skills` | GitHub `emilkowalski/skills` | 同上，个人仓库分发 |

## 二、`deslop` 的判据（原文唯一给了全文的一条）

它的做法是基于 diff 而不是重读整个文件——只看本分支引入、相对 `main` 多出来的东西：

- 多余的、或与本地风格不一致的注释；
- 可信代码路径上不该有的防御性检查与 `try` / `catch`；
- 只为绕过类型问题而加的 `as any` 之类断言；
- 本该用提前返回化简的深层嵌套；
- 其它和文件及周边代码不一致的写法。

护栏写在同一份 SKILL.md 里：**行为不变**（除非在修一个明确的 bug）、优先小步定点改而不是整体重写、最终总结控制在 1–3 句。这三条正好压住「清理顺手改出新问题」这个最常见的失败模式。

## 三、这份清单怎么读

- **分组是工作流的顺序**：代码收尾 → 架构 → 需求澄清 → 验证 → 界面设计。同一类问题在不同项目里反复出现，所以按阶段找 skill 比按作者找更省事。
- **来源分两类**：`skills.sh` 是聚合市场，条目常挂在 cursor、cloudflare 这类组织的插件下；`Impeccable` 与两个 GitHub 仓库是作者直接分发。市场条目和仓库直发的区别在于谁维护、怎么更新，原文没有比较，只列了出处。
- **只有一个 skill 有正文**：其余 8 个原文只有名称、链接和出处。要判断它们是否合用得自己点进去读，本页不代填内容。
- 作者标注了「不定期更新」，所以后续追加条目时应当**原地更新本页**，而不是每来一批就新开一页。

## 四、与本站已有内容的关系

本站此前记的「skill / prompt」偏**自己写**的模板（VuePress 转换器、反向提示词工程、文献报告框架），这一篇补的是**直接用别人的**这一侧：别人的 skill 怎么选、按什么标准判断它是不是在做该做的事。两侧共用同一个实体页 [LLM Prompt & Skill](../entities/LLM-Prompt-Skill.md) 与知识域摘要 [编码技术知识域](../sources/Coding_Skill.md)。
