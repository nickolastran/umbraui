'use client';

import { Button, DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuLabel, DropdownMenuSeparator, DropdownMenuTrigger } from 'umbra-ui';

export default function Demo() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="soft" tone="neutral">Deployment</Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent>
        <DropdownMenuLabel>acme-production</DropdownMenuLabel>
        <DropdownMenuItem shortcut="⌘O">Open preview</DropdownMenuItem>
        <DropdownMenuItem shortcut="⌘L">Copy link</DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem tone="danger">Delete deployment</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
// ---
import { useState } from 'react';
import { Avatar, Progress, Stack, DropdownMenuCheckboxItem, DropdownMenuRadioGroup, DropdownMenuRadioItem } from 'umbra-ui';
import type { Example, Playground } from '@/lib/demo';
import { indent } from '@/lib/playground';

function Options() {
  const [wrap, setWrap] = useState(true);
  const [level, setLevel] = useState('info');
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild><Button variant="soft" tone="neutral">Log options</Button></DropdownMenuTrigger>
      <DropdownMenuContent>
        <DropdownMenuCheckboxItem checked={wrap} onCheckedChange={setWrap}>Wrap lines</DropdownMenuCheckboxItem>
        <DropdownMenuSeparator />
        <DropdownMenuLabel>Minimum level</DropdownMenuLabel>
        <DropdownMenuRadioGroup value={level} onValueChange={setLevel}>
          <DropdownMenuRadioItem value="debug">Debug</DropdownMenuRadioItem>
          <DropdownMenuRadioItem value="info">Info</DropdownMenuRadioItem>
          <DropdownMenuRadioItem value="error">Error</DropdownMenuRadioItem>
        </DropdownMenuRadioGroup>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
function ProfileMenu() {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger asChild>
        <Button variant="ghost" tone="neutral" aria-label="Account: Lena Hartmann"><Avatar name="Lena Hartmann" size="sm" aria-hidden="true" /></Button>
      </DropdownMenuTrigger>
      <DropdownMenuContent align="end" style={{ width: 240 }}>
        <DropdownMenuLabel>
          <span style={{ display: 'block', color: 'var(--umbra-color-text)', fontSize: 'var(--umbra-text-sm-size)' }}>Lena Hartmann</span>
          lena@acme.dev
        </DropdownMenuLabel>
        <DropdownMenuSeparator />
        <DropdownMenuItem style={{ paddingBlock: 8, paddingInlineEnd: 8 }}>
          <Stack gap="2" style={{ width: '100%' }}>
            <span>Finish your profile: 3 of 5 done</span>
            <Progress size="sm" value={3} max={5} aria-hidden="true" />
          </Stack>
        </DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem shortcut="⌘,">Settings</DropdownMenuItem>
        <DropdownMenuItem>Billing</DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem>Sign out</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
export const playground: Playground = {
  controls: { side: ['bottom', 'top', 'left', 'right'], align: ['start', 'center', 'end'], sideOffset: { min: 0, max: 24, value: 4 } },
  render: (p) => (
    <DropdownMenu>
      <DropdownMenuTrigger asChild><Button variant="soft" tone="neutral">Project actions</Button></DropdownMenuTrigger>
      <DropdownMenuContent {...p}>
        <DropdownMenuItem>Rename</DropdownMenuItem>
        <DropdownMenuItem>Duplicate</DropdownMenuItem>
        <DropdownMenuSeparator />
        <DropdownMenuItem tone="danger">Delete</DropdownMenuItem>
      </DropdownMenuContent>
    </DropdownMenu>
  ),
  code: { defaults: { side: 'bottom', align: 'start', sideOffset: '4' },
    name: 'DropdownMenuContent',
    children: '<DropdownMenuItem>Rename</DropdownMenuItem>\n<DropdownMenuSeparator />\n<DropdownMenuItem tone="danger">Delete</DropdownMenuItem>',
    wrap: (el) => `<DropdownMenu>\n  <DropdownMenuTrigger asChild>\n    <Button>Project actions</Button>\n  </DropdownMenuTrigger>\n${indent(el)}\n</DropdownMenu>`,
  },
};
export const examples: Example[] = [
  { title: 'Profile menu', description: 'The menu behind the avatar in an app header, built from Avatar, Progress and DropdownMenu.', render: () => <ProfileMenu /> },
  { title: 'Checkbox and radio items', render: () => <Options /> },
];
