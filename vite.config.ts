import { defineConfig } from "vite";
import { buildCss } from "./scripts/build-css.ts";
import { sections } from "./src/sections.ts";

export default defineConfig({
  plugins: [
    {
      // Creates dist/hide.css from the section list on every build.
      name: "hide-css",
      generateBundle() {
        this.emitFile({ type: "asset", fileName: "hide.css", source: buildCss(sections) });
      },
    },
  ],
  build: {
    target: "es2022",
    // Keep the built file readable, so it can be inspected in the browser.
    minify: false,
    rolldownOptions: {
      input: "src/content.ts",
      output: {
        // A content script must be one self-contained file, with no imports.
        format: "iife",
        entryFileNames: "content.js",
      },
    },
  },
});
