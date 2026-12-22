'use client';

import { Button, FormField, Input, Popover, PopoverClose, PopoverContent, PopoverTrigger, Stack } from 'umbra-ui';

export default function Demo() {
  return (
    <Popover>
      <PopoverTrigger asChild>
        <Button variant="soft" tone="neutral">Rename branch</Button>
      </PopoverTrigger>
      <PopoverContent>
        <Stack gap="3">
          <FormField label="Branch name">
            <Input defaultValue="feat/tokens" />
          </FormField>
          <PopoverClose asChild>
            <Button size="sm">Save name</Button>
          </PopoverClose>
        </Stack>
      </PopoverContent>
    </Popover>
  );
}
// ---
import type { Playground } from '@/lib/demo';
import { indent } from '@/lib/playground';

export const playground: Playground = {
  controls: { side: ['bottom', 'top', 'left', 'right'], align: ['center', 'start', 'end'], sideOffset: { min: 0, max: 24, value: 6 }, arrow: true },
  render: (p) => (
    <Popover>
      <PopoverTrigger asChild><Button variant="soft" tone="neutral">Toggle popover</Button></PopoverTrigger>
      <PopoverContent {...p}>Anchored to the trigger; flips to stay on screen.</PopoverContent>
    </Popover>
  ),
  code: { defaults: { side: 'bottom', align: 'center', sideOffset: '6' }, name: 'PopoverContent', children: 'Anchored to the trigger; flips to stay on screen.', wrap: (el) => `<Popover>\n  <PopoverTrigger asChild>\n    <Button>Toggle popover</Button>\n  </PopoverTrigger>\n${indent(el)}\n</Popover>` },
};
