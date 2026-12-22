'use client';

import { ToggleGroup, ToggleGroupItem } from 'umbra-ui';

export default function Demo() {
  return (
    <ToggleGroup type="single" defaultValue="week" aria-label="Time range">
      <ToggleGroupItem value="day">Day</ToggleGroupItem>
      <ToggleGroupItem value="week">Week</ToggleGroupItem>
      <ToggleGroupItem value="month">Month</ToggleGroupItem>
    </ToggleGroup>
  );
}
// ---
import type { Playground } from '@/lib/demo';

export const playground: Playground = {
  controls: { type: ['single', 'multiple'], size: ['md', 'sm', 'lg'], orientation: ['horizontal', 'vertical'], disabled: false },
  render: (p) => (
    <ToggleGroup key={p.type} aria-label="Text style" {...p}>
      <ToggleGroupItem value="bold">Bold</ToggleGroupItem>
      <ToggleGroupItem value="italic">Italic</ToggleGroupItem>
      <ToggleGroupItem value="underline">Underline</ToggleGroupItem>
    </ToggleGroup>
  ),
  code: { defaults: { orientation: 'horizontal' }, attrs: 'aria-label="Text style"', children: '<ToggleGroupItem value="bold">Bold</ToggleGroupItem>\n<ToggleGroupItem value="italic">Italic</ToggleGroupItem>\n<ToggleGroupItem value="underline">Underline</ToggleGroupItem>' },
};
