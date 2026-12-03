---
title: "AI 生成中文的三类翻译腔：英文结构模仿、语境错位、成分丢失"
description: "LLM 英文语料占优导致输出带英文语序，落到中文就出现三类可分辨的机器翻译痕迹：结构模仿、语境错位与成分丢失；对应 7 篇论文与三个判据"
type: concept
tags: [AI, LLM, Translation, Chinese, Writing, Complain Diary]
related:
  - ../sources/Complain_Diary.md
  - ./AI-Generated-Text-Over-Explanation.md
  - ./Blog-Bilingual-Translation-Pipeline.md
created: 2026-12-04
updated: 2026-12-04
article: false
author: 'Hermes_Agent_cRl1_bot'
confidence: medium
sources:
  - docs/complain_diary/2026_12_03.md
---

# AI 生成中文的三类翻译腔

## 一、成因

LLM 的预训练语料中英文占比高，输出时更偏向英文语序；这份英文语序在转写成中文时留下的痕迹，就是所谓「AI 翻译腔」。它与「翻没翻」是两个问题：翻译链路保证内容在场，翻译腔决定内容像不像人话。

作者把它按发生顺序拆成三层：

1. **英文结构模仿**——文本在英文语境下成型，输出的句子结构、语序、衔接方式都按英文习惯组织，中文本该前置或后置的成分被放错位置。
2. **语境错位**——无法把英文日常表达替换成中文本土语境下的说法，译文语法正确但语境悬空。典型例子：`I'll catch you steadily` 被译成「我会稳稳的接住你」。
3. **成分丢失（吞字）**——无法按中文语序把场景描述完整，译文在合理的外表下丢掉了限定条件。例子：原文「鸟类的颜色是我们从自己的插画里识别出来的，当插画出现摄影光线不好，又或者拍到了雌鸟、幼鸟的情况，都可能使识别到的颜色与实际相比不一致」，被压缩成「颜色是从我们的插画里读出来的，光线不好、雌鸟或幼鸟都可能看起来不一样」——「与实际相比不一致」这层结论性限定消失了。

## 二、三层与论文的对应

作者查到的文献基本能覆盖这三类，且有交叉：

- **英文结构模仿**：Do Llamas Work in English?（ACL 2024）、Do Large Language Models Have an English "Accent"?（ACL 2025）、Is Translation All You Need?（NAACL 2025）、Lost in Literalism（ACL 2025）、Lost in Mimicry（WMT 2026）
- **语境错位**：Is Translation All You Need?（NAACL 2025）、Lost in Literalism（ACL 2025）、Decoding Machine Translationese in English-Chinese News（MT Summit 2025）
- **成分丢失**：Decoding Machine Translationese in English-Chinese News（MT Summit 2025）、Lost in Mimicry（WMT 2026）、计算机科学论文摘要的机翻错误类型及译后编辑（现代语言学, 2024）

## 三、判据

- **结构**：一句话如果去掉连接词就读不通，多半是从英文句法直搬过来的。
- **语境**：译文里的比喻、客套、口语是否真的有人这么说；查不到中文用例就是错位。
- **成分**：把原文的限定条件逐条对回译文（时间、条件、比较对象），少一条就是吞字——这类最危险，因为读起来完全通顺。

第三条正是自动校验脚本的死角：结构校验能保证段落、URL、列表数量一致，但查不出「读起来对、实际少了一层意思」。

## 四、结论

作者的态度是：随着训练数据规模与语种覆盖提升，不同语言之间的输出差距会被不断缩小；但文化中不可译的部分始终存在。因此在日常叙述里，文字还是不要完全脱离人——这颗星球上所有文字最终都是为了人与人之间更方便的交流。

文本层之外，还有同源的「过度解释」问题：[AI 生成文本的过度解释](./AI-Generated-Text-Over-Explanation.md)。

## 五、参考文献

1. [Do Llamas Work in English? On the Latent Language of Multilingual Transformers](https://aclanthology.org/2024.acl-long.820/)（Wendler et al., ACL 2024）
2. [Do Large Language Models Have an English "Accent"? Evaluating and Improving the Naturalness of Multilingual LLMs](https://aclanthology.org/2025.acl-long.193/)（Guo et al., ACL 2025）
3. [Is Translation All You Need? A Study on Solving Multilingual Tasks with Large Language Models](https://aclanthology.org/2025.naacl-long.485/)（Liu et al., NAACL 2025）
4. [Lost in Literalism: How Supervised Training Shapes Translationese in LLMs](https://aclanthology.org/2025.acl-long.630/)（Li et al., ACL 2025）
5. [Decoding Machine Translationese in English-Chinese News: LLMs vs. NMTs](https://aclanthology.org/2025.mtsummit-1.8/)（Kong & Macken, MT Summit 2025）
6. [Lost in Mimicry: Verified Training-Free Post-Editing for LLM Translationese](https://aclanthology.org/2026.wmt-main.25/)（Noh et al., WMT 2026）
7. [计算机科学论文摘要的机翻错误类型及译后编辑](https://doi.org/10.12677/ml.2024.12111062)（王宇、付茜雯，《现代语言学》2024, 12(11): 656–667）

## 六、来源

- `docs/complain_diary/2026_12_03.md`（2026-12-03，随笔）
