# 3. Keep every section in one list

**Date:** Dec 17, 2026
**Who:** Claude recommended, Geoff chose

## Context

The stylesheet, the popup, the breakage check and the tests all need to know the sections and their fingerprints. If the check and the stylesheet used different links, the check could pass while the hiding was broken.

## Options

- **One TypeScript list that everything reads.** The build creates the CSS from it.
- **Handwritten CSS plus a separate list.** The CSS is simpler to read, but every fix has to be made twice.

## Decision

Keep one TypeScript file that holds every section, with its id, label and fingerprint links. When YouTube changes a link, the fix is one line.

## Trade-offs

- The build needs an extra step to create the CSS.
- The final CSS is generated, so changes go in the list and never in the CSS file.
