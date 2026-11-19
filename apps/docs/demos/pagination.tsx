'use client';

import { Pagination } from 'umbra-ui';

export default function Demo() {
  return <Pagination count={12} defaultPage={5} />;
}
// ---
import type { Playground } from '@/lib/demo';

export const playground: Playground = {
  controls: { size: ['md', 'sm', 'lg'], count: '20', siblings: '1' },
  render: (p) => <Pagination key={`${p.count}-${p.siblings}`} size={p.size} count={Number(p.count) || 1} siblings={Number(p.siblings) || 0} />,
};
