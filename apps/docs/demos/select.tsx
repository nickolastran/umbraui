'use client';

import { Select, SelectGroup, SelectItem, SelectSeparator } from 'umbra-ui';

export default function Demo() {
  return (
    <Select aria-label="Region" placeholder="Choose a region" style={{ width: 240 }}>
      <SelectGroup label="Bay Area">
        <SelectItem value="sfo">San Francisco</SelectItem>
        <SelectItem value="sjc">San Jose</SelectItem>
      </SelectGroup>
      <SelectSeparator />
      <SelectGroup label="East Coast">
        <SelectItem value="jfk">New York</SelectItem>
        <SelectItem value="iad">Washington, D.C.</SelectItem>
      </SelectGroup>
    </Select>
  );
}
// ---
import type { Example, Playground } from '@/lib/demo';

const items = (
  <>
    <SelectItem value="iad">Washington, D.C.</SelectItem>
    <SelectItem value="sfo">San Francisco</SelectItem>
    <SelectItem value="aus" disabled>Austin (full)</SelectItem>
  </>
);
export const playground: Playground = {
  controls: { size: ['md', 'sm', 'lg'], invalid: false, disabled: false, placeholder: 'Choose a region' },
  render: (p) => <Select aria-label="Region" style={{ width: 240 }} {...p}>{items}</Select>,
  code: { attrs: 'aria-label="Region"', children: '<SelectItem value="iad">Washington, D.C.</SelectItem>\n<SelectItem value="sfo">San Francisco</SelectItem>' },
};
export const examples: Example[] = [
  { title: 'With a value', render: () => <Select aria-label="Region with value" defaultValue="sfo" style={{ width: 240 }}>{items}</Select> },
  { title: 'Invalid and disabled', render: () => (
    <div style={{ display: 'grid', gap: 12, width: 240 }}>
      <Select aria-label="Invalid region" invalid placeholder="Required">{items}</Select>
      <Select aria-label="Disabled region" disabled defaultValue="iad">{items}</Select>
    </div>
  ) },
];
