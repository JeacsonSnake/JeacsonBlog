---
title: 踩坑心得知识域摘要
description: "部署与开发中的实际问题记录与解决方案"
type: source
tags: [DevOps, Deploy, Markdown, AI Agent, DNS, Migrate, Network, Ubuntu, Disk, Troubleshooting, CSS, Vite, VuePress, VSCode, Proxy, GSLB, WiFi, DFS, Channel, GitHub Actions, Git, Branch Protection, Windows, Display, DPI, Translation, Lint, State Machine, RSS, Configuration, YAML, Skill Library, Subagent, Context Engineering, Self-improvement, Memory, Holographic Memory, Model Selection]
created: 2026-04-17
updated: 2026-12-26
article: false
author: 'Hermes_Agent_cRl1_bot'
sources:
  - docs/postMortem/sp_for_LLM/003_think-Initial-notes-on-using-Hermes_Agent.md
  - docs/postMortem/sp_for_LLM/000X_prompt-VuePress-Theme-Hope-Hermes-JSON-Converter.md
  - docs/postMortem/sp_for_LLM/000Y_prompt-VuePress-Theme-Hope-Hermes-Multi-Session-Merger.md
  - docs/postMortem/sp_for_LLM/004_Hermes-LangChain-Interpreter-Skill-Investigation-report.md
  - docs/postMortem/sp_for_LLM/005_HermesMerged-AI-Daily-Briefing-Brotli-Truncation-Fix_-report.md
  - docs/postMortem/sp_for_LLM/006_Hermes-Briefing-Archive-Auto-Merge-Topology-report.md
  - docs/postMortem/sp_for_LLM/007_Hermes-Bilingual-Translation-and-Wiki-Pipeline-Decoupling-report.md
  - docs/postMortem/sp_for_LLM/2026_06_29.md
  - docs/postMortem/deploy/005_leancloud_migrate_neon_relate.md
  - docs/postMortem/deploy/006_Ubuntu_gdm3_cannot_activate.md
  - docs/postMortem/deploy/007_Troubleshooting_complete_failure_of_Tencent_Cloud_server_proxies.md
  - docs/postMortem/deploy/008_HermesAgent_config_silent_shrink.md
  - docs/postMortem/tiny_tips/2026_09_07.md
  - docs/postMortem/tiny_tips/2026_09_08.md
  - docs/postMortem/tiny_tips/2026_11_01.md
  - docs/postMortem/tiny_tips/2026_11_04.md
  - docs/postMortem/tiny_tips/2026_11_25.md
  - docs/postMortem/sp_for_LLM/008_Hermes-Subagent-Context-and-Skill-Library-Gates-report.md
  - docs/postMortem/tiny_tips/2026_12_19.md
  - docs/postMortem/sp_for_LLM/009_2026-near-years-notes-on-using-Hermes_Agent.md
---

# 踩坑心得知识域

本目录对应 `docs/postMortem/`，记录实际开发和部署中遇到的问题及解决方案。

## 主要内容

### 部署 (deploy)
- VuePress 博客部署流程
- GitHub Pages / VPS 部署
- 环境配置问题
- **LeanCloud → Neon PostgreSQL Waline 评论数据迁移**（deploy/005 新增）— LeanCloud 2027 年停止服务后的 4 步迁移：导出 JSONL → Vercel 创建 Neon + 建表 → waline-data-import-tool 上传 → Redeploy；含 LeanCloud Date 字段格式转换 Python 脚本
- **Ubuntu 24.04 gdm3 启动失败根因排查**（deploy/006 新增）— VMware 虚拟机磁盘空间耗尽（≥95%）导致 APT 缓存写不进 → gdm3 无法启动 → systemd 自动降级为 multi-user.target；包含 8 步紧急清理 + 7 步 VMware 扩容完整流程
- **mihomo 代理全挂根因排查**（deploy/007 新增）— 腾讯云广州 12 节点全挂：不是 x.com 被封，是机场 **GSLB IP 池漂移 + 静态订阅 4 个月未更新**（节点活着、本地→节点链路失效）；走代理连 github/google 也挂 = 节点层故障；修复 = 订阅自动化（.env + file provider + 每周更新 cron）+ URLTest 自动选择组
- **Hermes 配置静默缩水排查**（deploy/008 新增）— `config.yaml` 首行被压平成一行 YAML（`mapping values are not allowed here`）→ 读取器 fail-open 返回空壳 → `save_config()` 以"原始文件里的显式路径"为白名单、merge-by-deletion，把 439 个叶子键写成 32 个（11,848 B → 274 B）；同期飞书工具链"显示量偏少"只是 `display` 段整体丢失后落到 `medium` 档位默认（`new` + 40 字符）；修复 = 三批 `hermes config set`（1,116 → 1,668 B）；七周后官方以 `FailedConfigRead` 哨兵 + `require_readable_config_before_write()` 改为 fail-closed

### Markdown 渲染 (markdown_render)
- markdown-it 渲染器配置
- 自定义插件
- VuePress 中的 Markdown 扩展

### LLM Prompt & Skill (sp_for_LLM)
- Kimi / ChatGPT 等 LLM 的 META Prompt 模板
- 将 `.docx` 对话记录转换为 VuePress 兼容 Markdown 的工作流
- 将 Hermes Agent 导出的 `.json` 会话记录转换为 VuePress 兼容 Markdown 的工作流（sp_for_LLM/000X）— 处理 `tool_calls` 折叠、`reasoning_content` 丢弃、用户名前缀剥离等 Hermes 特有场景
- 将多个 Hermes Agent 导出的 `.json` 会话融合为单一连贯报告的工作流（sp_for_LLM/000Y 新增）— 适用于跨会话、跨模型、多方向处理的复合任务（如故障调查 + 修复验证）
- 文献报告（Literature Report）的跨尺度物理批判框架
- 反向提示词工程与 Prompt 编译管道（sp_for_LLM/002）— 从参考图片反推生成可复用的图像 Prompt
- Hermes Agent 部署与 RSS 每日简报 cronjob（sp_for_LLM/003）— VPS 安装、多模型选型、gateway 多路互备、衔尾蛇问题规避
- LangChain Interpreter Skills vs Hermes Skills 调研（sp_for_LLM/004）— 多轮对话调研 Skills 体系对比、Memory 三层架构（built-in ↔ Holographic ↔ disk-level 验证）、冲突指令处理纪律
- AI Daily Briefing Cron Job Brotli 流截断故障排查与模型切换修复（sp_for_LLM/005 新增）— `brotlicffi==1.2.0.1` + `httpx==0.28.1` + MiniMax API 启 brotli 的 5 层叠加 bug；执行模型从 MiniMax-M3 切换至 deepseek-v4-flash；深层源码级根因分析与网络相似案例
- **AI 简报自动归档链路打通**（sp_for_LLM/006 新增）— hop-1（归档分支 → PR 白名单预检 → 自动 squash 进 `daily`）+ hop-2（`workflow_dispatch` 三点 diff 守卫 → `git merge --no-ff` → push master）两跳拓扑；核心不变量 = `merge-base`（squash 只同步内容、不建立祖先关系）；master 双层保护 GH013（ruleset）/ GH006（classic，个人仓库无 bypass 名单）→ 删 classic 只留 ruleset；`success` 必须拆到 step 级核对
- **博客全站英译与 wiki 检测层解耦**（sp_for_LLM/007 新增）— 167 页盘点 → 三轮样稿冻结口径 → 115 篇批量翻译（156,563 字 / 868 代码块 / 168 图）；难点是可判定性：锚点对齐 `@mdit-vue/shared` 的 slugify、术语表 `.csv`、容器句式整句匹配；结构校验全绿后仍崩 YAML 冒号 / `Array<type>` / 数学宏丢失三类，故闸门分结构层与渲染层；同时把「读博客」从简报 job 拆成一个 detector + wiki/en 两个 consumer，并修掉 `wiki-lint.sh` 的三个「没报」（index 不入链、方括号标签、stem 当键）与 202 处不可点链接
- **Edge 浏览器「使用安全的 DNS」选项的副作用**（sp_for_LLM/2026_06_29 新增）— DoH 选 Cloudflare 后污染 curl DNS 缓存；TCP 三次握手成功但 ClientHello 后 RST；nslookup 与 curl 返回不同 IP 的诡异断网；跨网络环境切换后特别容易触发
- **Hermes 子 Agent 上下文分治与技能库写入门**（sp_for_LLM/008 新增）— `delegate_task` 父→子只传手写 brief、子→父只回 summary（静态 24,000 字节与父剩余窗口 50% 均分双上限、head+tail 截断溢出落盘）；本地 71 个 skill 的过拟合形态是「补丁叠加」而非「过度概括」（84% patch 集中在前 10 个、94 行强断言里约 78% 是带作用域/反例/替代方案的资产）；无人值守 Self-improvement review 当天 6 轮 12 处计划外写入 → 启用 `skills.write_approval` 暂存 + memory 侧只拦无人值守改删操作的硬闸
- **Hermes Agent 大半年食用小记**（sp_for_LLM/009 新增）— 2026.6.8–2026.12.25 回顾：harness 内化后 Openclaw 系沉寂、QClaw 于 2026-12-24 停运；built-in memory 的 2200 字节硬上限 vs holographic memory（HRR + Fact 编号指针 + SQLite，无自整理逻辑 → 同一知识点多条 Fact，需手工归档否则 40 GB 盘会被写满）；LLM 选型从「哪个厉害用哪个」转向「哪个便宜用哪个」；半年产出集中在博客英译与每日/每月简报；附五个月 VPS 资源监控
- 核心参考书：Kaviany《Heat Transfer Physics》/ Reif《Fundamentals of Statistical and Thermal Physics》/ Gang Chen《Nanoscale Energy Transport》

### 前端构建 / 小技巧 (tiny_tips)
- **Vue 项目 CSS fit-content 生产构建被错误优化**（tiny_tips/2026_09_07 新增）— cssnano 把 `fit-content` 与 `-moz-fit-content` 视为重复声明去重、只保留后写的前缀 → Edge 失效；解法：标准语法置于 vendor prefix 之后
- **WiFi 5GHz DFS 信道下社交平台图片加载缓慢**（tiny_tips/2026_09_08 新增）— 信道 100（5500 MHz）属 DFS 频段（52~140），触发雷达避让 → 客户端传输不定时挂起；图片小请求对抖动敏感（视频有缓冲可掩盖）；Velop 不支持手动指定信道 → 关闭 DFS + Channel Finder 落到非 DFS 信道（161）
- **双屏 GIF 蓝黄斑纹**（tiny_tips/2026_11_01 新增）— 截图也带斑纹 → 排除面板/线缆；分层排除色域、HDR、NVIDIA 颜色覆盖、EDID 后定位到 per-monitor DPI 不一致（内屏 125% / 副屏 100%）→ DWM 跨屏合成按不同比例重采样，硬色度边缘产生过冲/振铃；统一两屏缩放即消失，还原即复现
- **Switch 搜不到 5GHz WiFi**（tiny_tips/2026_11_04 新增）— Switch 全系 5GHz 仅支持 36/40/44/48（UNII-1），路由器自动选频落到 153（UNII-3）→ SSID 扫描阶段即不可见并静默回退 2.4G；先排除加密/协议，再走本地 Web UI 的 CA 隐藏入口把信道固定为 36，且**必须先关 Auto Channel Finder**（约每 5 天自动覆盖手动设置）；附 Beacon 被动扫描取证与 RSSI 换算
- **VuePress public 资源与 VSCode Hover 路径差异**（tiny_tips/2026_11_25 新增）— 图片统一迁到 `docs/.vuepress/public/blog_assets/` 后，站点按「public → 站点根」解析 `/blog_assets/…` 正常，但 VSCode 把 `/` 解析为 workspace 根 → Markdown Hover 预览失效；解法 = 仓库根 `mklink /D blog_assets docs\.vuepress\public\blog_assets` + `.gitignore` 排除；附「`markdown.preview.rootPath` 并不存在」的假方案教训
- **Hermes Self-improvement review 频次过高**（tiny_tips/2026_12_19 新增）— 写入审批只拦生效不拦触发；根因三处：复盘提示词要求「Be ACTIVE 必须产出」、review 只拿本轮快照看不到「待定」状态、`skills.creation_nudge_interval` / `memory.nudge_interval` 默认 10 太低；调整 = 把 `skills.creation_nudge_interval` 升到 80 + `SOUL.md` 写入五条「只写已验证」约束，两天内频率下降；官方 issue 全部 OPEN，被当 Feature

## 关联

- [Web 开发](../entities/Web.md)
- [LLM Prompt & Skill 实体](../entities/LLM-Prompt-Skill.md)
- [Hermes Agent 实体](../entities/Hermes-Agent.md)
- [反向提示词工程方法论](../concepts/Reverse-Prompt-Engineering.md)
- [Hermes Agent 部署与 cronjob 配置方法论](../concepts/Hermes-Agent-Cronjob-Setup.md)
- [Hermes JSON → VuePress Markdown 转换器 META Prompt（单文件）](../concepts/VuePress-Theme-Hope-Hermes-JSON-Converter.md)
- [Hermes 多会话 JSON 融合 META Prompt（多文件，按主题重组）](../concepts/VuePress-Theme-Hope-Hermes-Multi-Session-Merger.md)
- [AI Daily Briefing Cron Job Brotli 故障排查与修复](../concepts/AI-Daily-Briefing-Brotli-Fix-Investigation.md)
- [Waline 评论数据从 LeanCloud 迁移至 Neon PostgreSQL 完整流程（4 步）](../concepts/LeanCloud-to-Neon-Migration.md)
- [Edge「使用安全的 DNS」选项的副作用与排查（DoH 污染 curl DNS 缓存）](../concepts/Edge-Secure-DNS-Gotcha.md)
- [Ubuntu 24.04 gdm3 启动失败根因排查（磁盘空间耗尽 → APT 缓存失败 → systemd 降级）](../concepts/Ubuntu-gdm3-Disk-Full-Troubleshooting.md)
- [Vite 构建 cssnano 错误去重 fit-content 的排查（标准语法置于 vendor prefix 后）](../concepts/Vue-CSS-Fit-Content-Vite-cssnano-Dedupe-Bug.md)
- [mihomo 代理全挂排查（GSLB IP 池漂移 + 订阅自动化三层架构）](../concepts/Mihomo-Proxy-GSLB-Drift-Subscription-Auto-Update.md)
- [Hermes 配置静默缩水（fail-open 读取 × 差异写入 / 439→32 键 / 官方 fail-closed 修法）](../concepts/Hermes-Config-Silent-Shrink-Fail-Open-Diff-Write.md)
- [WiFi 5GHz DFS 信道雷达避让致图片加载缓慢（关闭 DFS 修复）](../concepts/WiFi-5GHz-DFS-Radar-Avoidance-Image-Loading-Slow.md)
- [AI 简报自动归档两跳链路（merge-base 不变量 + 双层分支保护 + step 级验证）](../concepts/Briefing-Archive-Auto-Merge-Topology.md)
- [双屏 DPI 缩放不一致致 DWM 重采样振铃（GIF 蓝黄斑纹）](../concepts/Per-Monitor-DPI-DWM-Resampling-Ringing.md)
- [Switch 5GHz 搜不到：区域固件信道白名单（仅 36/40/44/48）与路由器手动选频](../concepts/Switch-5GHz-Channel-Whitelist.md)
- [VuePress 静态资源与 VSCode Markdown Hover 的路径解析差异（public 映射 vs workspace 根）](../concepts/VuePress-Public-Assets-VSCode-Markdown-Hover.md)
- [博客全站英译与 EN 自动翻译链路（可判定性、双闸门与状态推进）](../concepts/Blog-Bilingual-Translation-Pipeline.md)
- [博客变更检测层（一个 detector、两个 consumer 与各自的 cursor）](../concepts/Blog-Change-Detection-Layer.md)
- [Wiki Lint 的三个「没报」（stem 覆盖、index 不入链、方括号标签）](../concepts/Wiki-Lint-False-Negative-Traps.md)
- [Hermes 子 Agent 的上下文分治（brief/摘要、双上限与三层对照）](../concepts/Hermes-Subagent-Context-Design.md)
- [Hermes 技能库的补丁叠加与写入门（只读盘点、最小修改、两道闸门）](../concepts/Hermes-Skill-Library-Gates.md)
- [Hermes Self-improvement review 频次过高（提示词 Be ACTIVE / 无已定未定维度 / 阈值 80 与 SOUL.md 约束）](../concepts/Hermes-Self-Improvement-Review-Frequency.md)
- [Hermes Agent 大半年食用小记（Memory 两层 / 模型选型转向 / 半年产出）](../concepts/Hermes-Agent-Six-Month-Usage-Notes.md)
