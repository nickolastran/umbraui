'use client';

import { Combobox, FormField } from 'umbra-ui';

const regions = [
  { value: 'sfo', label: 'San Francisco', keywords: ['bay area', 'us-west'] },
  { value: 'oak', label: 'Oakland', keywords: ['bay area', 'us-west'] },
  { value: 'sjc', label: 'San Jose', keywords: ['bay area', 'us-west'] },
  { value: 'aus', label: 'Austin', disabled: true },
  { value: 'ord', label: 'Chicago', keywords: ['us-central'] },
  { value: 'iad', label: 'Washington, D.C.', keywords: ['us-east'] },
];

export default function Demo() {
  return (
    <FormField label="Region" description="Try typing “bay area”." style={{ width: 280 }}>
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
export const examples: Example[] = [{ title: 'With a value', render: () => <Combobox aria-label="Region with value" options={regions} defaultValue="sfo" style={{ maxWidth: 280 }} /> }];
