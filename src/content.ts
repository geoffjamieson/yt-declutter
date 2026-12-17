import { sections } from "./sections";

// There are no settings yet, so every section in the list is hidden.
for (const section of sections) {
  document.documentElement.setAttribute(`hide-${section.id}`, "true");
}
