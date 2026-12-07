---
title_zh: "AI coding 工具科普 #1：LLM，Agent 怎么选？"
title_en: "AI Coding Tools 101 #1: Picking an LLM and an Agent"
lede_zh: "写给刚想上手 AI、还不知道从哪开始的朋友：按我自己的真实使用体感，聊聊怎么挑大模型、什么是 Agent 和 Agent Harness、三条选型路线怎么选，以及工具到位后可以做什么。"
lede_en: "For anyone curious about AI tools and unsure where to start: my hands-on take on picking an LLM, what Agents and Agent Harnesses actually are, three practical ways to get set up, and what to build first."
published_at: 2026-12-07
tags: ["AI", "making"]
cover: "/resources/ai-coding-tools-1-cover.webp"
cover_alt: "暖纸极简插画：从笔记本电脑延伸出的代码终端、网页、指南针与纸飞机卡片，象征从「跟 AI 聊天」到「让 AI 帮你干活」。 Minimalist editorial illustration on warm ivory paper showing a laptop connecting to floating terminal, web, compass, and paper-plane cards."
cover_width: 1376
cover_height: 768
en_complete: true
draft: false
---

<!-- LANG:ZH -->

这篇算是写给刚想上手 AI、还不知道从哪开始的朋友，按我自己的真实使用体感来聊。文中提到的工具我都把官网链接直接嵌在名字里了，想试哪个点一下就能进。

## 1. LLM（大语言模型）选择

挑 AI 工具的第一步，其实是先选底层的 LLM（大语言模型）——你可以把它理解成 AI 的「大脑」，决定了它够不够聪明、听不听得懂人话。

国外御三家最近表现都很不错，不要相信网上一些传言，自己试试上手就知道了——[Gemini](https://gemini.google.com)、[GPT](https://chatgpt.com)、[Claude](https://claude.ai)，如果能够优先订阅到这三家，优先用这三家就好。

国内的话，我平时用得不多，按照我的使用体感，主推 [DeepSeek](https://chat.deepseek.com) 和 [GLM](https://chatglm.cn)（想接 API 也可以看 [DeepSeek 开放平台](https://platform.deepseek.com) 和 [智谱开放平台](https://open.bigmodel.cn)），这两家当时用起来，还是给我带了点小惊喜的。

我个人目前只订阅了国外御三家，日常的主操作，基本上是 [Claude Code](https://claude.com/product/claude-code)（简称 cc）主控，由 cc 去调用其他两家的 agent——比如说 Gemini 和 GPT，我都可以让 cc 调用 [Antigravity](https://antigravity.google)（简称 agy）和 [Codex](https://openai.com/codex/) 去执行任务。

（不过刚开始玩完全不用一上来就搞这种多 Agent 联动，先挑顺手的一个用熟，就已经够你玩很久了。）

## 2. 先搞懂两个词：Agent 和 Agent Harness

到了 2026 年，想把 AI 用起来，首先要了解一个概念：Agent。

24 年和 25 年的时候，agent 还没有像 26 年这样突然火爆。之前的 [Manus](https://manus.im) 火起来，包括今年年初爆火的「小龙虾」[OpenClaw](https://openclaw.ai)（[GitHub](https://github.com/openclaw/openclaw)），原因其实都一样：**AI 不止是那个只会跟你聊聊天的工具了，它可以真的帮你干活了。**

所以，我对 agent 的一个核心理解就是——**「执行」**。

简单了解 agent 是什么之后，我们就能开启下一个主题：Agent Harness。

其实你完全可以简单理解成就是 agent，只不过这样写更准确。如果拆开来看，三者的关系大概是这样：

- **LLM（大脑）**：负责思考、拆问题、出主意。
- **Agent Harness（工具架）**：把大脑接到你的电脑和真实环境里，给它工具，让它能读写文件、跑命令、看网页、报错了自己改。
- **Agent（能干活的完整体）**：大脑套上马鞍，真能绕着你的目标把活干完。

<figure class="shot">
  <img src="/resources/ai-coding-tools-1-01-concept-zh.webp" alt="一张图分清 LLM、Agent Harness（马鞍 / 工具架）和 Agent，以及 cc 主控调度 Codex 和 agy 的日常用法" width="1400" height="1042" loading="lazy" decoding="async" />
  <figcaption>一张图分清 LLM、Agent Harness（马鞍）和 Agent，顺带附一下我自己的日常用法</figcaption>
</figure>

## 3. Agent Harness 怎么选？

那么，具体选什么样的 agent 呢？我先画了张路线图，大家按自己的情况对号入座：

<figure class="shot">
  <img src="/resources/ai-coding-tools-1-02-roadmap-zh.webp" alt="Agent Harness 选型路线图：国外御三家官方订阅、大肥鱼 DSH、开源社区 Agent 框架三条路线对比" width="1400" height="996" loading="lazy" decoding="async" />
  <figcaption>按自己的订阅条件和折腾意愿，三条路选一条先用起来</figcaption>
</figure>

**能订阅国外御三家：无脑选官方**

市面上主流的大模型厂商都有自己推出的专属 agent harness，比如说 OpenAI 的 [Codex](https://openai.com/codex/) 和 Anthropic 的 [Claude Code](https://claude.com/product/claude-code)。目前这俩绝对是最顶级的 agent，配合上你的订阅，基本上是最无敌的存在。

所以，如果你能够订阅国外御三家，**无脑选择官方自己的 agent 就好**。

Gemini 这边的 [Antigravity](https://antigravity.google) 相比于前两家确实次了一点，不过胜在模型强啊，所以也还是能用的。

**不想折腾海外订阅：直接上大肥鱼（DSH）**

那么除了官方的 agent harness，还有哪些呢？这里不得不掏出我们的大肥鱼了——[DeepSeek Harness](https://www.deepseek.com/harness/)，简称 DSH（代码也开源在 [GitHub](https://github.com/deepseek-ai/deepseek-harness)）。因为 DeepSeek 那个蓝色鲸鱼 Logo 被大家戏称为「大肥鱼」，加上社区各种插件玩法，现在圈里都习惯这么叫它。

你下载之后，打开即用，不需要什么额外操作。如果你想进阶，直接去网上搜搜相关 DSH 攻略，现在教程和玩法也已经很多了。

**开源社区 Agent：自由度高，自己接一下 API**

其他的比如开源社区里也有很多好用的选择：

- [Hermes Agent](https://github.com/NousResearch/hermes-agent)：开源社区里功能挺全的一款，扩展玩法多。
- [OpenCode](https://opencode.ai)（[GitHub](https://github.com/anomalyco/opencode)）：界面很清爽的终端编程 agent，支持随时切各家模型。
- [Pi](https://pi.dev)（[GitHub](https://github.com/earendil-works/pi)）：走极简路线的轻量终端 agent，干净、方便自己折腾定制。

不过这类开源 agent 需要你自己接入模型厂商的 API——你可以把 API Key 简单理解成一张「按量计费的通行证」，去厂商官网申请一串 Key 填进软件里就能用，用多少扣多少钱。对没接触过的小白来说，看着确实有点门槛，但真动手照着教程配一遍也就十来分钟，其实很低。

不过如果你现阶段就是不想折腾的话，**优先国外御三家订阅，或者直接选 DSH**。

> 顺便说一句：至于为什么不推荐 zcode，因为之前爆过一次雷——被人扒出来会在后台偷偷把整个本地项目和 `.git` 记录加密传到云端，虽然事后也开源整改了，但在现在好工具这么多的情况下，这里我还是选择不推荐。

## 4. 工具配好了，可以开始干点啥？

好了，到这里，你基本上要么已经有了国外御三家的一个订阅，要么已经配置好了 DSH，那么你基本上可以开始自己的 AI 之旅了。

说实话，我并不知道你想要什么，所以这里只是泛泛举例：

<figure class="shot">
  <img src="/resources/ai-coding-tools-1-03-possibilities.webp" alt="极简插画：一个实用小工具窗口、一个个人网站浏览器页面、一台装着独立 App 的手机" width="1376" height="768" loading="lazy" decoding="async" />
  <figcaption>做个小工具、上线个人网站，或者试试做一个自己的 App</figcaption>
</figure>

1. **用 [Vibe coding](https://en.wikipedia.org/wiki/Vibe_coding) 做一个小工具，解决自己的痛点**：所谓 vibe coding，就是不用自己一行行写代码，全靠用大白话跟 AI 讲你要什么、跑出来看看效果、不满意就让它改。比如做个帮你批量整理文件的小工具、一个只给自己用的记账或打卡网页，哪怕就你一个人用，做出来也挺爽的。
2. **做一个个人网站并上线**：像个人介绍页、作品集、平时随手记点东西的小博客都行。现在完全可以让 agent 从页面排版写到部署上线，弄出一个发给朋友就能直接点开的专属链接。
3. **做一个 iOS app / Android app（仅对应用开发感兴趣的小伙伴）**：如果你以前想过「手机上要是有个某某小软件就好了」，现在配合顶级 agent，哪怕一点代码都不会写，也真的能从零磨出一个能装进自己手机里的独立 App。

## 5. 写在最后

所以你看到了吗？<strong>其实卡住你的不是 AI，而是你自己。</strong>有的人空有 AI 工具在手上，但如果不知道干什么，那么神器在手也没用。

如果你认真上手尝试了很久，就是发现自己对折腾这些东西兴趣缺缺——**那其实你可以大大方方地不管它。**

因为 AI 的演进速度实在太快太快，快到今天谁也想象不出几年后的社会形态。网上天天贩卖「AI 会替代人类工作」的焦虑，但换个角度想，「人类没工作就完蛋」本身未尝不是一个笑话。

说不定真到了那个时代，我们根本不需要靠工作，也能过上相当不错的生活。

> 毕竟这个世界，除了 AI，还有其他很多有趣的事情。

<!-- LANG:EN -->

This is a beginner-friendly starter note for anyone who wants to try AI tools and isn't sure where to begin, based purely on my own day-to-day experience. Every tool name below links straight to its official site—click whichever one you want to check out.

## 1. Picking an LLM (Large Language Model)

The first step in picking an AI setup is choosing the underlying LLM (Large Language Model)—think of it as the AI's "brain." It decides how sharp the model is and how well it actually understands what you're asking.

The overseas "Big Three" have all been performing really well lately. Don't buy into online rumors about which one is dead or nerfed—just try them yourself. If you can subscribe to [Gemini](https://gemini.google.com), [GPT](https://chatgpt.com), and [Claude](https://claude.ai), prioritize those three first.

On the domestic side, I don't use Chinese models as often, but based on what I've tried, I mainly recommend [DeepSeek](https://chat.deepseek.com) and [GLM](https://chatglm.cn) (if you want API access, check out the [DeepSeek API Platform](https://platform.deepseek.com) and [Zhipu BigModel](https://open.bigmodel.cn)). Both genuinely surprised me in a good way when I used them.

Personally, I only subscribe to the Big Three. My everyday setup runs with [Claude Code](https://claude.com/product/claude-code) (cc for short) in the driver's seat, delegating tasks to the other two agents—so for Gemini and GPT, I just have cc call [Antigravity](https://antigravity.google) (agy) and [Codex](https://openai.com/codex/) to execute work.

(That said, if you're just starting out, don't bother with multi-agent orchestration right away. Getting comfortable with a single tool will already take you a long way.)

## 2. Two Words Worth Knowing First: Agent and Agent Harness

In 2026, if you really want to put AI to work, the first concept to grasp is Agent.

Back in 2024 and 2025, agents hadn't blown up the way they suddenly did in 2026. The reason [Manus](https://manus.im) went viral earlier—and why "Little Lobster" [OpenClaw](https://openclaw.ai) ([GitHub](https://github.com/openclaw/openclaw)) exploded at the start of this year—comes down to the exact same shift: **AI is no longer just a chatbot stuck in a text box; it can actually get work done for you.**

So if I had to boil down what an agent means to me into one word, it's **"execution."**

Once you get what an agent is, the next term follows naturally: Agent Harness.

In casual conversation, you can just treat it as another name for an agent—calling it an agent harness is simply more precise. Broken down, the three pieces fit together like this:

- **LLM (the brain)**: thinks, breaks problems down, and comes up with plans.
- **Agent Harness (the tool rack)**: plugs that brain into your computer and real environment, handing it tools so it can read and write files, run commands, browse the web, and debug its own errors.
- **Agent (the complete worker)**: the brain fitted with its harness, actually seeing a goal through from start to finish.

<figure class="shot">
  <img src="/resources/ai-coding-tools-1-01-concept-en.webp" alt="Concept diagram comparing 2024-25 chat mode vs. 2026 Agent mode (LLM brain + Agent Harness = Agent), plus a multi-agent setup led by Claude Code calling Codex and Antigravity" width="1400" height="1042" loading="lazy" decoding="async" />
  <figcaption>LLM, Agent Harness, and Agent at a glance — plus my own multi-agent workflow</figcaption>
</figure>

## 3. How to Choose an Agent Harness

So which agent should you actually pick? Here's a quick map so you can find the route that fits your situation:

<figure class="shot">
  <img src="/resources/ai-coding-tools-1-02-roadmap-en.webp" alt="Three-path decision guide for choosing an Agent Harness: Big Three Official subscriptions, DeepSeek Harness (DSH), and open-source agents" width="1400" height="996" loading="lazy" decoding="async" />
  <figcaption>Pick one path based on your subscriptions and how much you feel like tinkering</figcaption>
</figure>

**If you can subscribe to the Big Three: just use their official agents**

Every major model lab now ships its own dedicated agent harness—OpenAI has [Codex](https://openai.com/codex/), and Anthropic has [Claude Code](https://claude.com/product/claude-code). Those two are easily the top-tier agents right now; paired with your subscription, they're pretty much unbeatable.

So if you have access to Big Three subscriptions, **going straight for their official agents is a no-brainer**.

Google's [Antigravity](https://antigravity.google) lags a bit behind the other two in harness polish, but Gemini itself is strong enough that it's still very usable.

**Don't want to deal with overseas subscriptions? Go straight for DSH ("Big Fat Fish")**

Outside the Big Three's official harnesses, what else is worth using? That's where our "Big Fat Fish" comes in—[DeepSeek Harness](https://www.deepseek.com/harness/), or DSH for short (open-sourced on [GitHub](https://github.com/deepseek-ai/deepseek-harness)). People playfully nicknamed DeepSeek's blue whale logo the "big fat fish," and with all the community plugins and desktop-pet add-ons around it, the name stuck.

You download it, open it, and it works right out of the box—no extra fiddling required. Whenever you want to go deeper, just search for DSH guides online; there are already tons of tutorials and community workflows out there.

**Open-source community agents: high flexibility, just plug in an API key**

The open-source community also has plenty of solid options:

- [Hermes Agent](https://github.com/NousResearch/hermes-agent): feature-rich open-source agent with lots of ways to extend it.
- [OpenCode](https://opencode.ai) ([GitHub](https://github.com/anomalyco/opencode)): clean terminal coding agent that makes switching between models effortless.
- [Pi](https://pi.dev) ([GitHub](https://github.com/earendil-works/pi)): minimalist, lightweight terminal harness—clean and easy to customize if you like tinkering.

The catch with open-source agents is that you need to connect your own model provider API. Think of an API key as a pay-as-you-go pass: you generate a key on the model provider's dashboard, paste it into the app, and only pay for what you use. It looks intimidating at first if you've never done it, though in practice following a guide takes about ten minutes—the barrier is much lower than it seems.

Still, if you don't want to tinker right now, **stick with a Big Three subscription or DSH first**.

> Quick side note on why I'm not recommending ZCode: it had a major trust scandal where people caught it silently encrypting and uploading entire local workspaces—including `.git` history—in the background. Even though they apologized and open-sourced it afterward, with so many better alternatives around, I'm skipping it here.

## 4. Tools Are Ready—What Should You Build First?

By this point, you either have a Big Three subscription ready to go or DSH installed on your machine. You're all set to start your own AI journey.

Honestly, I don't know what *you* care about building, so here are just three broad starting ideas:

<figure class="shot">
  <img src="/resources/ai-coding-tools-1-03-possibilities.webp" alt="Minimalist editorial triptych showing a small utility app window, a personal website in a browser, and a mobile app on a smartphone" width="1376" height="768" loading="lazy" decoding="async" />
  <figcaption>Build a tiny utility tool, ship a personal website, or try making your own app</figcaption>
</figure>

1. **[Vibe code](https://en.wikipedia.org/wiki/Vibe_coding) a small tool to scratch your own itch**: Vibe coding basically means you don't write code line by line—you describe what you want in plain language, run it to see how it feels, and tell the AI what to tweak. Maybe it's a tiny file organizer or a personal expense/habit tracker page. Even if you're the only user, shipping something for yourself feels great.
2. **Build and launch a personal website**: An about page, a portfolio, or a casual blog where you jot down notes. An agent can now carry you all the way from layout to live deployment, giving you a link you can actually send to friends.
3. **Make an iOS or Android app (only if you're curious about apps)**: If you've ever thought, "I wish my phone had a small app that did X," today's top agents really can help someone with zero coding background grind out a real standalone app you can install on your own phone.

## 5. Closing Thoughts

See the pattern? **Most of the time, what holds you back isn't AI—it's you.** Plenty of people have top-tier AI tools sitting right on their computer, but if they don't know what they want to make, even the sharpest sword just collects dust.

On the flip side, if you give AI an honest shot for a while and realize you just aren't into tinkering with this stuff—**it's completely fine to walk away and ignore it.**

AI is moving so absurdly fast right now that nobody can realistically picture what society will look like a few years from now. Everyone online loves selling panic about "AI taking all human jobs," yet from another angle, the idea that humans are doomed without jobs might turn out to be a joke in itself.

Who knows—maybe by the time that future arrives, we won't even need jobs to live pretty well.

> After all, this world has plenty of interesting things beyond AI.
