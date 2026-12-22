'use client';

import { Logo3D } from 'umbra-ui/3d';

export default function Demo() {
  return <Logo3D aria-label="Umbra" style={{ width: 220 }} />;
}
// ---
import type { Example, Playground } from '@/lib/demo';

export const playground: Playground = {
  controls: { depth: { min: 0.02, max: 0.5, step: 0.02, value: 0.18 }, quality: ['medium', 'low', 'high'], motion: true },
  render: (p) => <Logo3D aria-label="Umbra (playground)" style={{ width: 220 }} {...p} />,
  code: { attrs: 'aria-label="Umbra"' },
};
export const examples: Example[] = [
  { title: 'Custom path', render: () => <Logo3D aria-label="Diamond" path="M50 5 95 50 50 95 5 50Z M50 30 30 50 50 70 70 50Z" depth={0.3} style={{ width: 180 }} /> },
  { title: 'Static fallback', description: 'The same path as an SVG.', render: () => <Logo3D aria-label="Umbra (static)" reducedMotion="always" style={{ width: 180 }} /> },
];
