/** One search document per question; short keys keep the index file small. */
export interface SearchDoc {
  id: string;
  /** title */
  t: string;
  /** page URL */
  u: string;
  /** category name */
  c: string;
  /** answer as plain text */
  x: string;
  /** extra search words (synonyms, colloquial terms) */
  k?: string;
  /** language of the page when it is a fallback for a missing translation ("en") */
  l?: string;
}
