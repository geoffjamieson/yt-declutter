# The sidebar

What YouTube's left sidebar looks like in the page code, how each section can be identified, and why position isn't a safe way to do it. Checked Dec 16, 2026, on youtube.com while signed in, desktop layout.

## Structure

The full sidebar is a `ytd-guide-renderer`. Inside it, `#sections` holds one `ytd-guide-section-renderer` per section, followed by some plain `div`s. Two other `#sections` elements also exist on the page (three in total), so selectors should scope to the section element rather than rely on `#sections` alone.

Some sections have a visible heading and some don't, but all six are section elements in the code.

| # | Section | Heading | Fingerprint link |
|---|---|---|---|
| 1 | Home and Shorts | none | `/` |
| 2 | Subscriptions | none (the "Subscriptions" row acts as one) | `/feed/subscriptions` |
| 3 | You | none (the "You" row acts as one) | `/feed/you`, `/feed/history` |
| 4 | More from YouTube | More from YouTube | `/premium`, `https://music.youtube.com/`, `https://www.youtubekids.com/...` |
| 5 | Explore | Explore | `/feed/storefront` (Movies & TV) |
| 6 | Report history | none | `/reporthistory` |

Notes:

- **Subscriptions** also holds one link per subscribed channel (`/@...` or `/channel/...`).
- **Explore**'s Music and Live entries are channel links, not feed links, so `/feed/storefront` is the most distinctive one.
- **Shorts** didn't show up as a link in section 1. How to target it on its own is still open.
- Headings are translated into the user's language, and links aren't, which is why fingerprints use links.
- On browse pages (Home, Subscriptions, History) the sidebar is open. On a video page it moves into the ☰ menu, but it's the same element.

## Why not position

The sidebar currently ends with More from YouTube, Explore, Report history. A rule that picks "the second-to-last section" hits Explore today, and would hit a different section if YouTube added or moved one near the bottom.

Instead, pick the section by what it contains. This selector was tested live in the Playwright browser. It matched only More from YouTube, and Explore stayed visible.

```css
ytd-guide-section-renderer:has(
  a[href^="https://music.youtube.com"],
  a[href^="https://www.youtubekids.com"],
  a[href="/premium"]
) {
  display: none !important;
}
```

Listing three links means it keeps working if YouTube drops any one of them.
