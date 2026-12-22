import type { Meta, StoryObj } from '@storybook/react';
import { FormField } from '../form-field/FormField';
import { FileUpload } from './FileUpload';

const meta: Meta<typeof FileUpload> = {
  title: 'Static/FileUpload',
  component: FileUpload,
  decorators: [(Story) => <div style={{ maxWidth: 420 }}><Story /></div>],
};
export default meta;
type Story = StoryObj<typeof FileUpload>;

export const Single: Story = {};
export const Multiple: Story = { args: { multiple: true, accept: 'image/*', maxSize: 5 * 1024 * 1024 } };
export const Disabled: Story = { args: { disabled: true } };
export const Invalid: Story = { render: () => <FormField label="Contract" error="Attach the signed contract."><FileUpload accept=".pdf" /></FormField> };
