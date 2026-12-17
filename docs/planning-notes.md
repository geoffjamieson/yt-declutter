# Planning notes

Everything decided during the first planning session (Dec 16, 2026) that doesn't have a permanent home yet. Each item moves into its proper doc as that doc gets written. Delete this file once it's empty.

## Decisions so far

| Decision | Who | Notes |
|---|---|---|
| Chromium only for version 1 | Geoff | One build covers Chrome, Brave, Edge, Arc. Test in Chrome and Brave. Firefox later, maybe. |
| Public GitHub repo from day one | Geoff | |
| Chrome Web Store | Geoff | A maybe, eventually. |
| Build everything from scratch | Claude proposed, Geoff agreed | Never quote or copy another extension's code or CSS. |
| No back end or database | Geoff | Nothing in scope needs one. |
| Small, time-boxed side project | Geoff | No fixed deadline. |
| Project name `yt-declutter` | Geoff | Working name, easy to change. |

## Planned docs

- `docs/brief.md`: written and reviewed.
- `docs/roadmap.md`: features and milestones, each with a short done checklist. Comes from the feature research.
- `docs/architecture.md`: how the pieces fit.
- `docs/decisions/`: one short record per decision, covering context, options, what was chosen, who chose it, and trade-offs.
- `docs/learning-log.md`: concepts as they come up, explained in plain language.
- `docs/research/`: findings from looking at YouTube's page.
- `README.md`: with the "AI use" section from the global CLAUDE.md.

Writing style follows the global rules (no arrows, em dashes or tildes).

## Feature research inputs

Things an extension like this commonly offers, as a starting list for the page-by-page research. Not a commitment to build any of them.

- **Home:** home feed, redirect home to Subscriptions.
- **Video page:** recommended sidebar, end screen, cards, autoplay, live chat, playlists, comments, description, channel info, action bar, mixes, merch and ticket shelves.
- **Site-wide:** Shorts, notifications bell, header, search results, Trending/Explore, the sidebar sections.

## Notes for later

- **Popup design:** it's plain on purpose. Design it once the version 1 features are done.
- **Browser tests:** so far the built extension has been tested on the real YouTube page in a temporary, signed-out Brave profile. That's a starting point for the automated browser tests.

## Next steps

1. Write `README.md`, including the "AI use" section. Ask Geoff which decisions to list there.
2. Finish version 1. Add the other sections, and decide what Subscriptions and You do when signed out, where they share a section with Home. Then add Shorts (how to target it is still open), then the breakage check. Write tests along the way.
3. Feature research. Go page by page in the Playwright browser (home, a video, search, a channel, Shorts) and list each distracting element, its fingerprint, and whether it gets a toggle.
4. Write `docs/roadmap.md` from the research.
