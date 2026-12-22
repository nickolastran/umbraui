'use client';

import { FormField, NumberInput } from 'umbra-ui';

export default function Demo() {
  return (
    <FormField label="Replicas" description="Between 1 and 10." style={{ width: 180 }}>
      <NumberInput defaultValue={3} min={1} max={10} />
    </FormField>
  );
}
// ---
import type { Playground } from '@/lib/demo';

export const playground: Playground = {
  controls: { size: ['md', 'sm', 'lg'], min: { min: -10, max: 0, value: 0 }, max: { min: 1, max: 100, value: 10 }, step: { min: 0.5, max: 5, step: 0.5, value: 1 }, invalid: false, disabled: false, readOnly: false },
  render: (p) => <NumberInput aria-label="Amount" defaultValue={2} style={{ maxWidth: 180 }} {...p} />,
  code: { attrs: 'aria-label="Amount"\ndefaultValue={2}' },
};
