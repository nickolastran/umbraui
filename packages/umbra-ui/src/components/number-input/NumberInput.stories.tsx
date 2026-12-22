import type { Meta, StoryObj } from '@storybook/react';
import { FormField } from '../form-field/FormField';
import { Stack } from '../layout/Layout';
import { NumberInput } from './NumberInput';

const meta: Meta<typeof NumberInput> = {
  title: 'Static/NumberInput',
  component: NumberInput,
  args: { 'aria-label': 'Replicas', defaultValue: 2, min: 0, max: 10, size: 'md' },
  argTypes: { size: { control: 'inline-radio', options: ['sm', 'md', 'lg'] } },
  decorators: [(Story) => <div style={{ maxWidth: 200 }}><Story /></div>],
};
export default meta;
type Story = StoryObj<typeof NumberInput>;

export const Playground: Story = {};
export const Sizes: Story = { render: (args) => <Stack gap="3"><NumberInput {...args} size="sm" /><NumberInput {...args} size="md" /><NumberInput {...args} size="lg" /></Stack> };
export const Disabled: Story = { args: { disabled: true } };
export const ReadOnly: Story = { args: { readOnly: true } };
export const Invalid: Story = { args: { invalid: true } };
export const InFormField: Story = { render: () => <FormField label="Replicas" error="Your plan allows up to 5."><NumberInput defaultValue={8} /></FormField> };
