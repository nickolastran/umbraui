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
import { useState } from 'react';
import { Stack } from 'umbra-ui';
import type { Example, Playground } from '@/lib/demo';

/** Shows the value, so the effect of min, max and step is visible. */
function Slide({ range, ...p }: { range: boolean } & React.ComponentProps<typeof Slider>) {
  const [value, setValue] = useState(range ? [40, 60] : [40]);
  return (
    <Stack gap="3" style={{ width: '100%', maxWidth: 320, textAlign: 'center' }}>
      <Slider {...p} value={value} onValueChange={setValue} {...(range ? { thumbLabels: ['Minimum', 'Maximum'] } : { 'aria-label': 'Value' })} />
      <output>{value.join(' to ')}</output>
    </Stack>
  );
}
export const playground: Playground = {
  controls: { size: ['md', 'sm'], range: false, min: { min: 0, max: 40, step: 10, value: 0 }, max: { min: 60, max: 200, step: 10, value: 100 }, step: { min: 1, max: 20, value: 1 }, disabled: false },
  render: ({ range, ...p }) => <Slide key={JSON.stringify([range, p.min, p.max])} range={range} {...p} />,
  code: ({ size, range, min, max, step, disabled }) =>
    [
      '<Slider',
      ...(range ? ['  defaultValue={[40, 60]}', "  thumbLabels={['Minimum', 'Maximum']}"] : ['  aria-label="Value"', '  defaultValue={[40]}']),
      ...(size === 'md' ? [] : [`  size="${size}"`]),
      ...(min === 0 ? [] : [`  min={${min}}`]),
      ...(max === 100 ? [] : [`  max={${max}}`]),
      ...(step === 1 ? [] : [`  step={${step}}`]),
      ...(disabled ? ['  disabled'] : []),
      '/>',
    ].join('\n'),
};
export const examples: Example[] = [
  { title: 'Range', description: 'Two values give two thumbs. Name each with thumbLabels.', render: () => (
    <Stack gap="2" style={{ width: '100%', maxWidth: 320 }}>
      <Slider defaultValue={[20, 80]} step={5} thumbLabels={['Minimum price', 'Maximum price']} />
    </Stack>
  ) },
];
