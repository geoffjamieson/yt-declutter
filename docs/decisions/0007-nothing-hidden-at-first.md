# 7. Hide nothing on first install

**Date:** Dec 17, 2026
**Who:** Claude recommended, Geoff chose

## Context

The extension needs a starting state before anyone has touched a toggle.

## Options

- **Nothing hidden.** YouTube looks normal until a toggle is turned on.
- **Some sections hidden.** It does something right away, but people may wonder where things went.

## Decision

Start with every toggle off. A toggle that was never saved counts as off, so sections added later also start visible.

## Trade-offs

- The extension appears to do nothing until the popup is opened.
