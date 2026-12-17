import { sections, toggleName } from "../sections.ts";
import { loadSettings, saveSetting } from "../settings.ts";

const list = document.querySelector("#toggles")!;
const settings = await loadSettings();

for (const section of sections) {
  const name = toggleName(section);

  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  checkbox.checked = settings[name];
  checkbox.addEventListener("change", () => saveSetting(name, checkbox.checked));

  const label = document.createElement("label");
  label.append(checkbox, section.label);
  list.append(label);
}
