'use client';

import { Button, Tooltip } from 'umbra-ui';

export default function Demo() {
  return (
    <Tooltip content="Promotes this build to production">
      <Button variant="soft" tone="neutral">Promote</Button>
    </Tooltip>
  );
}
// ---
import { IconButton } from 'umbra-ui';
import type { Playground } from '@/lib/demo';

const Copy = () => (
  <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
    <rect x="5" y="5" width="9" height="9" rx="2" />
    <path d="M11 5V3.5A1.5 1.5 0 0 0 9.5 2h-6A1.5 1.5 0 0 0 2 3.5v6A1.5 1.5 0 0 0 3.5 11H5" />
  </svg>
);
export const playground: Playground = {
  controls: {
    side: ['top', 'right', 'bottom', 'left'],
    align: ['center', 'start', 'end'],
    sideOffset: { min: 0, max: 24, value: 6 },
    delay: { min: 0, max: 1000, step: 100, value: 400 },
    alwaysOpen: false,
    content: 'Copy deployment URL',
  },
  render: ({ alwaysOpen, ...p }) => (
    <Tooltip key={String(alwaysOpen)} {...p} open={alwaysOpen || undefined}>
      <IconButton aria-label="Copy" variant="soft"><Copy /></IconButton>
    </Tooltip>
  ),
  code: ({ alwaysOpen, side, align, sideOffset, delay, content }) =>
    [
      '<Tooltip',
      String(content).includes('"') ? `  content={${JSON.stringify(content)}}` : `  content="${content}"`,
      ...(side === 'top' ? [] : [`  side="${side}"`]),
      ...(align === 'center' ? [] : [`  align="${align}"`]),
      ...(sideOffset === 6 ? [] : [`  sideOffset={${sideOffset}}`]),
      ...(delay === 400 ? [] : [`  delay={${delay}}`]),
      ...(alwaysOpen ? ['  open'] : []),
      '>',
      '  <IconButton aria-label="Copy"><CopyIcon /></IconButton>',
      '</Tooltip>',
    ].join('\n'),
};
