---
title: 009-一点思索 —— 2026 Hermes Agent 大半年食用小记
date: 2026-12-25
icon: "balance"
category: AI Agent
tag:
  - AI Agent
  - LLM Q&A
  - LLM prompt
  - Reverse Prompt Engineering
  - Multimodal AI

---

> 本文档为编博客作者从 “2026年6月上旬开始至12月下旬” 这一段时间内使用 `Hermes Agent` 的一些记录。包括但不限于一些配置的踩坑记录、由 `Hermes Agent` / `LLM` 的不断推陈出新所获得的一些迷思等
>
> **适用项目**: AI Agent (此处指 Hermes Agent，但一些方法论应该可以适用于其他的 AI Agent)  
> **对应时间段**: 2026.6.8~2026.12.25  
> **LLM 模型**:
> *主使用模型*：Minimax-m3/Kimi-K3/Kimi-K3.1/Deepseek-V4-flash/DeepSeek-V4.1-Flash/Deepseek-V4.1-flash-1017/Deepseek-V4.1-flash-1214  
> *fallback模型*：Kimi-K3/Kimi-K3.1/Deepseek-V4-flash/DeepSeek-V4.1-Flash  
> **主要环境**: 腾讯云服务器入门型实例：  
> *CPU* 2核，*内存* 2GB，*系统盘* SSD云硬盘40gb，*流量包* 200GB/月 (带宽3Mbps)  
> **操作系统**: Ubuntu Server 24.04 LTS 64bit

---

## 大半年食用心得

> 以下为作者的一些想法。

### 前言

距离上次的[**使用心得**](./003_think-Initial-notes-on-using-Hermes_Agent.md)记录时间已经过去了大半年。

在这半年期间，很多事情发生了变化。

随着各种大语言模型开始内化 harness 能力，或者提供更多与 harness 相关的开箱即用路径之后，之前所说的 Openclaw 及其各种各样的衍生体已经开始归于沉寂，三月份搞得风生水起的 QClaw 在提前三个月公告之后也已经于 2026-12-24 00:00 正式停止运营。

而 Hermes Agent 这边，经过这大半年的使用，我也逐渐发现其产品设计上所存在的相关问题（见之前描述的“其[*存在绕过用户决定用户未界定问题*](./008_Hermes-Subagent-Context-and-Skill-Library-Gates-report.md)”以及“[*关于该问题后续的修订*](../tiny_tips/2026_12_19.md)”两篇文章）。即便它现在一直在更新，但是这些更新依然存在诸多兼容性问题和 bug。

我猜可能再过个六个月，随着科技的继续发展，状况又会与现在完全不同，但是是好是坏就完全无法预见了…… 就像我上次说的：

> 我没办法保证说这一个思路在五年后，三年后，甚至可能六个月后，还适不适用
>
> “如果你在两年前尝试用 `AI` 做事儿，那你所做的方向和现在的方向必然是完全不同的。并且随着时间的推移，你要学的东西会越来越少。换句话说，如果你之前不学，那你现在学的就越轻松；但是如果你现在不学，那可能以后就真不用学了。”

但是至少现阶段，我还无法预测这个“不用学”是好的还是坏的就是了😓

### 关于之前没聊的 Memory

在上次的[**使用心得**](./003_think-Initial-notes-on-using-Hermes_Agent.md)里我说会再聊聊一些没来得及聊的东西，不过在过了半年的现在，里面的有些东西也已经物是人非（扶额）。例如我现在已经不再使用 `/reset` 而是使用 `/new` 开新的 session、因为再也没再它运行时发送消息所以完全不清楚其现在会不会再统一放到 `/queue` 里面等等。
但是话又说回来，关于 `memory` 相关的设定，咱们还是能聊一聊的。上回书说到：

> “让他自己把自己的 `memory` 类型从 `built-in memory` 改成了 `holographic memory`”

具体而言：

1. 上述的 `built-in memory` 实际指的是其自身自带的 `memory.md`，该文档强制限制最大只有 2200 字节。因此一旦超出限制，记忆就会因为上下文压缩而出现令用户无法接受的丢失甚至篡改；
2. 全息存储（即 `holographic memory`）是一种面向人工智能代理的局部代数存储系统，它利用全息简化表示（HRR）对信息进行编码，从而实现高效、结构化且可检索的长期记忆。简单而言，它是通过类似向量指针记录事实的方式（在内部会使用 `Fact` 以及编号指针的方式对应），把各种记忆点串联成一个持久化的存储系统，然后把整个系统存储在SQLite里面。

我的 `Hermes Agent` 使用的是 [hermes-plugin-holographic](https://github.com/itpartypattaya/hermes-plugin-holographic) 这个插件。这个插件原本是由 `Hermes Agent` 维护，2026 年 10 月起由 [itpartypattaya](https://github.com/itpartypattaya) 进行维护。

我在上述修改之后，中间出现过因为 `Hermes Agent` 自身更新出现Bug，导致其 `config` 内相关设定全丢、`holographic memory`断联的情况（具体可见[**这篇文章**](../deploy/008_HermesAgent_config_silent_shrink.md)所述详情），不过幸好后面发现重新加回来了……

本身这种全息存储有一个小痛点需要被提及。就是你必须要不定时的手动地对它进行整理归档，不然很容易出现同一知识复用多次存放的情况。举一个例子：

::: center
`Hermes Agent` 经由*不同的实践*产生一些知识点并写入 `holographic memory`。
:::
::: center
👇
:::
::: center
这些知识点可能存在相同的地方，即便其是*同一个知识点*，但是由于描述不尽相同也*被当作了不同的知识点*。
:::
::: center
👇
:::
::: center
由于 `holographic memory` 其自身针对这些知识点 **没有自整理逻辑**（就是先遍历看一下之前有无记述过类似的事情再进行记录），很大概率会出现一些记了很多遍内容相同，但是序号不一的 `Fact` 。
:::
::: center
👇
:::
::: center
出现不同的记忆之间，存在众多**原本应该指向同一个知识点，但是实际指向不同 `Fact`**的编号指针。
:::

如果完全不归档，保不济再过个一两季度，我那 40 GB 就会被用爆了，所以还是得时不时做下归档。

### LLM 的选择：从“哪个厉害用哪个”到“哪个便宜用哪个”

最开始这些 `AI Agent` 出现的时候，市面上大多数的 `LLM` 实际还未将上述的流程内化为相关能力。这个时候 `Hermes Agent` 的输出好坏，大部分由 `LLM` 的优秀程度决定。但是随着时代发展（指短短不到半年），各家 `LLM` 公司针对其旗下 `LLM` 的 `SOTA` 追求已经开始呈现你来我往的情况了（类似F1赛车搞 yo-yo racing 吧大概）。当这些公司旗下的 `LLM` 在这段时间内已经多数掌握了相关能力，开始意识到 `AI Agent` 价值的时候，价格反而成为了个人用户，或者往小了说，我，最倾向于关注的方面。假设以前的 LLM 只能做到 50%，现在都能做到 130% ，甚至已经尝试追求 200% 的时候，我只要它能做到 100% 就已经符合要求，那么这时候也就没有太大必要冲顶了。也可能是因为我惰性上脑，实在不想再切换模型了，于是就想着说，“反正现在用哪家的其实都差不多，那我找个便宜的一直用就好了。”

### 总结：缝缝补补又是一年

经过大半年的使用之后，我依然没有办法打包票我说做了一个什么什么样的大工程。这段期间我针对其的相关研究实在是太过于零散，硬要说出集中的点，也仅有用它实现了“博客的自动化翻译”以及“每日/每月 AI 简报的生成及投递的流程”这几类。虽然还有很长的一段时间才能证明到底这些翻译和投递合不合理，甚至乎可能到最后所有的事情都是无用功，但是心血来潮以研究事物、突发奇想亦创造价值的过程对我而言还是太具有成瘾性了（

## 五个月的使用记录

> 以下为从`2026-07-01T09:00:00+08:00`至 `2026-12-01T09:00:00+08:00` 时间段内，使用该服务器的数据监控，包括 `CPU 利用率监控`、`内存使用量与内存利用率监控`、`内网带宽监控` 和 `公网带宽监控`。仅作参考:

### CPU 利用率监控

![CPU 利用率监控](/blog_assets/postMortem/sp_for_LLM/assets/009-img/01_cpu_utilization.png)

### 内存使用量与内存利用率监控

![内存使用量与内存利用率监控](/blog_assets/postMortem/sp_for_LLM/assets/009-img/02_memory_usage_and_utilization.png)

### 内网带宽监控

![内网带宽监控](/blog_assets/postMortem/sp_for_LLM/assets/009-img/03_intranet_bandwidth.png)

### 公网带宽监控

![公网带宽监控](/blog_assets/postMortem/sp_for_LLM/assets/009-img/04_public_bandwidth.png)
