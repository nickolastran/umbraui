'use client';

import { Button, Checkbox, DialogFooter, Sheet, SheetClose, SheetContent, SheetTrigger, Stack } from 'umbra-ui';

export default function Demo() {
  return (
    <Sheet>
      <SheetTrigger asChild>
        <Button variant="soft" tone="neutral">Filters</Button>
      </SheetTrigger>
      <SheetContent title="Filters" description="Narrow down the list of deployments.">
        <Stack gap="3">
          <Checkbox defaultChecked>Production</Checkbox>
          <Checkbox>Preview</Checkbox>
          <Checkbox>Failed only</Checkbox>
        </Stack>
        <DialogFooter>
          <SheetClose asChild>
            <Button>Apply</Button>
          </SheetClose>
        </DialogFooter>
      </SheetContent>
    </Sheet>
  );
}
// ---
import type { Playground } from '@/lib/demo';
import { indent } from '@/lib/playground';

export const playground: Playground = {
  controls: { side: ['right', 'left', 'top', 'bottom'], size: ['md', 'sm', 'lg'], hideClose: false, title: 'Settings', description: '' },
  render: (p) => (
    <Sheet>
      <SheetTrigger asChild><Button variant="soft" tone="neutral">Open sheet</Button></SheetTrigger>
      <SheetContent {...p} description={p.description || undefined}><SheetClose asChild><Button>Done</Button></SheetClose></SheetContent>
    </Sheet>
  ),
  code: { name: 'SheetContent', children: '<SheetClose asChild>\n  <Button>Done</Button>\n</SheetClose>', wrap: (el) => `<Sheet>\n  <SheetTrigger asChild>\n    <Button>Open sheet</Button>\n  </SheetTrigger>\n${indent(el)}\n</Sheet>` },
};
