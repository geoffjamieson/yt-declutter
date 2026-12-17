# 4. Check for breakage inside the extension first

**Date:** Dec 17, 2026
**Who:** Geoff asked how we'd catch silent failures. Claude proposed the check, Geoff agreed

## Context

When YouTube changes a link, the CSS stops matching and nothing reports it. Making breakage obvious is one of the project's goals.

## Options

- **A script inside the extension.** It counts how many sidebar sections match each fingerprint while I use YouTube, and the popup shows any problem.
- **A daily script in GitHub Actions.** It runs the same count on a schedule, so a break shows up without opening the popup. It would be signed out, where the sidebar is likely different, and YouTube may block automated visits.
- **An AI routine that screenshots and maps the sidebar.** This was Geoff's first idea. Counting matches answers the same question with a plain script.

## Decision

Build the check inside the extension at the end of version 1. It tests the page I actually see, signed in. The daily check may come later, and AI could later suggest fingerprints for new sections.

| Result | Meaning |
|---|---|
| Exactly one match | Working |
| No matches | YouTube changed the link or removed the section |
| More than one match | The fingerprint is too broad |
| A section that no fingerprint matches | YouTube added something new |

Hidden sections still count, because CSS hides them without removing them from the page.

## Trade-offs

- It only runs when I use YouTube, and I only see the result in the popup.
- It has to wait until the sidebar has loaded, or it would report sections as missing when they aren't.
