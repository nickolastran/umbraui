'use client';

import { Divider, Inline } from 'umbra-ui';

export default function Demo() {
  return (
    <Inline gap="3">
      <span>Docs</span>
      <Divider orientation="vertical" />
      <span>API</span>
      <Divider orientation="vertical" />
      <span>Changelog</span>
    </Inline>
  );
}
// ---
import { Stack } from 'umbra-ui';
import type { Example, Playground } from '@/lib/demo';

export const playground: Playground = {
  controls: { orientation: ['horizontal', 'vertical'], decorative: true },
  render: (p) => (
    <div style={{ display: 'flex', flexDirection: p.orientation === 'vertical' ? 'row' : 'column', gap: 12, minWidth: p.orientation === 'vertical' ? 0 : 240, height: p.orientation === 'vertical' ? 24 : 'auto' }}>
      <span>Usage</span><Divider {...p} /><span>Billing</span>
    </div>
  ),
};
export const examples: Example[] = [{ title: 'Horizontal', render: () => <Stack gap="3" style={{ width: 240 }}><span>Usage</span><Divider /><span>Billing</span></Stack> }];
