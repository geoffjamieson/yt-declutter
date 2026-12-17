# Planning notes

Everything decided during the first planning session (Dec 16, 2026) that doesn't have a permanent home yet. Each item moves into its proper doc as that doc gets written. Delete this file once it's empty.

## Decisions so far

| Decision | Who | Notes |
|---|---|---|
| Identify sidebar sections by a fingerprint link, not by position | Claude proposed, Geoff agreed | Position breaks when YouTube adds or moves a section. First decision record. See `research/sidebar.md`. |
| TypeScript with a Vite build | Claude recommended, Geoff chose | Plain JS with no build was the alternative. |
| Chromium only for version 1 | Geoff | One build covers Chrome, Brave, Edge, Arc. Test in Chrome and Brave. Firefox later, maybe. |
| Public GitHub repo from day one | Geoff | |
| Chrome Web Store | Geoff | A maybe, eventually. |
| Build everything from scratch | Claude proposed, Geoff agreed | Never quote or copy another extension's code or CSS. |
| No back end or database | Geoff | Nothing in scope needs one. |
| Small, time-boxed side project | Geoff | No fixed deadline. |
| Project name `yt-declutter` | Geoff | Working name, easy to change. |

**Proposed, not decided:** the daily breakage check reads the page with a script (does each fingerprint match exactly one section, is there a section nothing matches) instead of using AI or screenshots. AI could come in later to suggest fingerprints for new sections. Geoff's first idea was an AI routine that screenshots and maps the sidebar.

## The working loop

Goes into the repo `CLAUDE.md` as the main rule. Geoff doesn't type the code but wants to know what every file does, why, and where to look to fix it.

1. **Before code:** Claude explains the concept and the options. Geoff decides.
2. **Code:** Claude writes one small piece, a file or function, not a whole feature.
3. **Walkthrough:** Claude explains what each part does and why. Geoff asks questions and pushes back.
4. **See it work:** run it in the browser or a test.
5. **Write it down:** concepts to the learning log, decisions to the decision log, then commit.

## Planned docs

- `docs/brief.md`: written and reviewed.
- `docs/roadmap.md`: features and milestones, each with a short done checklist. Comes from the feature research.
- `docs/architecture.md`: how the pieces fit.
- `docs/decisions/`: one short record per decision, covering context, options, what was chosen, who chose it, and trade-offs.
- `docs/learning-log.md`: concepts as they come up, explained in plain language.
- `docs/research/`: findings from looking at YouTube's page.
- `README.md`: with the "AI use" section from the global CLAUDE.md.
- `CLAUDE.md`: the working loop, the doc rules, and the build-from-scratch rule. Ask Geoff before writing it.

Writing style follows the global rules (no arrows, em dashes or tildes).

## Architecture starting points

The common pattern for extensions like this, to explain and decide on during the architecture step:

- A **content script** runs on YouTube pages, reads saved settings, and sets one attribute per setting on the `<html>` element (for example `hide-explore="true"`).
- A **stylesheet** hides elements only when their attribute is on, so toggling a setting needs no page reload.
- **JavaScript only where CSS can't do the job:** turning autoplay off, redirects, editing the tab title.
- A **popup** with the toggles, saving to extension storage.

## Feature research inputs

Things an extension like this commonly offers, as a starting list for the page-by-page research. Not a commitment to build any of them.

- **Home:** home feed, redirect home to Subscriptions.
- **Video page:** recommended sidebar, end screen, cards, autoplay, live chat, playlists, comments, description, channel info, action bar, mixes, merch and ticket shelves.
- **Site-wide:** Shorts, notifications bell, header, search results, Trending/Explore, the sidebar sections.

## Next steps

1. First commit, with the brief, the sidebar research and these notes.
2. Architecture and the first decision records.
3. Repo `CLAUDE.md`, then create the GitHub repo.
4. Build the smallest working piece, an extension that only hides More from YouTube, with no popup or settings. Load it in Brave.
5. Finish version 1. Add the popup and one saved toggle, then the other sections, then Shorts (how to target it is still open). Write tests along the way.
6. Feature research. Go page by page in the Playwright browser (home, a video, search, a channel, Shorts) and list each distracting element, its fingerprint, and whether it gets a toggle.
7. Write `docs/roadmap.md` from the research.
