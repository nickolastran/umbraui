'use client';

import { Button, EmptyState } from 'umbra-ui';

export default function Demo() {
  return (
    <EmptyState title="No deployments" description="Push a commit, or import a project to create the first one.">
      <Button>Import project</Button>
      <Button variant="ghost" tone="neutral">Read the guide</Button>
    </EmptyState>
  );
}
// ---
import type { Playground } from '@/lib/demo';

export const playground: Playground = {
  controls: { size: ['md', 'sm'], titleAs: ['h3', 'h2', 'h4', 'p'], title: 'No matching projects', description: 'Check the spelling or clear the filters.' },
  render: (p) => <EmptyState {...p}><Button variant="soft" tone="neutral">Clear filters</Button></EmptyState>,
  code: { children: '<Button variant="soft" tone="neutral">Clear filters</Button>' },
};
