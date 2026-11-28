import type { CategoryId, FaqLang } from '../../core/constants';

/** Data a page gets from its loader (prerendered into the HTML, no other content in the bundle). */

export interface NavCategory {
  id: CategoryId;
  name: string;
  url: string;
  count: number;
}

export interface QuestionLink {
  id: string;
  title: string;
  url: string;
  description?: string;
  /** language of the linked page, when it differs from the page language (missing translation) */
  lang?: FaqLang;
  /** category name (used to group untranslated questions) */
  category?: string;
}

export type PageView =
  | { kind: 'overview'; sections: { category: NavCategory; questions: QuestionLink[] }[]; untranslated: QuestionLink[] }
  | { kind: 'category'; category: NavCategory; questions: QuestionLink[]; untranslated: QuestionLink[] }
  | {
      kind: 'question';
      id: string;
      title: string;
      html: string;
      text: string;
      checked?: string;
      category: NavCategory;
      related: QuestionLink[];
      /** the category has more questions than listed in related */
      relatedMore: boolean;
      prev?: QuestionLink;
      next?: QuestionLink;
    };

export interface PageData {
  lang: FaqLang;
  siteTitle: string;
  subtitle: string;
  /** translator credit of this language, shown above the footer */
  credit?: string | undefined;
  categories: NavCategory[];
  view: PageView;
  /** absolute path of this page (canonical) */
  path: string;
  /** same page in other languages */
  alternates: Partial<Record<FaqLang, string>>;
  /** target of the language switch per language: the same page, else its category, else the overview (U-06) */
  switchTo: Record<FaqLang, string>;
  title: string;
  description: string;
}
