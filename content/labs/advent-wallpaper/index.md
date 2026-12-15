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

[![Pixel-art Bethlehem with a shepherd and sheep beside the stable, with the clock, weather, and Advent calendar visible. Open Advent Wallpaper in a new tab.](./advent-wallpaper.webp)](https://bethlehem-after-dark-advent.fine-brush-9025.chatgpt.site)

My wife and I still want to make a physical nativity scene out of things we make by hand. We started tossing around ways to make it interactive, and she suggested trying something on a screen. A retro Bethlehem scene I could leave on the TV was a quick experiment I couldn’t resist.

I made the first version in Codex, entirely on my phone while I was out for a walk. I spent probably ten minutes total thinking through it, then cast it to the TV. From there I could keep tinkering and just refresh the page. The scene changes with local daylight and weather, and you can skip ahead on the Advent timeline to see Bethlehem fill out as Christmas approaches.

![The December 24 preview, with Mary and Joseph at the stable and shepherds and sheep in the foreground.](./advent-december-24.webp)

*December 24 in the Advent preview, one night until Christmas.*

Since I was trying out Astra on this, I wanted to play with the music. The first pass had a few sound effects, so I asked for something I could leave on in the background. What came back sounded like a little lo-fi track: soft electric piano, bass, and a lazy beat. I liked it enough to ask where it came from. Turns out Astra had made the sounds from scratch in Python with NumPy and SciPy.

Here’s a simplified example of that piano sound: one sine wave bends another, and the note fades like a key you’ve just struck.

```python
import numpy as np

t = np.arange(44_100) / 44_100       # One second of audio
w = 2 * np.pi * 220 * t              # Start with an A
note = np.sin(w + 0.8 * np.sin(2 * w)) * np.exp(-4 * t)
```

[Open Advent Wallpaper](https://bethlehem-after-dark-advent.fine-brush-9025.chatgpt.site)
