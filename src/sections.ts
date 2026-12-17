/** One section of YouTube's sidebar. */
export interface SidebarSection {
  /** Used in the attribute name, so "explore" becomes "hide-explore". */
  id: string;
  /** The name shown next to the toggle. */
  label: string;
  /** CSS selectors for links that only this section contains. One match is enough. */
  links: string[];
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
