import { sections, toggleName } from "./sections.ts";
import { loadSettings } from "./settings.ts";

/** Makes the attributes on <html> match the saved toggles. The stylesheet does the hiding. */
async function applySettings(): Promise<void> {
  const settings = await loadSettings();
  for (const section of sections) {
    const name = toggleName(section);
    if (settings[name]) {
      document.documentElement.setAttribute(name, "true");
    } else {
      document.documentElement.removeAttribute(name);
    }
  }
}

// Run once when the page loads, then again whenever a toggle is saved.
applySettings();
chrome.storage.onChanged.addListener(applySettings);
