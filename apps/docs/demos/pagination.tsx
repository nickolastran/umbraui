'use client';

import { Pagination } from 'umbra-ui';

export default function Demo() {
  return <Pagination count={12} defaultPage={5} />;
}
// ---
import type { Playground } from '@/lib/demo';

export const playground: Playground = {
  controls: { size: ['md', 'sm', 'lg'], count: { min: 1, max: 50, value: 20 }, siblings: { min: 0, max: 3, value: 1 } },
  render: (p) => <Pagination key={p.count} {...p} />,
};
