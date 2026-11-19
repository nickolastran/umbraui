'use client';

import { FormField, Slider } from 'umbra-ui';

export default function Demo() {
  return (
    <FormField label="Volume" style={{ width: '100%', maxWidth: 320 }}>
      <Slider defaultValue={[60]} />
    </FormField>
  );
}
// ---
import { Stack } from 'umbra-ui';
import type { Example, Playground } from '@/lib/demo';

export const playground: Playground = {
  controls: { size: ['md', 'sm'], disabled: false },
  render: (p) => <Slider aria-label="Value" defaultValue={[40]} {...p} style={{ maxWidth: 320 }} />,
};
export const examples: Example[] = [
  { title: 'Range', description: 'Two values give two thumbs. Name each with thumbLabels.', render: () => (
    <Stack gap="2" style={{ width: '100%', maxWidth: 320 }}>
      <Slider defaultValue={[20, 80]} step={5} thumbLabels={['Minimum price', 'Maximum price']} />
    </Stack>
  ) },
];
