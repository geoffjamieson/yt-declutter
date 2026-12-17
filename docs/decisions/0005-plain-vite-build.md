# 5. Build with TypeScript and plain Vite

**Date:** Dec 17, 2026
**Who:** Claude recommended, Geoff chose

## Context

The browser can't run TypeScript, so a build step has to turn `src/` into plain files. Vite is designed for websites, which can load code from several files. A content script has to be one self-contained file, so Vite needs extra setup either way.

## Options

- **Plain JavaScript with no build.** The least setup, but no type checking, and nothing to create the CSS from the section list.
- **Plain Vite with our own config.** We write a short config and the manifest by hand. The popup will need a second build, and the extension has to be reloaded by hand after each change.
- **Vite plus the CRXJS plugin.** Less setup and automatic refresh, but we'd depend on the plugin keeping up with Vite.
- **The WXT framework.** Handles the manifest, reloading and several browsers, but uses its own file layout and generates the manifest.

## Decision

Use TypeScript and plain Vite with our own config. The extension is small, and learning how extensions work is one of the goals. The plugin and the framework hide the parts worth learning. Moving to CRXJS later is still possible.

## Trade-offs

- There's more config to maintain, and the popup will add to it.
- Every change needs a manual reload in the browser.
- `vite` and `typescript` are dependencies, but only for building. Neither ships in the extension.
