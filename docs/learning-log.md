# Learning log

Concepts that came up while building yt-declutter, explained in plain language. Newest at the bottom.

## Dec 17, 2026: the first working piece

**Manifest.** Every extension has a `manifest.json`. The browser reads it first to learn the extension's name, which sites it runs on and which files to load.

**Content script.** A script that the extension runs inside someone else's page. Ours runs on youtube.com and can read and change that page.

**Build step.** The browser can't run TypeScript, so a build turns `src/` into plain files in `dist/`. The browser loads `dist/`, which is why a code change does nothing until the next build and an extension reload.

**Bundling.** Our code is split across files that import each other, but a content script has to arrive as one file. Vite follows the imports and combines everything into `content.js`.

**Marker plus CSS.** The content script sets an attribute on the `<html>` element, and the CSS rule only applies when that attribute is there. The script never has to find or hide the section itself.

**`:has()`.** A CSS selector that picks an element by what's inside it. We use it to say "the sidebar section that contains this link."

**Attribute selectors.** `a[href="/premium"]` matches a link address exactly. `a[href^="https://music.youtube.com"]` matches any address that starts with that text.
