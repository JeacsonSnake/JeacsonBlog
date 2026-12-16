---
title: "Hermes 子 Agent 的上下文分治 —— 父 agent 手写 brief，子 agent 只回摘要"
description: "拆开 delegate_task 的两条信息通道：子 agent fresh conversation、默认不注入 MEMORY/USER、只回 summary（静态 24,000 字节与父剩余窗口 50% 均分的双上限、head+tail 截断）；与 Why We Need Multi-Agents? 的四条对上与三条差异；Codex / OpenCode 的长期层·会话层·任务层对照"
type: concept
tags: [Hermes Agent, Context Engineering, AI Agent, Subagent, Multi-Agent]
related:
  - ../entities/Hermes-Agent.md
  - ../sources/PostMortem.md
  - ./Hermes-Skill-Library-Gates.md
  - ./Hermes-Agent-Cronjob-Setup.md
created: 2026-12-17
updated: 2026-12-17
article: false
author: 'Hermes_Agent_cRl1_bot'
confidence: high
sources:
  - docs/postMortem/sp_for_LLM/008_Hermes-Subagent-Context-and-Skill-Library-Gates-report.md
---

# Hermes 子 Agent 的上下文分治

## 一、核心结论

对 `delegate_task` 而言，准确的说法不是「父 agent 判断后给子 agent 部分上下文」，而是**父 agent 手写一份 brief 传输，而不传整个对话**；子 agent 从零开始执行，只回一份摘要。

> 上下文分发真正的判据不是「谁有权决定给 LLM 派发多少 token」，而是「谁有权决定给 LLM 派发什么**信息**」。Hermes 把这个决定权交给父模型手写的 brief，Codex / OpenCode 则交给用户写的 prompt。

## 二、子 agent 实际收到的

第一条 user 消息只有 `CONTEXT:`（父手写的背景）与 `TASK:`（goal）两段。

| 输入 | 子 agent 是否拿到 | 依据 |
| --- | --- | --- |
| 父对话历史 | 没有 | `spawn.py`：子 agent 是 fresh conversation，父「只看到委派调用与摘要结果」 |
| 任务目标 | 有 | 第一条 user 消息的 `TASK:` 段 |
| 相关背景 | 有，但由父手写 | `CONTEXT:` 段；参数文案写着 each child sees only its own context |
| `MEMORY.md` / `USER.md` | 默认没有 | `skip_memory=not checkpoint_required`；`agent_init.py` 注释写明把这两个文件挡在 prompt 之外 |
| `AGENTS.md` / `CLAUDE.md` | 仅当显式给 workspace | `skip_context_files=True`，按项目注入只在有路径时发生 |

子 agent 的 system prompt 自己写着 "overlong summaries crowd out the parent's context window"，兄弟子 agent 的 system prompt 除 goal 外逐字节相同，因此能互相命中 prompt cache。

## 三、父 agent 实际收到的

| 输出 | 父 agent 是否看到 | 依据 |
| --- | --- | --- |
| 子 agent 的中间工具调用 | 默认看不到 | 只有父主动读 `live_transcript` 才能看到 |
| 子 agent 的推理过程 | 同上 | 同上 |
| 回传内容 | 只有 summary | 存在动态上限 |

**摘要的双上限**：最终生效上限取两者较小值——

- 静态上限 `delegation.max_summary_chars`（默认 24,000 字节）；
- 动态上限 `(父 agent 剩余上下文余量 × 0.5) ÷ 该批次子 agent 数量`。

超出时按 head+tail 窗口截断（保留开头约 75%、结尾约 25%，按行边界对齐），保证初始设定与最终结论（结果、文件变更、遗留问题）都在父上下文里；被截断的原文溢出到 `~/.hermes/cache/delegation/` 并注册为只读缓存，摘要末尾附 `read_file offset=` 指针。

## 四、四条结构性旁路

`skip_memory`、`skip_context_files`、无父历史、无兄弟通信，四件事合起来把「全局一致性」从子 agent 视野里拿掉了。官方在其上加了四条旁路：

1. skills 索引自动可见（`skill_view` 按需展开）；
2. workspace 约定文件自动注入（`AGENTS.md`）；
3. 子 agent 运行中父 agent 可用 `steer` 补充；
4. `live_transcript` 可回读。

这四条都不是「让子 agent 自己判断该看什么」，而是**让父 agent 随时能补充说明**。

## 五、与《Why We Need Multi-Agents?》的异同

对上的地方：

1. **无 agent-to-agent 通信通道** —— 只有父→子 brief、子→父 summary，避开文章嘲讽的全连接通信；
2. **路由不靠 embedding** —— `context` 由父模型用自然语言写，没有检索器、没有相似度打分；
3. **星型拓扑** —— 父是唯一 hub，子之间没有边，O(n) 而非 O(n²)；
4. **摘要回传是有意的带宽压缩** —— 等价于「上下文分片 ≈ 去噪」。

差异（也是代价）：

1. **严格说不是多智能体** —— 子 agent 没有跨任务存活的上下文，按文章的判据属于「调用一个恰好是 Agent 的工具」，于是「给多少上下文」的问题降格为函数参数设计问题；
2. **没有黑板模型** —— Kanban 是任务粒度的 durable task board，不是上下文粒度的共享索引；
3. **brief 质量定义了子 agent 能力的上限** —— 父模型漏写关键 context，子 agent 就是瞎的；没有候选比较、打分，也没有 fork/resume 的路由判断，没有运行时纠错层。

## 六、Codex / OpenCode 的三层拆法

| 层 | 放什么 | Codex | OpenCode |
| --- | --- | --- | --- |
| 长期层 | 跨任务永远成立的事：构建/测试命令、目录约定、禁改生成文件、代码风格 | `AGENTS.md`（全局 → 项目根 → 逐级向下，越近覆盖越远，每次 run 只读一次） | `AGENTS.md`（从 cwd 向上发现 `.opencode` / instructions） |
| 会话层 | 这一次任务的 brief、决策、报错 | 当前 chat | 当前 session |
| 任务层 | 大段日志、探索记录、测试输出 | subagent 线程 | subagent 的子 session |

最容易犯的错：**把任务层写进长期层**（例如往 `AGENTS.md` 里塞「这周在修登录 bug 的排查记录」），等于给以后每个任务都塞入噪声。新会话的开场也不该只写「继续修这个 bug」，而应写一份和 `delegate_task` 同形的 brief：目标、现状（最少证据）、相关位置（路径）、验收标准。

## 相关

- [Hermes Agent 实体](../entities/Hermes-Agent.md)
- [踩坑心得知识域摘要](../sources/PostMortem.md)
- [Hermes 技能库的补丁叠加与写入门（同一篇文章的另一条主线）](./Hermes-Skill-Library-Gates.md)
- [Hermes Agent 部署与 RSS 每日简报 cronjob 配置](./Hermes-Agent-Cronjob-Setup.md)
- 原文：[008 报告](../../postMortem/sp_for_LLM/008_Hermes-Subagent-Context-and-Skill-Library-Gates-report.md)
