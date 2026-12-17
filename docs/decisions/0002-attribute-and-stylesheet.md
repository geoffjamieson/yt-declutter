# 2. Hide sections with an attribute and a stylesheet

**Date:** Dec 17, 2026
**Who:** Claude recommended, Geoff chose

## Context

When a toggle is on, its section has to disappear and stay hidden while YouTube loads and rebuilds parts of the page.

## Options

- **Attribute plus stylesheet.** The content script sets one attribute per setting on the `<html>` element, such as `hide-explore="true"`. The stylesheet hides a section only when its attribute is on.
- **Script-written CSS.** The script builds a stylesheet from the settings and rewrites it on each change. It works, but the rules are harder to read and inspect.
- **Script hides each element.** The script finds each section and hides it directly. It has to keep watching the page and hiding things again.

## Decision

Use the attribute plus stylesheet. CSS applies to new elements automatically, and a toggle takes effect without a page reload. When something isn't hidden, either the attribute is missing or the selector no longer matches.

## Trade-offs

- Reading settings takes a moment, so a hidden section could flash when the page loads. The script runs as early as possible. In a signed-out test in Brave on Dec 17, 2026, the attribute was set about 0.2 seconds into the load and the section appeared after about 0.9 seconds or more, so nothing flashed.
- If a selector stops matching, nothing reports it. Record 4 covers that.
