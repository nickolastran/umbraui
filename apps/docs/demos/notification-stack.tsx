'use client';

import { useState } from 'react';
import { Badge, Button } from 'umbra-ui';
import { NotificationStack } from 'umbra-ui/motion';

const notices = [
  { id: 'regions', badge: <Badge tone="accent">New</Badge>, title: 'Deploy to three more regions', description: 'San Jose, Austin and Chicago are ready to use.' },
  { id: 'maintenance', badge: <Badge tone="warning">Maintenance</Badge>, title: 'Offline on Sunday, 2 to 3 AM Pacific', description: 'Builds will queue and start afterwards.' },
  { id: 'invite', badge: <Badge>Invite</Badge>, title: 'Mara invited you to acme-web', description: 'Accept to see its deployments and logs.' },
];

export default function Demo(props: Partial<React.ComponentProps<typeof NotificationStack>>) {
  const [items, setItems] = useState(notices);
  return items.length ? (
    <NotificationStack items={items} onDismiss={(n) => setItems((all) => all.filter((i) => i.id !== n.id))} {...props} />
  ) : (
    <Button variant="soft" tone="neutral" onClick={() => setItems(notices)}>Bring them back</Button>
  );
}
// ---
import type { Playground } from '@/lib/demo';

export const playground: Playground = {
  controls: { max: { min: 1, max: 3, value: 3 }, motion: true },
  render: (p) => <Demo {...p} />,
  code: { attrs: 'items={items}\nonDismiss={remove}' },
};
