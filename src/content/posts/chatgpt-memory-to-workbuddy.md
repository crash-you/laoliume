---
title: "ChatGPT 的记忆怎么迁移到 WorkBuddy？换 AI 不用从头开始！"
description: "我把 ChatGPT 记住的写作习惯和项目信息迁到了 WorkBuddy。文中附导出提示词、导入步骤，以及我用来检查迁移效果的三个问题。"
date: "2026-11-26"
slug: "chatgpt-memory-to-workbuddy"
published: true
---

大家好，我是佬刘。

如果让你换一个 AI 工具，你最舍不得的是什么？

对于我而言，是**记忆**。

![作者带入新工具的个人 AI 记忆示例](/images/chatgpt-memory-to-workbuddy/figure-01.jpg)

随着使用 ChatGPT 的时间越来越长，它对我的了解也越来越多，包括我的写作习惯、正在做的项目、过去的经历，以及我对未来的一些想法。

如果换一个 AI 工具，我还要重新介绍自己，重新告诉它我的习惯，重新建立这些记忆吗？

WorkBuddy 提供了一个记忆导入功能，我们可以将 ChatGPT 中积累的个人记忆迁移到 WorkBuddy 中。

今天就来分享一下这个功能。

## 一、导出 ChatGPT 的记忆

这里我们需要借助一段提示词，让 ChatGPT 根据它对我们的了解，整理出一份个人记忆文档。

workbuddy很贴心的，给了我们一段指令：

![WorkBuddy 提供的记忆提取提示词](/images/chatgpt-memory-to-workbuddy/figure-02.png)

打开 ChatGPT，新建一个对话，输入以下提示词。

> 请帮我整理一份我的个人使用画像，用途是让我在不同 AI 工具之间保持一致的协作体验。请基于你当前能访问到的、与我相关的长期信息和本次会话上下文进行整理。在涉及我的指令和偏好时，请尽量保留我原本的表述方式，不要过度改写。
>
> 分类（按以下顺序输出）
>
> 指令：我明确要求遵循的规则，包括语气、格式、风格、"始终做 X"、"绝不做 Y" 以及对助手行为的纠正。仅整理可从长期记忆中明确识别并客观存在的规则，不临时新增、不强加、不脑补未明确提出的要求。
>
> 身份：姓名、年龄、所在地、教育背景、家庭、人际关系、语言能力和个人兴趣（仅包含我主动分享过的非敏感信息，不输出证件号、联系方式、账号等隐私数据）。
>
> 职业：当前和过往的职位、公司以及主要技能领域。
>
> 项目：我实际参与构建或投入精力的项目。每个项目一条。包含项目功能、当前状态以及关键决策。以项目名称或简短描述作为条目开头。
>
> 偏好：广泛适用的观点、品味和工作风格偏好。
>
> 格式
>
> 使用分类标题作为每个类别的节标题。每个类别内，每行一条记录，按日期从早到晚排列。每行格式：
>
> [YYYY-MM-DD] - 条目内容
>
> 如果日期未知，使用 [unknown] 代替。
>
> 输出
>
> 将整个画像包裹在一个代码块中，方便我复制。
>
> 代码块之后，简要说明：这是否已覆盖你当前能整理出的全部相关信息；若还有未纳入的维度或你不确定的条目，请列出来，由我判断是否补充。

![检查 ChatGPT 整理出的记忆](/images/chatgpt-memory-to-workbuddy/figure-03.png)

生成之后，我们可以检查一遍内容，删除不希望迁移的个人信息，修改存在错误或者已经过时的信息。

然后复制到workbuddy下面的框框里

![在 WorkBuddy 中粘贴整理好的记忆](/images/chatgpt-memory-to-workbuddy/figure-04.png)

点击导入即可。

## 二、将ChatGPT导入 WorkBuddy

打开 WorkBuddy，点击头像，进入设置，找到「数据导入」。

![WorkBuddy 设置中的数据导入入口](/images/chatgpt-memory-to-workbuddy/figure-05.png)

选择全部导入

![选择要导入的数据](/images/chatgpt-memory-to-workbuddy/figure-06.png)

然后你就会发现，你在GPT里的消息框，来到了workbuddy这里

![导入后的聊天内容](/images/chatgpt-memory-to-workbuddy/figure-07.png)

导入之后左侧展示：

![导入后左侧的会话列表](/images/chatgpt-memory-to-workbuddy/figure-08.png)

## 三、测试记忆迁移效果

完成记忆导入之后，我们可以在 WorkBuddy 中新建一个对话，问它三个问题。

根据你对我的了解，介绍一下我。

![用自我介绍检查记忆迁移效果](/images/chatgpt-memory-to-workbuddy/figure-09.png)

我在写作方面有哪些偏好？

![检查 WorkBuddy 是否了解写作偏好](/images/chatgpt-memory-to-workbuddy/figure-10.png)

我正在做哪些项目？

![检查 WorkBuddy 是否记得当前项目](/images/chatgpt-memory-to-workbuddy/figure-11.png)

通过这些问题，我们就可以检查 WorkBuddy 有没有理解我们导入的记忆。

## 四、一些思考

过去几个月，我更新的内容大多围绕 ChatGPT 和 Codex，接下来，我想去探索更多的 AI 工具，WorkBuddy便是其中之一。

而我在使用一款新的 AI 工具时，最关心的一个问题就是，过去积累的记忆能不能带过去？

从上面的实测结果来看，WorkBuddy 在导入记忆后，能够说出我的个人背景、写作习惯、正在做的项目，甚至能够梳理出各个项目的进展。

**我不需要重新介绍自己，也不需要把过去做过的事情再向 WorkBuddy 解释一遍。**

这也是我认为记忆迁移最有价值的地方。我们换了一款 AI 工具，却可以带着过去积累的经验和个人背景，继续手头的工作。

前几天，我在[关于个人 AI 系统的文章](/ai-memory-stays-local/)中提到过一个观点。

在我设想的个人 AI 系统中，模型、工作环境和记忆应该是三个独立的部分。

模型负责思考，工作环境负责执行，记忆负责沉淀。

模型可以更换，工作环境可以更换，而记忆应该作为一份属于自己的数字资产，随着我们的成长不断积累。

**我也希望自己对 AI 的探索，不受限于任何一个模型，也不受限于任何一款工具。**

我是佬刘，我们下期再见。
