# Brief

What yt-declutter is, why I'm building it, and what's in and out of scope. Everything else in `docs/` builds on this.

## Background

An extension I used hid the wrong sidebar section after YouTube changed its layout. Rules based on position break that way, so this project is designed to avoid them.

## The problem

YouTube bombards me with content: Shorts, recommendations, clickbait thumbnails. I end up overwhelmed and overstimulated. I like YouTube, but I often feel like I'm wasting time or stuck in loops, and that's by design. I don't want to feel like I'm battling something I like.

I want it simpler and lower-tech. Less is more. I just want to watch the videos I came for.

## Who it's for

People like me who want YouTube to be simpler, to watch videos they like in an interface that isn't working against them.

## Why build it

- **It's my own problem, and I can solve it.** I use this every day.
- **I've always wanted to build a browser extension** and never have. It's a fun way to learn something new.
- **I can make it more reliable.** Building is the easy part. Maintenance, bugs and the cases you didn't plan for are the hard part, especially when YouTube keeps changing its page. I'm designing for that from the start.
- **It's another project built with AI, in the open.** I make the decisions and Claude Code writes the code. I review every step until I understand it. The docs record who decided what.

## Goals

**Product**
- Hide the parts of YouTube I don't want, each with its own on/off toggle.
- Keep working when YouTube rearranges its page, and make it obvious when something breaks.

**Learning**
- How browser extensions work (Manifest V3, content scripts, storage, popups).
- Testing: unit tests for the hiding rules, browser tests against the real page.
- CI: GitHub Actions, including a scheduled check that catches YouTube changes.
- TypeScript with a Vite build for an extension.

**Showing the work**
- By the end I can explain what every file does, why it's built that way, and where to look to fix something.
- A public repo with clear docs.

## Version 1

- One on/off toggle for each sidebar section (Subscriptions, You, More from YouTube, Explore, and the footer section with Report history).
- Sections are identified by a "fingerprint," a link only that section contains, not by their position.
- A separate toggle for the Shorts link, which shares the top section with Home.
- A check that shows in the popup when a section's fingerprint stops matching.
- Works in Chromium browsers. I'll test in Chrome and Brave.

## Later (not decided yet)

The rest of the feature list comes from going through YouTube page by page and writing down everything I'd want to hide or change. Likely candidates are the home feed, the video page sidebar, and a daily version of the breakage check. Publishing to the Chrome Web Store is a maybe.

## Out of scope

- The YouTube phone and TV apps, and Safari on iPhone. Extensions can't reach them.
- Other sites.
- Accounts, a server or a database.
- Syncing settings between browsers, beyond what the browser does on its own.
- Firefox, for now.

## How I'm working

A small, time-boxed side project. Every step follows the same loop. Claude explains the concept and the options, and I decide. Claude writes a small piece and walks me through it, and we see it work. Then we log what I learned and any decisions before committing.
