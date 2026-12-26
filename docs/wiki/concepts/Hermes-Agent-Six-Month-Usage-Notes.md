---
title: "Hermes Agent 大半年食用小记 —— Memory 两层取舍、模型选型从「能力」到「成本」与半年产出"
description: "作者 2026.6.8–2026.12.25 使用 Hermes Agent 的阶段性回顾：built-in memory 2200 字节硬上限 vs holographic memory（HRR + Fact 编号指针 + SQLite，去重全靠手工归档）；LLM 选型从挑最强转到挑最便宜；半年落地产出只有博客英译与每日简报；附五个月 VPS 资源监控"
type: concept
tags: [Hermes Agent, AI Agent, Memory, Holographic Memory, LLM 选型]
related:
  - ../entities/Hermes-Agent.md
  - ../sources/PostMortem.md
  - ./Hermes-Agent-Cronjob-Setup.md
  - ./Hermes-Config-Silent-Shrink-Fail-Open-Diff-Write.md
  - ./Hermes-Subagent-Context-Design.md
  - ./Hermes-Self-Improvement-Review-Frequency.md
created: 2026-12-26
updated: 2026-12-26
article: false
author: 'Hermes_Agent_cRl1_bot'
confidence: high
sources:
  - docs/postMortem/sp_for_LLM/009_2026-near-years-notes-on-using-Hermes_Agent.md
---

# Hermes Agent 大半年食用小记（2026.6.8 – 2026.12.25）

作者对 [003 初版使用心得](../../postMortem/sp_for_LLM/003_think-Initial-notes-on-using-Hermes_Agent.md) 的续篇：同一台腾讯云入门型实例（2 核 / 2 GB 内存 / 40 GB 系统盘 / 200 GB 月流量、3 Mbps 带宽，Ubuntu 24.04 LTS）上的大半年使用记录。主用模型横跨 MiniMax-M3、Kimi-K3 / K3.1、DeepSeek-V4-flash 与 V4.1-flash 系列，fallback 同为一组。

## 一、生态位变化：harness 能力被内化

- 各家 LLM 开始**内化 harness 能力**或提供开箱即用的 harness 路径之后，`Openclaw` 及其衍生体归于沉寂；`QClaw` 在提前三个月公告后于 2026-12-24 00:00 正式停止运营。
- Hermes Agent 侧：更新频繁，但作者认为其产品设计上仍有问题（「绕过用户决定用户未界定的问题」，见 [008 报告对应的概念页](./Hermes-Subagent-Context-Design.md)与 [Self-improvement review 频次](./Hermes-Self-Improvement-Review-Frequency.md)），且存在兼容性问题和 bug。
- 作者的判断：半年后状况会再次不同，但好坏不可预见。

## 二、Memory 两层：built-in 2200 字节 vs holographic memory

上次提到「让它自己把 `memory` 从 built-in 改成 holographic」，这篇给出两者的具体差别：

| 层 | 机制 | 代价 |
| --- | --- | --- |
| built-in memory | 自带的 `memory.md` | **硬上限 2200 字节**；一旦超出限制，记忆会因上下文压缩出现用户无法接受的丢失甚至篡改 |
| holographic memory | 面向 AI Agent 的局部代数存储：用全息简化表示（HRR）编码，以 `Fact` + 编号指针把记忆点串成持久化系统，整体存在 SQLite | 无字符上限，但需要人工归档（见下） |

- 插件：[hermes-plugin-holographic](https://github.com/itpartypattaya/hermes-plugin-holographic)（原由 Hermes Agent 维护，2026 年 10 月起由 itpartypattaya 维护）。
- 它曾经因 Hermes Agent 自身更新的 Bug 导致 config 相关设定全丢、holographic memory 断联（[部署侧记录](./Hermes-Config-Silent-Shrink-Fail-Open-Diff-Write.md)），后来重新加回来了。
- **归档痛点**：holographic memory 对知识点**没有自整理逻辑**（不会先遍历查重再记录），同一知识点经不同实践写成多条「内容相同、序号不一」的 Fact，于是多个编号指针本应指向同一知识点却指向不同 Fact。不手动定期归档，按作者的估算 40 GB 磁盘可能在一两个季度内被用满。

## 三、LLM 选型：从「哪个厉害用哪个」到「哪个便宜用哪个」

- 早期各家 LLM 还没内化 harness 流程时，Hermes Agent 的输出好坏主要取决于模型强弱。
- 短短半年内各家的 SOTA 追求变成你来我往（作者比作 F1 的 yo-yo racing）——当大家都能做到 130%、开始追求 200% 时，作者只要 100% 就够，没必要冲顶。
- 「也可能是我惰性上脑，实在不想再切换模型了」→ 结论：找个便宜的一直用。

## 四、半年产出：缝缝补补又是一年

- 没有可打包票的大工程，研究很零散；集中的产出只有两类：**博客的自动化翻译**，以及**每日 / 每月 AI 简报的生成及投递流程**。
- 这些翻译和投递是否合理还需要很长时间验证，甚至可能都是无用功；但「心血来潮研究事物、突发奇想亦创造价值」的过程本身对作者有瘾。

## 五、五个月的服务器监控（2026-07-01 → 2026-12-01）

附四张监控图，仅作参考：CPU 利用率、内存使用量与内存利用率、内网带宽、公网带宽（图存于原文 `blog_assets/postMortem/sp_for_LLM/assets/009-img/`）。
