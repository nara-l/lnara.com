---
title: "Gods with Amnesia"
description: "All the knowledge in the world. Can't remember what you told them five minutes ago."
pubDatetime: 2025-12-24T12:00:00.000Z
modDatetime: 2026-12-30T12:00:00.000Z
author: "Lawrence Nara"
tags: ["ideas", "ai", "technology"]
draft: false
timezone: "UTC"
ogImage: "/images/dossi-jupiter-mercury-and-virtue.jpg"
---

<figure class="artwork-lead">
  <a href="/images/dossi-jupiter-mercury-and-virtue.jpg" title="Open the full painting"><img src="/images/dossi-jupiter-mercury-and-virtue.jpg" alt="A bearded man in red paints butterflies on a canvas while a woman in gold leans in behind him, one hand on her chest." width="1920" height="1421" /></a>
  <figcaption><em>Detail from <a href="https://commons.wikimedia.org/wiki/File:Dosso_Dossi_010.jpg">Jupiter, Mercury and Virtue</a>, Dosso Dossi, 1524. Wawel Castle, Kraków. Click to open the full painting.</em></figcaption>
</figure>

I'd been working with <a href="https://claude.ai" class="gloss" data-def="Anthropic's AI assistant">Claude</a> Code on a project for three months. One morning it called the project by a name we'd abandoned weeks ago.

This is an AI that helped build the entire project. It can explain distributed systems, catch subtle bugs, reason through complex architecture. And it couldn't remember what we renamed the project.

Work on a project for weeks, watch it forget the basics. Build context over an hour-long session, see it evaporate when you hit a token limit.

I call them "gods with amnesia." All the knowledge in the world. Can't remember what you told them five minutes ago. Zeus explaining the origins of the universe but forgetting it's Tuesday.

Large language models don't have memory. When you send a message, the model re-reads the entire conversation from the beginning and generates a response. Every time.

Think of it like a book. Each interaction, the author reads from page one before writing the next sentence. If the book gets too long, they skip pages in the middle.

This is the <span class="gloss" data-def="The maximum text an AI can process at once">"context window."</span> When you exceed it, older information gets pushed out.

Stanford researchers found the ["lost in the middle" problem](https://arxiv.org/abs/2307.03172): even within the context window, models perform worse at retrieving information buried in the middle of long conversations.

Tools try to manage this. Compact summarizes when context gets too long. Resume lets you pick up where you left off.

Compaction strips out context you needed. A variable name, a decision about error handling. The model contradicts decisions you'd made together. You correct it, context grows, it compacts again.

Resume gives you a summary of where you left off, filtered through compression that doesn't know what mattered to you.

People are trying to solve this. They keep a markdown file explaining key context and update it constantly. It still forgets if the file gets too long.

I don't know if this is fixable. Every session starts with context-setting. Sometimes I write handover notes. Mostly I just let it forget.

_P.S. While editing this piece, I asked Claude how long we'd been working on it._

**Me:** How long have we been writing?

**Claude:** I'd estimate 2-3 hours. The irony: I don't actually know. I don't have timestamps for when this conversation started. A god with amnesia.

_I'm sorry, what? We're literally writing about this._

I came back to this in [Temporal Blindness](/notes/temporal-blindness/).

<small>Updated December 30, 2026</small>
