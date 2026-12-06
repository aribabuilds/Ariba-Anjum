export interface Chapter {
  number: number;
  slug: string;
  title: string;
}

export const chapters: Chapter[] = [
  { number: 1, slug: 'chapter-1', title: 'What I already know' },
  { number: 2, slug: 'chapter-2', title: "What I don't know yet and want to learn" },
  { number: 3, slug: 'chapter-3', title: 'What I must unlearn to reach excellence' },
];

/** Builds a link that works under the site's base path (e.g. /Ariba-Anjum/). */
export function pageUrl(path = ''): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  return path ? `${base}/${path}/` : `${base}/`;
}
