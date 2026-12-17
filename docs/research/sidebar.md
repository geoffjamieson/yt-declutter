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
- **More from YouTube** also holds YouTube Labs (`/labs`). It isn't used as a fingerprint, because the other three links already identify the section and hiding the section hides Labs too.
- **Shorts** has no link address. Signed out, its entry in section 1 is an `a` element with `title="Shorts"` and no `href`, so the title may be a way to target it. Still to check signed in.
- Headings are translated into the user's language, and links aren't, which is why fingerprints use links.
- On browse pages (Home, Subscriptions, History) the sidebar is open. On a video page it moves into the ☰ menu, but it's the same element.

## Signed out

Checked Dec 17, 2026, on the home page. The sidebar has four sections instead of six.

| # | Section | Links |
|---|---|---|
| 1 | Home, Shorts, Subscriptions, You and History together | `/`, `/feed/subscriptions`, `/feed/you`, `/feed/history` |
| 2 | Explore | `/feed/storefront?bp=...`, plus channel links |
| 3 | More from YouTube | `/premium`, `https://music.youtube.com/`, `https://www.youtubekids.com/...`, `/labs` |
| 4 | Report history | `/reporthistory` |

- Subscriptions and You share a section with Home, so hiding either one by section would hide Home too.
- The `/feed/storefront` link has extra text on the end, so its selector should use "starts with" (`^=`), not an exact match.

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
