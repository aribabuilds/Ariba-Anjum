export interface Section {
  slug: string;
  title: string;
}

export const sections: Section[] = [
  { slug: 'studies', title: 'Studies' },
  { slug: 'business-analysis', title: 'Business Analysis' },
  { slug: 'automations', title: 'Automations' },
];

/**
 * A torn-paper clip-path: jagged top and bottom edges (or left and right),
 * deterministic per seed so every build looks the same.
 */
export function tornEdges(seed: number, sides: 'tb' | 'lr' = 'tb', depth = 9, steps = 48): string {
  let s = seed;
  const rnd = () => {
    s = (s * 16807) % 2147483647;
    return s / 2147483647;
  };
  const pts: string[] = [];
  if (sides === 'tb') {
    for (let i = 0; i <= steps; i++) pts.push(`${((i / steps) * 100).toFixed(2)}% ${(rnd() * depth).toFixed(1)}px`);
    for (let i = steps; i >= 0; i--) pts.push(`${((i / steps) * 100).toFixed(2)}% calc(100% - ${(rnd() * depth).toFixed(1)}px)`);
  } else {
    for (let i = 0; i <= steps; i++) pts.push(`calc(100% - ${(rnd() * depth).toFixed(1)}px) ${((i / steps) * 100).toFixed(2)}%`);
    for (let i = steps; i >= 0; i--) pts.push(`${(rnd() * depth).toFixed(1)}px ${((i / steps) * 100).toFixed(2)}%`);
  }
  return `polygon(${pts.join(', ')})`;
}
