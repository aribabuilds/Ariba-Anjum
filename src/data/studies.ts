// Studies: subjects → subsections → topics.
// Mark a topic `done: true` when it's covered; every ring adds up from here.

export interface Topic {
  title: string;
  done: boolean;
}

export interface Subsection {
  title: string;
  topics: Topic[];
}

export interface Subject {
  title: string;
  /** Optional line under the title, e.g. what an abbreviation stands for */
  subtitle?: string;
  subsections: Subsection[];
}

export const subjects: Subject[] = [
  {
    title: 'Cutting Edge Research',
    subsections: [],
  },
  {
    title: 'Signals and Systems',
    subsections: [
      {
        title: 'Building Foundations',
        topics: [{ title: 'Introduction to Signals', done: true }],
      },
    ],
  },
  {
    title: 'DS for DS',
    subtitle: 'Data Science for Dynamical Systems',
    subsections: [],
  },
  {
    title: 'Computer Architecture',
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
