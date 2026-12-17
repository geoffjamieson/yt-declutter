import { defineConfig } from "vite";

// The popup is a normal web page, so it gets its own build. It runs after the main one.
export default defineConfig({
  root: "src/popup",
  // Use relative paths, since the page is loaded from inside the extension.
  base: "./",
  // The main build already copied public/.
  publicDir: false,
  build: {
    target: "es2022",
    minify: false,
    modulePreload: false,
    outDir: "../../dist",
    // Keep the files from the main build.
    emptyOutDir: false,
    rolldownOptions: {
      input: "src/popup/popup.html",
      output: {
        entryFileNames: "popup.js",
        assetFileNames: "popup.[ext]",
      },
    },
  },
});
