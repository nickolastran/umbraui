'use client';

import { useEffect, useState } from 'react';
import { Progress } from 'umbra-ui';

export default function Demo() {
  const [value, setValue] = useState(20);
  useEffect(() => {
    const id = setInterval(() => setValue((v) => (v >= 100 ? 0 : v + 10)), 800);
    return () => clearInterval(id);
  }, []);
  return <Progress aria-label="Uploading" value={value} style={{ maxWidth: 360 }} />;
}
// ---
import { Stack } from 'umbra-ui';
import type { Example, Playground } from '@/lib/demo';

export const playground: Playground = {
  controls: { size: ['md', 'sm'], value: { min: 0, max: 100, value: 60 }, indeterminate: false },
  render: ({ indeterminate, ...p }) => <Progress aria-label="Uploading" {...p} value={indeterminate ? null : p.value} style={{ maxWidth: 360 }} />,
  code: ({ size, value, indeterminate }) => `<Progress aria-label="Uploading"${size === 'md' ? '' : ` size="${size}"`}${indeterminate ? '' : ` value={${value}}`} />`,
};
export const examples: Example[] = [
  { title: 'Indeterminate', description: 'Leave out value when you cannot tell how long is left.', render: () => (
    <Stack gap="3" style={{ maxWidth: 360 }}>
      <Progress aria-label="Loading" />
      <Progress aria-label="Loading" size="sm" />
    </Stack>
  ) },
];
