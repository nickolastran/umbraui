'use client';

import { Button, Inline } from 'umbra-ui';
import { toast } from 'umbra-ui/motion';

// <Toaster /> is mounted once in the app root.
export default function Demo() {
  return (
    <Inline>
      <Button variant="soft" tone="neutral" onClick={() => toast({ title: 'Deployment ready', description: 'acme-production is live.', tone: 'success' })}>
        Show toast
      </Button>
      <Button variant="soft" tone="neutral" onClick={() => toast({ title: 'Project archived', action: { label: 'Undo', onClick: () => toast('Project restored') } })}>
        With action
      </Button>
    </Inline>
  );
}
// ---
import type { Example, Playground } from '@/lib/demo';

const tones = ['neutral', 'success', 'info', 'warning', 'danger'] as const;
export const playground: Playground = {
  controls: { tone: [...tones], duration: { min: 1000, max: 10000, step: 500, value: 5000 }, action: false, title: 'Deployment ready', description: 'Live at acme.dev' },
  render: ({ action, ...p }) => (
    <Button variant="soft" tone="neutral" onClick={() => toast({ ...p, action: action ? { label: 'Undo', onClick: () => {} } : undefined })}>Show toast</Button>
  ),
  code: ({ tone, duration, action, title, description }) =>
    [
      'toast({',
      `  title: ${JSON.stringify(title)},`,
      ...(description ? [`  description: ${JSON.stringify(description)},`] : []),
      ...(tone === 'neutral' ? [] : [`  tone: '${tone}',`]),
      ...(duration === 5000 ? [] : [`  duration: ${duration},`]),
      ...(action ? ["  action: { label: 'Undo', onClick: undo },"] : []),
      '});',
    ].join('\n'),
};
export const examples: Example[] = [
  { title: 'Tones', description: 'Danger toasts are announced assertively; the rest politely.', render: () => (
    <Inline>{tones.map((tone) => <Button key={tone} size="sm" variant="soft" tone="neutral" onClick={() => toast({ title: `A ${tone} toast`, tone })}>{tone}</Button>)}</Inline>
  ) },
  { title: 'Sticky', description: 'duration: Infinity keeps a toast until it is dismissed.', render: () => (
    <Inline>
      <Button size="sm" variant="soft" tone="neutral" onClick={() => toast({ title: 'Build failed', description: 'Type error in app/page.tsx.', tone: 'danger', duration: Infinity })}>Show sticky toast</Button>
      <Button size="sm" variant="ghost" tone="neutral" onClick={() => toast.dismiss()}>Dismiss all</Button>
    </Inline>
  ) },
];
