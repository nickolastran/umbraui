'use client';

import { Combobox, FormField } from 'umbra-ui';

const regions = [
  { value: 'iad', label: 'Washington, D.C.', keywords: ['us-east'] },
  { value: 'sfo', label: 'San Francisco', keywords: ['us-west'] },
  { value: 'fra', label: 'Frankfurt', keywords: ['europe', 'germany'] },
  { value: 'gru', label: 'São Paulo', disabled: true },
  { value: 'hnd', label: 'Tokyo', keywords: ['japan'] },
  { value: 'syd', label: 'Sydney', keywords: ['australia'] },
];

export default function Demo() {
  return (
    <FormField label="Region" description="Try typing “europe”." style={{ width: 280 }}>
      <Combobox options={regions} placeholder="Search regions" />
    </FormField>
  );
}
// ---
import type { Example, Playground } from '@/lib/demo';

export const playground: Playground = {
  controls: { size: ['md', 'sm', 'lg'], invalid: false, disabled: false, placeholder: 'Search regions', emptyMessage: 'No results' },
  render: (p) => <Combobox aria-label="Region" options={regions} style={{ maxWidth: 280 }} {...p} />,
  code: { attrs: 'aria-label="Region"\noptions={regions}' },
};
export const examples: Example[] = [{ title: 'With a value', render: () => <Combobox aria-label="Region with value" options={regions} defaultValue="hnd" style={{ maxWidth: 280 }} /> }];
