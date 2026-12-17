# yt-declutter

A Chromium extension that hides the parts of YouTube you don't want, each with its own toggle. Start with `docs/brief.md` for scope and `docs/architecture.md` for how it fits together.

## The working loop

Geoff makes the decisions and Claude writes the code. Geoff should end up knowing what every file does, why, and where to look to fix it.

1. **Before code:** Claude explains the concept and the options, with a recommendation. Geoff decides.
2. **Code:** Claude writes one small piece, a file or function, not a whole feature.
3. **Walkthrough:** Claude explains what each part does and why. Geoff asks questions and pushes back.
4. **See it work:** run it in the browser or a test.
5. **Write it down:** update the docs below, then offer to commit.

## Code rules

- Build everything from scratch. Never read, quote or copy another extension's code or CSS.
- Identify sidebar sections by fingerprint links, never by position or heading text.
- Every section and its fingerprints live in `src/sections.ts`. Never edit the generated CSS.
- Hide things with CSS. Use JavaScript only when CSS can't do the job.
- Ask before adding a dependency or a browser permission.

## Docs

Updating these as part of the loop doesn't need a separate yes. Show Geoff what changed before committing.

- `docs/decisions/`: one numbered record per decision, with who decided.
- `docs/learning-log.md`: new concepts, explained in plain language.
- `docs/architecture.md`: update when a part is added, moved or removed.
- `docs/research/`: what YouTube's page looks like, with the date it was checked.
- `docs/brief.md`: changes only when Geoff changes the scope.

This repo is public. Keep the docs about this project, with no personal or career details, and don't name or criticize other extensions.
