import type { Manifest, ReferenceEntry } from "@di/schema";
import raw from "../../../references/manifest/manifest.json";

declare const __SHOW_CAPTURES__: boolean;

export const manifest = raw as unknown as Manifest;
export const showCaptures = __SHOW_CAPTURES__;
export const captureUrl = (path: string) => path.replace(/^references/, "");

export const EVIDENCE: Record<ReferenceEntry["evidenceType"], { label: string; meaning: string; tone: "success" | "info" | "neutral" | "warning" }> = {
  "production-app": { label: "Live product", meaning: "Captured from a usable product interface.", tone: "success" },
  "production-docs": { label: "Live docs", meaning: "Captured from live documentation.", tone: "info" },
  "production-marketing": { label: "Marketing", meaning: "A live marketing page. It does not prove in-product behaviour.", tone: "neutral" },
  publication: { label: "Publication", meaning: "Research or an editorial article.", tone: "neutral" },
  "secondary-analysis": { label: "Secondary", meaning: "Someone else's analysis of a product.", tone: "neutral" },
  concept: { label: "Concept", meaning: "Never shipped. Not evidence of usability.", tone: "warning" },
};
/** "data-table" becomes "Data table". */
export const humanize = (id: string) => {
  const text = id.replaceAll("-", " ").replace(/^(ai|kpi)\b/, (word) => word.toUpperCase());
  return text.charAt(0).toUpperCase() + text.slice(1);
};
