'use client';

import { DateRangePicker, FormField } from 'umbra-ui';

const daysAgo = (today: Date, n: number) => new Date(today.getFullYear(), today.getMonth(), today.getDate() - n);
const presets = [
  { label: 'Last 7 days', range: (today: Date) => ({ from: daysAgo(today, 6), to: today }) },
  { label: 'Last 30 days', range: (today: Date) => ({ from: daysAgo(today, 29), to: today }) },
  { label: 'This month', range: (today: Date) => ({ from: new Date(today.getFullYear(), today.getMonth(), 1), to: today }) },
];

export default function Demo() {
  return (
    <FormField label="Period" style={{ width: 280 }}>
      <DateRangePicker locale="en-US" presets={presets} />
    </FormField>
  );
}
// ---
import type { Example, Playground } from '@/lib/demo';

const trip = { from: new Date(2027, 6, 30), to: new Date(2027, 7, 5) };
export const playground: Playground = {
  controls: { size: ['md', 'sm', 'lg'], invalid: false, disabled: false, placeholder: 'Pick dates' },
  render: (p) => <DateRangePicker aria-label="Period" locale="en-US" style={{ maxWidth: 280 }} {...p} />,
  code: { attrs: 'aria-label="Period"' },
};
export const examples: Example[] = [
  { title: 'One month, weeks from Monday', render: () => <DateRangePicker aria-label="Trip" locale="en-US" months={1} weekStartsOn={1} defaultValue={trip} style={{ maxWidth: 280 }} /> },
  { title: 'Limited to a window', description: 'Days outside min and max cannot be picked or reached with the keyboard.', render: () => (
    <DateRangePicker aria-label="Trip within the season" locale="en-US" min={new Date(2027, 6, 20)} max={new Date(2027, 7, 14)} defaultValue={trip} style={{ maxWidth: 280 }} />
  ) },
];
