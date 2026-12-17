# 6. Save settings on this computer

**Date:** Dec 17, 2026
**Who:** Claude recommended, Geoff chose

## Context

The popup forgets everything when it closes, so each toggle has to be saved. The browser gives extensions more than one place to do that.

## Options

- **`storage.local`.** Stays on this computer. Simple, with no syncing to think about.
- **`storage.sync`.** Can follow the browser account between computers, but limits how often settings can be saved. We haven't confirmed that Brave syncs it.

## Decision

Use `storage.local` for the toggles and for the breakage check results, which describe the page in this browser. Each toggle is saved under its own name, such as `hide-explore`, which is also the attribute on `<html>`.

## Trade-offs

- Settings have to be set again on another computer.
- The extension needs the `storage` permission, which doesn't add an install warning.
