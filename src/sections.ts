/** One section of YouTube's sidebar. */
export interface SidebarSection {
  /** A short name for the code to use, such as "explore". */
  id: string;
  /** The name shown next to the toggle. */
  label: string;
  /** CSS selectors for links that only this section contains. One match is enough. */
  links: string[];
}

/** The name of a section's toggle, such as "hide-explore". It's the storage key and the attribute on <html>. */
export function toggleName(section: SidebarSection): string {
  return `hide-${section.id}`;
}

export const sections: SidebarSection[] = [
  {
    id: "more-from-youtube",
    label: "More from YouTube",
    links: [
      'a[href="/premium"]',
      'a[href^="https://music.youtube.com"]',
      'a[href^="https://www.youtubekids.com"]',
    ],
  },
];
