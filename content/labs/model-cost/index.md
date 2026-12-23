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

I wonder how many of us have gone through some version of this. When I first got my hands on AI, I was pretty hesitant to send a prompt. I’d spend a fair amount of time thinking through exactly what to ask.

As the models got better, I started firing off all sorts of things just to see what would happen. There was a cost to waiting, too. The longer I waited to try something, the longer it took me to learn what these models could do.

Lately I’ve felt the pendulum swinging back. I know these things can crank through a build. I don’t need to test that anymore.

What’s been really fun is getting that half hour back to spend entirely on the design. What do I want to make? How do I want it to feel? Once I’ve worked that out in my head and on paper, I can think through the technical details and put a plan together.

Then I’ll fire off the prompt.

It’s starting to feel a little more human and hands-on again, which I love.
