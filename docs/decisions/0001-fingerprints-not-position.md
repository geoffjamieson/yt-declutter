# 1. Identify sidebar sections by fingerprint, not position

**Date:** Dec 16, 2026
**Who:** Claude proposed, Geoff agreed

## Context

Each sidebar section needs a rule that finds it on the page. YouTube adds and moves sections, and that already broke an extension I used. The page details are in `../research/sidebar.md`.

## Options

- **Position**, such as "the second-to-last section." Short to write, but it points at the wrong section as soon as YouTube adds one.
- **Heading text**, such as "Explore." Headings are translated into the user's language, and some sections don't have one.
- **Fingerprint**, a link that only that section contains. Links aren't translated, and they stay with the section when it moves.

## Decision

Use fingerprints. Where a section has more than one distinctive link, list several so it still matches if YouTube drops one.

## Trade-offs

- A fingerprint stops matching if YouTube changes or removes the link. Record 4 covers how we notice.
- The Shorts link has no known fingerprint yet.
