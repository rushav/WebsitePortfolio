/**
 * Tiny inline emphasis syntax for copy in src/content/site.ts, rendered by
 * src/components/RichText.astro (never as raw HTML: every piece is a text node).
 *
 *   **text**             result / metric   → semibold, numbers in mono
 *   [[skill|category]]   skill keyword     → tinted + underlined in that hue
 *   __text__             my ownership/role → accent underline
 *
 * Categories: autonomy, manip, perception, mech, software. Marks don't nest.
 * Anything malformed (unknown category, a stray `**`, `[[`, `]]` or `__`)
 * fails the build, so raw markers can never reach the page.
 */
import type { CategoryKey } from './category';

export type RichToken =
  | { kind: 'text' | 'metric' | 'own'; text: string }
  | { kind: 'skill'; text: string; cat: CategoryKey };

const CATS: readonly CategoryKey[] = ['autonomy', 'manip', 'perception', 'mech', 'software'];
const MARK = /\*\*(.+?)\*\*|\[\[([^\]|]+)\|([a-z]+)\]\]|__(.+?)__/g;
const STRAY = /\*\*|\[\[|\]\]|__/;

export function parseRich(src: string): RichToken[] {
  const out: RichToken[] = [];
  let last = 0;
  const text = (s: string) => {
    if (!s) return;
    if (STRAY.test(s)) throw new Error(`RichText: unmatched marker in "${src}"`);
    out.push({ kind: 'text', text: s });
  };
  for (const m of src.matchAll(MARK)) {
    text(src.slice(last, m.index));
    if (m[1] !== undefined) out.push({ kind: 'metric', text: m[1] });
    else if (m[4] !== undefined) out.push({ kind: 'own', text: m[4] });
    else {
      const cat = m[3] as CategoryKey;
      if (!CATS.includes(cat)) throw new Error(`RichText: unknown skill category "${m[3]}" in "${src}"`);
      out.push({ kind: 'skill', text: m[2], cat });
    }
    last = m.index! + m[0].length;
  }
  text(src.slice(last));
  return out;
}

/** The copy with every marker removed: for meta tags, aria labels and checks. */
export const plainText = (src: string): string => parseRich(src).map((t) => t.text).join('');

/** Splits a metric into number runs (set in mono) and the words around them. */
export function splitNumbers(s: string): { text: string; num: boolean }[] {
  const parts: { text: string; num: boolean }[] = [];
  let last = 0;
  for (const m of s.matchAll(/[±+−]?\d(?:[\d,.]*\d)?[%×+]?/g)) {
    if (m.index! > last) parts.push({ text: s.slice(last, m.index), num: false });
    parts.push({ text: m[0], num: true });
    last = m.index! + m[0].length;
  }
  if (last < s.length) parts.push({ text: s.slice(last), num: false });
  return parts;
}
