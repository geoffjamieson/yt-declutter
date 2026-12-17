import { defineConfig } from "vite";

export default defineConfig({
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
