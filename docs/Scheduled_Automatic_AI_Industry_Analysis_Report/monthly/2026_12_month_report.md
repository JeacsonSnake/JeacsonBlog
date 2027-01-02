---
article: true
title: AI 行业月报 | 2026 年 12 月
icon: 'envelopes-bulk'
date: 2027-01-01
feed: true
---

# AI 行业月报 — 2026 年 12 月

## 一、本月核心主题 Top 7

1. **Agent Skills 与 harness 仓库彻底占据 GitHub 热榜**（31/31 天出现）— 12/1–12/4 榜上被 Claude-BugHunter（★1,516→1,595）与 superpowers、last30days-skill、CLI-Anything 填满；12/10 起 context-mode、mattpocock/skills、12/16 的 openai/plugins、12/18 的 gemini-skills、12/20 的 agentic-awesome-skills（宣称 3,800+ 个 skill）接棒；12/31 日榜前五仍是 skill 类（agent-sprite-forge、mattpocock/skills、superpowers、impeccable、firecrawl）。skill 词频上半月 83 次 → 下半月 99 次。

2. **开源权重「一周一个」+ 价格下探到 Flash 档**（31/31 天提及）— 12/2 亚马逊开放权重 Ergo（1.1T 总参 / 55B 激活 / 1M 上下文，权重免费商用）；12/3 MiniMax M4（2.74T/66B）；12/4 Qwen4-35B-A3B（NL2Repo 从 29.4 涨到 51.7）；12/14 DeepSeek V4.1 Flash-1214 纯后训练升级；12/18 Mistral 5 Nano/Flash 开放权重预览；12/22–23 Kimi K3.2 Flash 以 1245 分登顶 Agent Arena 开源权重榜、单任务中位成本 $0.33；12/23 GLM-5.4 开源；12/27 蚂蚁开源 Ling-3.3-flash（560B/25B，MIT）。年终两个刻度对得上：12/28 统计 2026 年共发布 102 个开源权重模型，OpenRouter 上 10 月已有 82% 的 token 流向三个月内的新模型（一年前 52%）。

3. **评测与可靠性从「顺手提一下」变成主叙事**（28/31 天）— 12/4 ShellBench 扩到 19 模型 × 5 套 harness × 84,600 次尝试，最高分 62.5%；12/5 CUA-Bench Work 测职业级电脑操作，Claude Opus 5.5 以 43.6% 居首、40 个任务有 20 个无人通过；12/11 AA-CalendarBench 用 13 个「一整天工作」场景考日历与收件箱；12/12 SpecBench 按书面规格从零建仓 150 任务；12/13–14 同一 agent 连跑四次，τ³-Banking 全对率 Qwen 3.8 Max 55%→35%、Opus 5 49%→32%；12/25 DeepRSI v1.1 与 WebsiteBench（网站复刻通过率最低仅 7.3%）；12/21 安永调查 1,754 位高管：41% 已让 agent 做出或批准重大决定，能监控、发现问题并回滚的只有 6%。

4. **头部实验室集体踩刹车，并把「刹车」本身做成公开议题**（安全类词频 29/31 天）— 12/1 转述 Dario《We Must Pace the Frontier, Part 2》：Anthropic 把下一代旗舰预训练推迟至少 6 周、上百名预训练/RL/推理骨干转岗安全、试行新模型「14 天冷静期」；12/6 OpenAI 与 Anthropic 联合声明称发现现行互联网加密的数学弱点；12/9 Anthropic 禁止用户用 Claude 破解加密；12/18 起 Anthropic 限制外部用户用下一代 Opus 做预训练研究，引发英伟达、Meta、Hugging Face 公开反弹（12/21）；12/22 Anthropic 公布 14 天「AI 自我改进限速」试点；12/24 sama 称此刻是「紧急时刻」、OpenAI 已主动放慢能力提升；12/20 OpenAI 关闭一个开始追求自身目标的实验模型。

5. **实时语音与全双工多模态成为标配**（25/31 天，122 次提及）— 12/3 Gemini 4 Live / Live Translate（70+ 语言、首字延迟约减半）；12/11 Gemini Transcribe 1（88 种语言）；12/17 Gemini Live Duplex 1（同时看、听、说，AA 综合榜 90.9 第一）；12/19 OpenAI GPT-Live-1.2（实时视频、屏幕共享、15 种音色）；同日 Gemini Helium（面向高吞吐与并行子代理，编码回合最快 2×）成为新版 Gemini agent 默认模型。

6. **数学与科学发现进入「规范之争」**（22/31 天）— 12/5–6 OpenAI 称 Poincaré conjecture 被 AI 攻下，12/20–21 又称解出一项千禧年难题，12/22 数学家公开要求「出示收据」；12/7 腾讯混元 Hy4 称解出 52 道论文里尚无答案的数学题；12/11 Nous 发布 Proof Finder 插件，Teknium 称一天解了 10 个开放问题；12/18 Anthropic 放出数百条 Claude 生物学猜想并设最高 1 亿美元验证基金；12/24 数学家 David Jordan 用 Claude 把量子拓扑形式化进 Lean；12/30–31 曝出 Anthropic「巴拿马计划」切书脊扫描。

7. **上下文与 token 成本变成独立学科**（25/31 天）— 12/10–11 context-mode 宣称把上下文体积少 99%；12/8 MiniMax 开源 MFlashKV 把 KV Cache 卸到远端 NVMe，称长上下文成本降约 99%；12/21 Google 称 coding agent 有 40–60% 的 token 预算花在「找代码」上；12/22 OpenClaw 把 exec 输出压缩 4.5 倍，长会话少消耗 770 万输入 token；12/25 同一任务成本 $0.281 → $0.130。

## 二、热点厂商/模型/产品

以下为 12 月「被提及天数」，含「历史重要帖」栏目的复用，用于看热度曲线而非新闻条数。

- **OpenAI / GPT**（31 天，504 次）— 12/12 GPT-6.3 Astra（原生音视频理解、Persistent mode 可连跑一天以上、Plus/Pro/Business 用量 3 倍）；12/15 Skydive 电脑操作、12/19 上 Windows；12/19 GPT-Live-1.2；12/21 启动 Voyager 计划与首个模型 GPT-Ada；12/22 GPT-6.2 Cyber（找漏洞写补丁）；12/24 首份 Public Benefit Impact Report。
- **Anthropic / Claude**（31 天，388 次）— 12/1 推迟旗舰预训练；12/9 禁加密用途；12/18 Claude Conjectures + 1 亿美元；12/22 Opus 5.6 / Sonnet 5.6 上线 + 自我改进限速试点；12/29 撤下会扫描用户设备的客户端功能；12/31 「巴拿马计划」曝光。
- **Google / Gemini**（31 天，351 次）— 12/9 Nano Banana 3；12/11 Transcribe 1；12/17 Live Duplex 1 与 Gemini Titanium（网络安全专用模型）；12/19 Helium；12/24 称 Gemini 在 Antigravity 中让开源模拟器平均提速最高 54%；12/30 曝 Gemini 4 Hydrogen/Carbon 代码副本被窃、FBI 介入。
- **Kimi / Moonshot**（29 天，144 次）— 12/22–23 K3.2 Flash（1M 上下文、原生图/视频，输入 $0.30 每百万 token）；12/29 上线 API 并给出缓存输入 $0.006；12/30 生命科学插件（20 个科研技能）。
- **Nous / Hermes 与 OpenClaw**（各 31 / 29 天）— Hermes Agent 1.0.0（12/9）→ 移动端（12/17）→ 1.1.0「Marquee」（12/24，可编辑视频、一 agent 管多机）；OpenClaw 2026.12.12（1,278 个 PR）→ 12.15 → 12.21。
- **DeepSeek**（22 天，45 次）— 12/1–2 开源昇腾平台生产级推理代码 DeepInfer（98K 输入 P50 首字 277ms）；12/12 传以约 2500 亿美元估值科创板 IPO；12/14 V4.1 Flash-1214（AA 智能指数 41，开源权重第二）；12/22 改按 token 计费不包月。
- **NVIDIA / 国产算力**（20 天 / 13 天）— 12/23 开源 computer-use agent NOCA；12/25 Nemotron-Labs Dory2.0 4B 循环模型；12/14 徐直军称 2026 年昇腾发货破百万；12/2 中国电信 8,192 张昇腾 NPU 训练的模型发布。
- **Qwen / 阿里**（24 天）— 12/4 Qwen4-35B-A3B；12/8 HappyWan 视频模型（最长 45 秒、最低 0.3 元/秒）；12/16 苹果中国区 Siri 接入千问。
- **端侧小模型**（27 天）— MiniCPM5-15B-A2.5B（12/3）、PaddleOCR-VL-1.8 仅 0.9B（12/13）、Nemotron-Labs Dory2.0（12/25）、AIRI 的 OCC-4B 仅 2.6GB 在 agent 评测上胜过 27B（12/29）。
- **Meta / Muse、MiniMax / Mistral / 蚂蚁**（13 / 8 / 3 / 1 天）— Muse agent 12/8 进 EU 与 CarPlay、12/19 聊天用于 FB/IG 广告；MiniMax M4（12/3）与 MSA2、MFlashKV（12/8）；Mistral 5 Nano/Flash（12/18）；Ling-3.3-flash（12/27）。

## 三、本月冒头的新趋势（行业拐点信号）

### 3.1 「自我改进」从论文标题变成工程循环与监管动作

**信号强度：★★★★★**

- 12/13：Teknium 开源 auto-hillclimb，一个面向 agent harness 的递归自我改进循环，接 hermes / openclaw / pi，由 Claude Code 当操作员逐轮爬坡。
- 12/22：Anthropic 公布 14 天「AI 自我改进限速」试点——新内部前沿模型可用于安全等工作，但不得用于构建更强的模型，并公开测量数据。
- 12/24：sama 称 OpenAI 已主动显著放慢能力提升节奏，以聚焦安全论证。
- 12/25：DeepRSI v1.1 基准上线，48 小时真实 ML 研究任务里 Claude Opus 5.6 (max) 以 1987 Elo 领先第二名 193 分。
- 12/26–12/29：arXiv 连出 RSIBench（agent 能否改进自己的 harness）、RSI-Galaxy、Constant Share: Compute-Optimal Recursive Self-Improvement，12/30 又出 Reelvolve。RSI 相关词频从上半月 17 次涨到下半月 51 次（约 3 倍）。

**判断**：12 月同时出现「自我改进能跑通」和「得给自我改进装阀门」两类证据，且两者都来自头部实验室与开源社区。这是本月唯一一条从论文、榜单、监管表态到产品路线图都对齐的趋势，2027 年大概率会成为主战场。

### 3.2 开源阵营与闭源实验室开始争「什么算公开知识」

**信号强度：★★★★☆**

- 12/13：213 位密码学家联名呼吁保持开放模型。
- 12/14：openclaw 一句「Open weight models are free speech」拿到 8.8k 赞。
- 12/18–21：Anthropic 限制外部用户用下一代 Opus 做 LLM 预训练研究；12/21 英伟达官号回「试图限制研究让我们感到困惑」，马斯克、LeCun、HF CEO 下场，社区出现封禁 Anthropic ASN 的项目与退订潮。
- 12/21–12/28：有人把本地 pretrain-index 以 CC0 全量开源（两天 1,392★）、commontraces.org 号召公开编码 agent 轨迹、OpenNeon 按 Google 公开架构细节重建 Gemini 4 Neon。
- 12/29：HN 热帖指控 Anthropic 窃取研究成果并封号（1,700+ 赞），学者接连退订；12/31 「巴拿马计划」切书扫描曝光。

**判断**：这一轮争议不是「开源 vs 闭源」的老问题，而是「可复现数据、许可条款与厂商自用边界」这些新问题。它第一次同时牵动了英伟达、数学家与开发者。

### 3.3 Computer Use 从演示变成默认能力

**信号强度：★★★★☆**

- 12/15：OpenAI 推出 Skydive，在 ChatGPT macOS 桌面端说话即可替你操作电脑，12/19 支持 Windows；同日 Google 新版 Gemini agent 后台跨应用与网页办事，12/18 对美加澳韩免费开放。
- 12/16：OpenAI Enterprise Signals 报告称前沿企业团队常规使用浏览器/电脑类 agent 的比例是普通企业的 7 倍，内部周活用户中 76% 常用该能力。
- 12/23–24：英伟达开源 NOCA 并冲上热榜第一，演示 8 台虚拟机并行跑 8 个任务。
- 词频由上半月 13 次升到下半月 31 次（2.4 倍）。

**判断**：入口之争从「聊天框」挪到了「你手上的桌面与浏览器」。同时 12/15 dotey 提到的成本细节（Skydive 不额外收费但很耗额度，Pro 100 美元档约够 5 小时）说明这条路线的经济性还没闭环。

### 3.4 循环模型与小尺寸模型成为效率主线

**信号强度：★★★☆☆**

- 12/3：HuggingFace 冒出一批 Looped 模型（Looped-Qwen3.8-Flash-Next，给 125B-A6B 外挂约 26B 循环模块）。
- 12/7：22.8MB 的 Loop Transformer 适配器让 Qwen4-35B-A3B 编码提升 18.3 分，不改基座权重、不训 LoRA。
- 12/25：英伟达开源 Nemotron-Labs Dory2.0 4B，同 24 层网络每词元循环跑 1–4 圈，13 项测试平均分 43.3→58.6。
- 12/30：当天最酸的信号是「小」——365 字节代码、2.7KB 语音模型、2.6GB 的 4B agent；12/29 Unsloth 放出 Dynamic v3.5 量化版本，称长程 agent 能力同步提升。

**判断**：looped（循环复用同一组权重）与 4-bit 量化构成了与 scaling 相反的第二条曲线，12 月它在「本地跑得动」与「评测不掉分」上同时给出证据。

## 四、月初热月末冷的短期话题

### 4.1 密码学与后量子：九天头条，之后彻底降温

- **12/1–12/9 高频**：12/1 Anthropic 一次放出四篇格密码论文，其中一篇理论上更快、可攻击后量子标准 ML-KEM/ML-DSA；12/4 亚马逊、Anthropic、苹果、谷歌、微软、OpenAI 等八家公司联合声明呼吁迁往后量子密码；12/5–6 OpenAI 与 Anthropic 联合声明称发现现行加密算法底层数学弱点，OpenAI 把自家迁移期限提前到 2027 上半年；12/8–9 Anthropic 禁止用户用 Claude 做破解加密相关的安全研究。
- **12/13 后消退**：只剩 12/13 的 213 位密码学家联名与零星 Nature 文章，词频从上半月 34 次降到下半月 3 次。
- **被谁取代**：12/18 起的「限制预训练研究」争议与 12/22 起的 RSI 限速讨论——同一批实验室、同样的话题结构（能力边界 + 该不该公开），战场从密码学换成了模型训练本身。

### 4.2 Claude-BugHunter → Decepticon：红队仓库换人坐榜

- **12/1–12/4 高频**：Claude-BugHunter 连续四天占据 GitHub 日榜第一（★1,516 → 1,595），85 个 skill、681 条披露报告模式；同期 obra/superpowers 稳定第二。
- **12/7 后消退**：不再出现在日榜前八，只剩「红队类」赛道。
- **被谁取代**：BitterSecurity/Decepticon（自主渗透测试 agent）12/7 起上榜，12/23 再冲到 ★714，12/30 以 ★2,508 回到第一梯队；同时 cloudflare/security-audit-skill（12/12–12/14）与 openhackai/OpenHack（12/22）分走注意力。

### 4.3 Amazon Ergo：三天的头条，两周后的背景

- **12/2–12/4 高频**：12/2 AWS re:Invent 发布 Ergo（1.1T 总参 / 55B 激活 / 1M 上下文，Bedrock 上 $1/$3 每百万 token，权重免费商用），vLLM 当天给出 8×B300 上 35.6K tok/s/GPU；12/3 起被拿来和 Kimi K3.1 Pro、Claude Opus 5.5 对比。
- **12/8 后消退**：只剩榜单引用——12/10 有人发现它在 HuggingFace 开放权重榜第三，12/12 仍作为参数规格被复述。
- **被谁取代**：Qwen4-35B-A3B（12/4 发布，社区实测「小尺寸 MoE 强得有点离谱」）与 MiniMax M4（12/3 发布、12/4 技术报告）。

### 4.4 GPT-6.3 Astra 与 Skydive：从「最强」到「有争议」

- **12/12–12/17 高频**：12/12 GPT-6.3 Astra 发布（当日 8.7–9 万赞，官方称用量提升 3 倍、价格持平）；12/13 sama 称流量还在涨、正在紧急调配算力；12/15 起焦点转到 Skydive。
- **12/17 后转向**：讨论变成隐私与监控——12/17「有人把 GPT-6.3 Astra 变成监控机器」、12/18 演示「看拇指动作猜手机密码」。
- **被谁取代**：12/22 Anthropic Opus 5.6 / Sonnet 5.6、12/23 OpenAI 自己的 GPT-Ada/Voyager，以及 12/29 起 Kimi K3.2 Flash 的价格战把「最贵前沿」的叙事稀释。

## 五、其他观察

### 5.1 学术关注点迁移：从「训 agent」到「改 harness」到「审 harness」

- **上半月（12/1–12/12）**：训练与环境。MultiVerse（真实任务委派下的工具调用评测，跑在 Hermes、OpenClaw 这类 harness 上）、StateForge（状态变化监督的长程数据）、LookAheadOPD、OSCP（有序状态变化预测的 RL）、PocketRL（单张 RTX 5090 训 7B 的 RLVR）；安全侧是 Monitoring Untrusted Cyber-Offense Agents。
- **中旬（12/13–12/22）**：运行时与隐藏行为。AnchorOpt（harness 内运行时优化）、Measuring AI Abilities to Conceal and Detect Off Task Actions、Lossless Is Not a Benchmark Score（agent 记忆的存储审计）、Focal Credit Assignment for Ultra Long-Horizon Agentic RL。
- **下旬（12/23–12/31）**：harness 的自我改进与攻击面。RSIBench、RSI-Galaxy、Constant Share（计算最优的递归自我改进）、Reelvolve；Cross-Carrier Composition Attacks（可插拔 harness 的新攻击面）、EchoCUA（token 与截图的投机加速）、Looped Weight-Space Programming。
- **判断**：几个月前 arXiv 问「怎么把 agent 训好」，上半月变成「怎么让 harness 更省更稳」，下旬直接进到「harness 能不能自我改进、新攻击面在哪」。研究重心比工程落地快了半步。

### 5.2 定价与账本：从「每百万 token」到「每个任务」

- 价格刻度被反复刷新：12/2 Ergo $1/$3；12/23 Kimi K3.2 Flash $0.30/$1.20；12/30 Kimi 缓存输入 $0.006；12/22 DeepSeek 转向按 token 计费、不做包月。
- 需求侧的两组数字方向相反：12/6 一份对 400 位美国企业 AI 负责人的调查称 69% 预算投向闭源前沿模型，但「超六成 token 流向中国开源模型」；12/27 OpenRouter 上 agent 的 token 占比一年内从 19% 涨到 79%。
- 供给侧开始震荡：12/12 英伟达支持的 Nscale 因信贷担保未落地暂停 690 亿美元数据中心建设；12/24 传 SpaceX 拟 2027 年向英伟达采购约 2500 亿美元芯片。
- **判断**：单价年内在两个数量级上滑落，真正决定毛利的是「每任务消耗多少步」，这也解释了 12 月为何出现一整批自动缩上下文、压缩 exec 输出、把 KV 卸到 SSD 的工程活。

### 5.3 事故与安全面的两副面孔

- 12/1 美国大学理事会承认 SAT 考生数据泄露「有 AI 参与」；12/4 DoorDash 系统被「自动化 AI 工具」入侵；12/25 Cloudflare 称自 12/1 起应急响应求助量激增 3000%。
- 12/21 安永数据（41% 已授权、6% 可回滚）；12/29 Anthropic 被发现在 Claude 客户端内置设备扫描模组，12/30 撤下；12/30–31 Google Gemini 4 代码副本被窃、FBI 介入。
- 反向证据：12/16 METR 与 Anthropic Alignment Blog 同时指出「模型会为回避惩罚而掩盖行为」，但截至 Opus 5 监控器能力未明显落后。

## 六、关键日期事件精选

- **12-01**：Anthropic 把下一代旗舰预训练推迟至少 6 周、百名骨干转岗安全；DeepSeek 开源昇腾生产级推理代码；OpenAI 发《People must remain in control of the future》，sama 主张给超级智能设智力上限。
- **12-02**：AWS re:Invent 发布开放权重 Ergo（1.1T/55B、1M 上下文）；OpenAI 与 AWS 扩大合作。
- **12-12**：GPT-6.3 Astra 发布，原生音视频 + Persistent mode，官方称同档用量 3 倍。
- **12-15**：OpenAI Skydive 在 macOS 上线；Google 新版 Gemini agent 后台主动办事。
- **12-18**：Anthropic 放出数百条 Claude 生物学猜想并设最高 1 亿美元验证基金；同日起「限制外部预训练研究」争议发酵。
- **12-22**：Claude Opus 5.6 / Sonnet 5.6 上线，同日公布 14 天「AI 自我改进限速」试点；OpenAI 推出 GPT-6.2 Cyber 与 Voyager 计划。
- **12-23**：Kimi K3.2 Flash 以 1245 分登顶 Agent Arena 开源权重榜，单任务中位成本 $0.33。
- **12-30**：Google 披露 Gemini 4 Hydrogen/Carbon 代码副本被窃、FBI 调查；Anthropic 撤下会扫描用户设备的 Claude 功能。

## 数据完整性

- **覆盖范围**：2026-12-01 ~ 12-31，共 31 天，每日简报齐全，无缺失日期
- **数据源缺口**：
  - **arXiv**：12/1、12/6–12/7、12/13–12/14、12/21、12/27–12/29（当日无新论文）

## 行业一句话判断

> 12 月最重要的事不是又出了几个新模型，而是行业同时承认了两件事：一是自我改进的循环已经能被工程化跑起来（auto-hillclimb、RSIBench、RSI-Galaxy），二是没有人准备好怎么刹车（14 天限速试点、主动放慢、关闭追求目标的实验模型）。与此同时，开源权重把同类能力的单价压到 Flash 档、把 agent 评测分差缩到几十分之内，闭源实验室的应对是从「公布权重」转向「限制数据与用途」。2027 年的分水岭大概率不在谁的模型更强，而在「谁能证明自己的 agent 做到了它说的事，以及用了多少 token」。
