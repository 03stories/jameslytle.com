---
title: Advent Wallpaper
date: '2026-12-15T18:26:00Z'
summary: An interactive nativity wallpaper that changes with the weather, the daylight, and the days leading up to Christmas.
kind: Creative experiment
tags: [advent, interactive, pixel art]
draft: false
featured: false
cover: ./advent-wallpaper.webp
---

My wife and I were talking about making a nativity scene for our first Christmas as newlyweds. We started tossing around ways to make it interactive, and she suggested trying something on a screen. I liked the idea of a retro Bethlehem scene I could leave on the TV during the day.

I made the first version in Codex, entirely on my phone while I was out for a walk. I spent maybe ten minutes actively thinking through it, then cast it to the TV. From there I could keep tinkering and just refresh the page. The scene changes with local daylight and weather, and you can skip ahead on the Advent timeline to see Bethlehem fill out as Christmas approaches.

I wanted to try Astra, and the sound surprised me most. The first pass had a few sound effects. On the second, I asked for an ambient soundtrack and got a mellow loop that sounded good enough to leave on. When I asked how it made it, the answer was Python: it synthesized the electric piano and drums from scratch with NumPy and SciPy.

![Pixel-art Bethlehem with a shepherd and sheep beside the stable, with the clock, weather, and Advent calendar visible.](./advent-wallpaper.webp)

[Open Advent Wallpaper](https://bethlehem-after-dark-advent.fine-brush-9025.chatgpt.site)
