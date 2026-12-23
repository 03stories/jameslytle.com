---
title: Model costs
date: '2026-12-23T16:30:00Z'
summary: I can compare what each model charges for a web app concept. What’s harder to price is the half hour I’ll spend reviewing it.
kind: Browser utility
tags: [AI, code, design]
draft: false
featured: false
cover: ./comparison.png
---

<a href="/lab/model-cost/app/"><img src="./comparison.png" alt="Open Model costs. The web app concept preset compares estimated costs across two generations of Claude models."></a>

When I pull up the list of models in Codex or Claude, I’m often looking at several generations of models at once. I can crank through five hours’ worth of usage in considerably less than five hours. So I’ve been giving a little more thought to which model I use for what.

I’ve followed [Simon Willison’s work](https://simonwillison.net/) for quite a while. When a new model comes out, I’ll often visit his [LLM pricing calculator](https://www.llm-prices.com/) to get a quick sense of what it costs. I wanted to try putting a little wrapper around it that would make the numbers easier for me and other business folks to get our heads around.

I have a hard time picturing a million tokens. I can picture a modest web app. So I put together a few tasks like that, gave each one a rough token budget and used Simon’s pricing data to see what the same work would cost across models. Those are API prices. I still can’t tell you how much of my five-hour window that web app would use up.

[Compare model costs](/lab/model-cost/app/)

Lately, though, I’ve been trying to ask myself one question before I even get to the list of models.

What should I *actually* be spending my *attention* on right now?

I can fire off a prompt for that web app in a few seconds. Do I want to spend the next 30 minutes going through what came back and deciding what’s worth keeping?

The more I understand what these models can do, the more inclined I am to put off building for a bit. I’d often get more out of that half hour if I spent it sorting through the decisions I need to make and getting the path forward clear in my head and on paper.
