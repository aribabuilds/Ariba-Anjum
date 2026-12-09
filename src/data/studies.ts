// Studies: subjects → subsections → topics.
// Mark a topic `done: true` when it's covered; every ring adds up from here.

export interface Topic {
  title: string;
  /** Small note under the title, e.g. which videos to watch */
  note?: string;
  done: boolean;
}

export interface Subsection {
  title: string;
  topics: Topic[];
}

export interface Subject {
  /** URL part: /studies/<slug>/ */
  slug: string;
  title: string;
  subsections: Subsection[];
}

export const subjects: Subject[] = [
  {
    slug: 'advanced-signals-and-systems',
    title: 'Advanced Signals and Systems',
    subsections: [
      {
        title: 'Building Foundations',
        topics: [
          { title: 'What is a signal?', note: 'Neso 1, 2', done: true },
          { title: 'Time shifting', note: 'Neso 7 (opt. 8)', done: false },
          { title: 'Time scaling', note: 'Neso 5 (opt. 6)', done: false },
          { title: 'Time reversal', note: 'Neso 9', done: false },
          { title: 'Combined: x(−2t + 4)', note: 'Neso 10, 11 (opt. 12, 13)', done: false },
          { title: 'Even and odd signals', note: 'Neso 14, 15 (opt. 17)', done: false },
          { title: 'Even and odd rules', note: 'Neso 16', done: false },
          { title: 'Periodic signals and ω', note: 'Neso 21, 23', done: false },
          { title: 'Period of a sum', note: 'Neso 23 (opt. 22, 24)', done: false },
          { title: 'Recap', note: 'then practise', done: false },
        ],
      },
    ],
  },
  {
    slug: 'computer-architecture',
    title: 'Computer Architecture',
    subsections: [],
  },
  {
    slug: 'cutting-edge-research',
    title: 'Cutting Edge Research',
    subsections: [],
  },
  {
    slug: 'data-science-for-dynamical-systems',
    title: 'Data Science for Dynamical Systems',
    subsections: [],
  },
];

export interface Progress {
  done: number;
  total: number;
}

export function progressOf(topics: Topic[]): Progress {
  return { done: topics.filter((t) => t.done).length, total: topics.length };
}

export function subjectProgress(subject: Subject): Progress {
  return progressOf(subject.subsections.flatMap((s) => s.topics));
}

export function overallProgress(all: Subject[] = subjects): Progress {
  return progressOf(all.flatMap((s) => s.subsections.flatMap((ss) => ss.topics)));
}

export const topicsLabel = (total: number) => (total === 1 ? 'topic done' : 'topics done');
