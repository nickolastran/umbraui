import type { Meta, StoryObj } from '@storybook/react';
import { FormField } from '../form-field/FormField';
import { Stack } from '../layout/Layout';
import { Combobox } from './Combobox';

const meta: Meta<typeof Combobox> = {
  title: 'Static/Combobox',
  component: Combobox,
  args: {
    'aria-label': 'Region',
    placeholder: 'Search regions',
    options: [
      { value: 'iad', label: 'Washington, D.C.', keywords: ['us-east'] },
      { value: 'fra', label: 'Frankfurt' },
      { value: 'gru', label: 'São Paulo', disabled: true },
      { value: 'syd', label: 'Sydney' },
    ],
  },
  argTypes: { size: { control: 'inline-radio', options: ['sm', 'md', 'lg'] } },
  decorators: [(Story) => <div style={{ maxWidth: 280 }}><Story /></div>],
};
export default meta;
type Story = StoryObj<typeof Combobox>;

export const Playground: Story = {};
export const WithValue: Story = { args: { defaultValue: 'fra' } };
export const Sizes: Story = { render: (args) => <Stack gap="3"><Combobox {...args} size="sm" /><Combobox {...args} size="md" /><Combobox {...args} size="lg" /></Stack> };
export const Disabled: Story = { args: { disabled: true, defaultValue: 'fra' } };
export const Invalid: Story = { render: (args) => <FormField label="Region" error="Choose a region."><Combobox options={args.options} /></FormField> };
