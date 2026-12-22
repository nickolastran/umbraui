'use client';

import { Button, Dialog, DialogClose, DialogContent, DialogFooter, DialogTrigger } from 'umbra-ui';

export default function Demo() {
  return (
    <Dialog>
      <DialogTrigger asChild>
        <Button tone="danger" variant="soft">Delete project</Button>
      </DialogTrigger>
      <DialogContent title="Delete project" description="This removes all deployments and domains. It cannot be undone.">
        <DialogFooter>
          <DialogClose asChild>
            <Button variant="ghost" tone="neutral">Cancel</Button>
          </DialogClose>
          <Button tone="danger">Delete project</Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
// ---
import { FormField, Input } from 'umbra-ui';
import type { Playground } from '@/lib/demo';
import { indent, toCode } from '@/lib/playground';

export const playground: Playground = {
  controls: { content: ['confirmation', 'form'], size: ['md', 'sm', 'lg'], hideClose: false, title: 'Invite teammates', description: 'They will get an email with a link to join.' },
  render: ({ content, ...p }) => (
    <Dialog>
      <DialogTrigger asChild><Button variant="soft" tone="neutral">Open dialog</Button></DialogTrigger>
      <DialogContent {...p} description={p.description || undefined}>
        {content === 'form' ? <FormField label="Email address"><Input type="email" placeholder="ada@example.com" /></FormField> : null}
        <DialogFooter>
          <DialogClose asChild><Button variant="ghost" tone="neutral">Cancel</Button></DialogClose>
          <DialogClose asChild><Button>Send invite</Button></DialogClose>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  ),
  code: ({ content, ...props }) =>
    toCode(
      'DialogContent',
      {
        controls: { hideClose: false },
        render: () => null,
        code: {
          children: `${content === 'form' ? '<FormField label="Email address">\n  <Input type="email" />\n</FormField>\n' : ''}<DialogFooter>\n  <DialogClose asChild>\n    <Button variant="ghost" tone="neutral">Cancel</Button>\n  </DialogClose>\n  <Button>Send invite</Button>\n</DialogFooter>`,
          wrap: (el) => `<Dialog>\n  <DialogTrigger asChild>\n    <Button>Open dialog</Button>\n  </DialogTrigger>\n${indent(el)}\n</Dialog>`,
        },
      },
      props,
      { size: 'md' },
    ),
};
