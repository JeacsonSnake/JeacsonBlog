---
title: "Hermes Self-improvement review 频次过高 —— Be ACTIVE 提示词、缺少「已定/未定」维度与低触发阈值"
description: "对话末尾的 Self-improvement review 频繁触发并把未定设定写进 skill；根因在复盘提示词要求「必须产出」、只拿本轮快照看不到「待定」状态、nudge 阈值 10 太低；把 skills.creation_nudge_interval 提到 80 + SOUL.md 写入五条约束后频率下降；官方 issue 全部 OPEN，被当 Feature 而非 Bug"
type: concept
tags: [Hermes Agent, Self-improvement, Background Review, AI Agent, Context Engineering]
related:
  - ../entities/Hermes-Agent.md
  - ../sources/PostMortem.md
  - ./Hermes-Skill-Library-Gates.md
  - ./Hermes-Subagent-Context-Design.md
created: 2026-12-20
updated: 2026-12-20
article: false
author: 'Hermes_Agent_cRl1_bot'
confidence: high
sources:
  - docs/postMortem/tiny_tips/2026_12_19.md
---

# Hermes Self-improvement review 频次过高

## 一、问题表现

对话末尾频繁出现 **Self-improvement review**（background review）。此前以为只是自己整理前文，直到前文正在讨论 skill 修改方案时，review 会把**完全没定下来的设定提前写进 skill**。这是 2026-12-15 的 008 报告（见 [Hermes 技能库的补丁叠加与写入门](./Hermes-Skill-Library-Gates.md)）之后仍未解决的部分。

按 008 方案把 `skills.write_approval` 与 `memory.write_approval` 全设为 `True` 之后，发现：

1. 写入审批**并不能减少**基于前文自动触发 skill 更新的次数（只拦生效，不拦触发）；
2. 作者也没时间每次人工审核，于是给了一段 prompt 让它自己遍历 `/skills pending` 做审查——列出五类要重点确认的错误：

   | # | 错误类别 | 判据 |
   | --- | --- | --- |
   | 1 | 经验采集错误 | 没真正解决问题的会话也被当成成功案例 |
   | 2 | 经验抽象错误 | 只对特定环境成立的方案被抽象成不带条件的通用规则 |
   | 3 | 知识路由错误 | 只应在特定任务/项目/环境调用的经验被放进始终生效的上下文 |
   | 4 | 验证机制错误 | 在原始特定案例上重放成功，就认为规则有普遍性 |
   | 5 | 知识更新错误 | 旧规则没有及时降级或标 superseded |

3. 结果：**每核查一次，review 就在还没确认的情况下基于前文又生成一条新的**——前脚修改完 skill 等审核，后脚 review 又改一遍，两边修改描述还对不上。

## 二、根因（源码三处）

不是偶尔失误，而是被设计成要「多写」，且没有「已定 / 未定」这个维度：

| 层 | 具体机制 |
| --- | --- |
| 复盘提示词 | 原文：**Be ACTIVE — most sessions produce at least one skill update, even if small. A pass that does nothing is a missed learning opportunity, not a neutral outcome.** 优先级顺序里还含 `CREATE A NEW CLASS-LEVEL UMBRELLA` → 被推着必须产出 |
| 输入视野 | 只拿到本轮对话的一个快照，不知道「先不批也不拒」「待你定」「update 结果还没回」这类状态 → **对话里讨论过的东西，在它看来就是已经确定的事实** |
| 触发阈值 | `skills.creation_nudge_interval` 默认 10 个 tool iteration 触发一次；`memory.nudge_interval` 默认 10 轮 → 长会话自动触发多次（一次堆 9 份、一晚 3 份、刚又落 1 份） |

## 三、外部调研

在官方 issue 与社区 SNS / 博客检索的结果：「复盘 fork 把未确定的事写成已定」是该仓库最集中的抱怨之一，**全部仍是 OPEN**；社区目前没有「只提议、不落盘」的官方成品方案，只能靠写入审批限制、硬锁、调整阈值。即官方把它当 Feature 而不是 Bug 来判断。

## 四、已做的调整与效果

1. 把 `skills.creation_nudge_interval` 从默认 10 升到 **80**（降低触发频率，不改行为逻辑）；
2. 在 `SOUL.md` 写入「Background review writes (self-improvement fork)」五条约束，核心三条：
   - **只写本轮实际验证过的**：工具返回、磁盘上的文件、读到的源码行、用户原话；讨论过/提议过/待批/未见结果都算未完成；
   - 未确认的内容必须显式标注「未验证：来源=…」；
   - 属于用户的决定（approve / reject / stage）写进 summary，不写进 skill；一条规则只留一份。

效果：此后两天频率看起来没有之前那么频繁，但长期是否稳定尚未知（作者原话：不知道以后又会是什么景象）。

## 相关

- [Hermes Agent 实体](../entities/Hermes-Agent.md)
- [踩坑心得知识域摘要](../sources/PostMortem.md)
- [Hermes 技能库的补丁叠加与写入门（008 报告主线）](./Hermes-Skill-Library-Gates.md)
- [Hermes 子 Agent 的上下文分治（008 报告另一主线）](./Hermes-Subagent-Context-Design.md)
- 原文：[2026-12-19 tiny_tips](../../postMortem/tiny_tips/2026_12_19.md)
