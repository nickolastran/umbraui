'use client';

import { useState } from 'react';
import { Button, Inline, Stack, Stepper } from 'umbra-ui';

const steps = [
  { label: 'Import', description: 'Connect a repository' },
  { label: 'Configure', description: 'Set environment variables' },
  { label: 'Deploy', description: 'Go live' },
];

export default function Demo() {
  const [current, setCurrent] = useState(2);
  return (
    <Stack gap="6">
      <Stepper steps={steps} current={current} aria-label="Project setup" />
      <Inline gap="2">
        <Button variant="soft" tone="neutral" disabled={current === 1} onClick={() => setCurrent(current - 1)}>Back</Button>
        <Button disabled={current > steps.length} onClick={() => setCurrent(current + 1)}>Continue</Button>
      </Inline>
    </Stack>
  );
}
// ---
import type { Playground } from '@/lib/demo';

export const playground: Playground = {
  controls: { current: { min: 1, max: 4, value: 2 }, orientation: ['horizontal', 'vertical'], size: ['md', 'sm'] },
  render: (p) => <Stepper steps={steps} aria-label="Project setup (playground)" {...p} />,
  code: { attrs: 'aria-label="Project setup"\nsteps={steps}' },
};
