'use client';

import { FileUpload, FormField } from 'umbra-ui';

export default function Demo() {
  return (
    <FormField label="Screenshots" description="PNG or JPEG." style={{ maxWidth: 420, marginInline: 'auto' }}>
      <FileUpload multiple accept="image/png,image/jpeg" maxSize={5 * 1024 * 1024} />
    </FormField>
  );
}
// ---
import type { Playground } from '@/lib/demo';

export const playground: Playground = {
  controls: { accept: ['any', 'image/*', '.pdf'], maxSize: { min: 100000, max: 10000000, step: 100000, value: 5000000 }, multiple: true, invalid: false, disabled: false },
  render: ({ accept, ...p }) => <FileUpload aria-label="Attachments" {...p} accept={accept === 'any' ? undefined : accept} style={{ maxWidth: 420 }} />,
  code: ({ accept, maxSize, multiple, invalid, disabled }) =>
    ['<FileUpload', ...(multiple ? ['  multiple'] : []), ...(accept === 'any' ? [] : [`  accept="${accept}"`]), `  maxSize={${maxSize}}`, ...(invalid ? ['  invalid'] : []), ...(disabled ? ['  disabled'] : []), '  onValueChange={setFiles}', '/>'].join('\n'),
};
