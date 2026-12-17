import { sections, toggleName } from "./sections.ts";

// There are no settings yet, so every section in the list is hidden.
for (const section of sections) {
  document.documentElement.setAttribute(toggleName(section), "true");
}
