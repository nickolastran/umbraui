'use client';

import { useState } from 'react';
import { FormField } from 'umbra-ui';
import { OTPInput } from 'umbra-ui/motion';

export default function Demo() {
  const [status, setStatus] = useState<'idle' | 'checking' | 'wrong' | 'done'>('idle');
  const verify = async (code: string) => {
    setStatus('checking');
    await new Promise((r) => setTimeout(r, 1200)); // your request
    setStatus(code === '482913' ? 'done' : 'wrong');
  };
  return (
    <FormField label="Verification code" description="Try 482913, or a wrong code." error={status === 'wrong' && 'That code is wrong. Type it again.'}>
      <OTPInput onComplete={verify} onValueChange={() => setStatus('idle')} loading={status === 'checking'} success={status === 'done'} />
    </FormField>
  );
}
// ---
import type { Example, Playground } from '@/lib/demo';

export const playground: Playground = {
  controls: { size: ['md', 'sm', 'lg'], length: { min: 4, max: 8, value: 6 }, alphanumeric: false, invalid: false, loading: false, success: false, disabled: false, motion: true },
  render: (p) => <OTPInput aria-label="Code" {...p} />,
  code: { attrs: 'aria-label="Code"' },
};
export const examples: Example[] = [{ title: 'Letters and digits', description: 'Letters are shown in capitals.', render: () => <OTPInput aria-label="Backup code" alphanumeric length={8} size="sm" /> }];
