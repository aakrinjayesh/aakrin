/**
 * Business facts carry a validation status. Only `confirmed` facts may render.
 *
 * Unconfirmed facts are recorded here (rather than deleted) so the team can see
 * what is waiting for validation, but they must never reach the page: always
 * read lists through `confirmed()`. No placeholders are shown to visitors.
 */
export type FactStatus = "confirmed" | "unconfirmed";

export interface Fact {
  status: FactStatus;
  /** Internal note: source of the fact or what is missing. Never rendered. */
  note?: string;
}

export function confirmed<T extends Fact>(items: readonly T[]): T[] {
  return items.filter((item) => item.status === "confirmed");
}

export function isConfirmed<T extends Fact>(item: T | undefined): item is T {
  return item?.status === "confirmed";
}

/** Copy with optional links: plain strings, or { label, href } for a link (components/ui/rich-text). */
export type Inline = string | { label: string; href: string };

/** The same copy as plain text, e.g. for structured data. */
export function inlineToText(parts: readonly Inline[]): string {
  return parts.map((part) => (typeof part === "string" ? part : part.label)).join("");
}

export interface ImageAsset {
  /** Path under /public */
  src: string;
  width: number;
  height: number;
}
