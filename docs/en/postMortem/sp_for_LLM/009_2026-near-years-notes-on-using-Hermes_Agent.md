---
title: 009-A bit of musing —— 2026 tasting notes on Hermes Agent after more than half a year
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

> This document is the blog author's record of using `Hermes Agent` over the period "from early June 2026 to late December". It covers, but is not limited to, a few configuration pitfalls and some musings brought on by the constant new releases from `Hermes Agent` / `LLM`.
>
> **Applicable project**: AI Agent (Hermes Agent here, though some of the methodology should carry over to other AI agents)  
> **Period covered**: 2026.6.8~2026.12.25  
> **LLM models**:
> *Main model*: Minimax-m3/Kimi-K3/Kimi-K3.1/Deepseek-V4-flash/DeepSeek-V4.1-Flash/Deepseek-V4.1-flash-1017/Deepseek-V4.1-flash-1214  
> *fallback model*: Kimi-K3/Kimi-K3.1/Deepseek-V4-flash/DeepSeek-V4.1-Flash  
> **Main environment**: Tencent Cloud server entry-level instance:  
> *CPU* 2 cores, *memory* 2GB, *system disk* 40gb SSD cloud disk, *traffic package* 200GB/month (3Mbps bandwidth)  
> **OS**: Ubuntu Server 24.04 LTS 64bit

---

## Tasting notes after more than half a year

> The following are some of the author's thoughts.

### Preface

More than half a year has passed since the last [**tasting notes**](./003_think-Initial-notes-on-using-Hermes_Agent.md) entry.

A lot has happened over this half year.

As the various large language models started internalising harness capabilities, or offering more out-of-the-box paths related to the harness, the aforementioned Openclaw and its assorted derivatives have started to fall quiet, and QClaw — which was making quite a splash back in March — formally ceased operations at 2026-12-24 00:00, after giving three months' notice.

On the Hermes Agent side, after more than half a year of use, I've gradually discovered problems in its product design (see the two earlier articles: "its [*problem of bypassing the user and deciding questions the user never defined*](./008_Hermes-Subagent-Context-and-Skill-Library-Gates-report.md)" and "[*the follow-up revision on that issue*](../tiny_tips/2026_12_19.md)"). Even though it keeps getting updates now, those updates still come with plenty of compatibility problems and bugs.

I guess in another six months, as tech keeps developing, things will be completely different again — though whether that's for better or worse is impossible to foresee… Just like I said last time:

> I can't guarantee that this idea will still hold up in five years, or three years, or even maybe six months.
>
> "If you tried to do things with `AI` two years ago, then the direction you took is bound to be completely different from the direction now. And as time goes on, there'll be less and less you have to learn. Put another way, if you didn't learn it before, what you learn now is easier; but if you don't learn it now, then maybe later you really won't need to learn it at all."

But at least at this stage, I still can't predict whether this "not having to learn" is a good thing or a bad thing 😓

### On the Memory we didn't get to last time

In the last [**tasting notes**](./003_think-Initial-notes-on-using-Hermes_Agent.md) I said I'd talk some more about a few things I hadn't had time for — but now, half a year on, some of them have already changed beyond recognition (facepalm). For instance, I no longer use `/reset` and instead use `/new` to open a new session, and since I never send messages while it's running any more, I have no idea whether they still all go into `/queue` and so on.
But then again, on the subject of `memory` settings, there's still plenty we can talk about. As the story went last time:

> "having it change its own `memory` type from `built-in memory` to `holographic memory`"

Specifically:

1. The `built-in memory` above actually refers to the `memory.md` it ships with, and that document is hard-capped at 2200 bytes. So once you go over the limit, the memories end up lost or even tampered with through context compression, in a way the user simply can't accept;
2. Holographic storage (i.e. `holographic memory`) is a local algebraic storage system for AI agents that uses holographic reduced representations (HRR) to encode information, giving you efficient, structured and retrievable long-term memory. Put simply, it records facts in a vector-pointer-like way (internally using `Fact` plus numbered pointers) to string the various memory points into a persistent storage system, and then stores the whole system inside SQLite.

My `Hermes Agent` uses the [hermes-plugin-holographic](https://github.com/itpartypattaya/hermes-plugin-holographic) plugin. The plugin was originally maintained by `Hermes Agent`, and since October 2026 it's been maintained by [itpartypattaya](https://github.com/itpartypattaya).

After the change above, there was a stretch where a bug in a `Hermes Agent` update wiped the relevant settings in its `config` and disconnected the `holographic memory` (details in [**this article**](../deploy/008_HermesAgent_config_silent_shrink.md)), though thankfully it turned out afterwards they'd been added back…

There is one small pain point of this holographic storage worth mentioning: you have to manually tidy and archive it every so often, or the same knowledge easily ends up stored over and over. An example:

::: center
`Hermes Agent` produces some knowledge points through *different practice runs* and writes them into `holographic memory`.
:::
::: center
👇
:::
::: center
These knowledge points may overlap; even if it's *the same knowledge point*, because the descriptions differ it gets *treated as a different knowledge point*.
:::
::: center
👇
:::
::: center
Because `holographic memory` itself has **no self-organising logic** for these knowledge points (i.e. first walking through what's there to see whether something similar was recorded before writing), it's very likely to end up with a bunch of `Fact`s with identical content recorded many times over but different numbers.
:::
::: center
👇
:::
::: center
Between different memories there end up being numerous numbered pointers that **should point to the same knowledge point but actually point to different `Fact`s**.
:::

If I never archive at all, there's no guaranteeing that in another quarter or two my 40 GB won't be filled right up, so I still have to do some archiving every now and then.

### Choosing an LLM: from "whichever is strongest" to "whichever is cheapest"

When these `AI Agent`s first appeared, most `LLM`s on the market hadn't actually internalised the above workflows into a capability yet. Back then, how good `Hermes Agent`'s output was mostly came down to how good the `LLM` was. But as time went on (meaning in barely half a year), the various `LLM` companies' pursuit of `SOTA` for their models started looking like a back-and-forth (kind of like yo-yo racing in F1, I guess). Once these companies' `LLM`s had mostly grasped the capability in question over this stretch, and started to realise the value of `AI Agent`, price instead became the thing individual users — or, to put it smaller, me — most tended to keep an eye on. Suppose LLMs used to only manage 50%, and now they all manage 130% or are even trying to chase 200%; as long as it manages 100% I'm satisfied, so at that point there's no real need to chase the top. Or maybe it's just laziness getting the better of me and I really can't be bothered switching models any more, so I figure: "whichever company it's from, they're all about the same now anyway, so I'll just find a cheap one and stick with it."

### Summary: patched and mended, another year gone

After more than half a year of use, I still can't promise you I've built some grand project or other. My research on it over this period has been far too fragmented; if I really have to name something concentrated, it's only that I used it to build "automated blog translation" and "the generation and delivery pipeline for the daily/monthly AI briefing". It'll still be a long while before we can tell whether these translations and deliveries make any sense, and in the end it might all turn out to be wasted effort — but the process of studying things on a whim, of a sudden idea also creating value, is still far too addictive for me (

## Five months of usage records

> The following is data monitoring from this server for the period from `2026-07-01T09:00:00+08:00` to `2026-12-01T09:00:00+08:00`, including `CPU utilisation monitoring`, `memory usage and memory utilisation monitoring`, `internal bandwidth monitoring` and `public bandwidth monitoring`. For reference only:

### CPU utilisation monitoring

![CPU utilisation monitoring](/blog_assets/postMortem/sp_for_LLM/assets/009-img/01_cpu_utilization.png)

### Memory usage and memory utilisation monitoring

![Memory usage and memory utilisation monitoring](/blog_assets/postMortem/sp_for_LLM/assets/009-img/02_memory_usage_and_utilization.png)

### Internal bandwidth monitoring

![Internal bandwidth monitoring](/blog_assets/postMortem/sp_for_LLM/assets/009-img/03_intranet_bandwidth.png)

### Public bandwidth monitoring

![Public bandwidth monitoring](/blog_assets/postMortem/sp_for_LLM/assets/009-img/04_public_bandwidth.png)

::: important
This article was translated by `Hermes Agent`; the original text can be found at [here](../../../postMortem/sp_for_LLM/009_2026-near-years-notes-on-using-Hermes_Agent.md). The translation is for reference only.
Translation time: 2026-12-26
:::
