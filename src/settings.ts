import { sections, toggleName } from "./sections.ts";

/** Every toggle by name. True means the section is hidden. */
export type Settings = Record<string, boolean>;

/** Loads every toggle. One that was never saved counts as off. */
export async function loadSettings(): Promise<Settings> {
  const defaults: Settings = {};
  for (const section of sections) {
    defaults[toggleName(section)] = false;
  }
  return chrome.storage.local.get(defaults);
}

/** Saves one toggle and leaves the others alone. */
export async function saveSetting(name: string, hidden: boolean): Promise<void> {
  await chrome.storage.local.set({ [name]: hidden });
}
