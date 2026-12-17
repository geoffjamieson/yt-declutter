import type { SidebarSection } from "../src/sections";

/** Turns the section list into CSS, with one hiding rule per section. */
export function buildCss(sections: SidebarSection[]): string {
  return sections.map(hidingRule).join("\n");
}

function hidingRule(section: SidebarSection): string {
  return `html[hide-${section.id}="true"] ytd-guide-section-renderer:has(
  ${section.links.join(",\n  ")}
) {
  display: none !important;
}
`;
}
