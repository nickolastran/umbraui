import type { Meta, StoryObj } from '@storybook/react';
import { FormField } from '../form-field/FormField';
import { Stack } from '../layout/Layout';
import { DateRangePicker } from './DateRangePicker';

const value = { from: new Date(2026, 10, 23), to: new Date(2026, 11, 22) };
const meta: Meta<typeof DateRangePicker> = {
  title: 'Static/DateRangePicker',
  component: DateRangePicker,
  args: { 'aria-label': 'Period', defaultValue: value, locale: 'en-US', months: 2, weekStartsOn: 0, size: 'md' },
  argTypes: { size: { control: 'inline-radio', options: ['sm', 'md', 'lg'] }, months: { control: 'inline-radio', options: [1, 2] } },
  decorators: [(Story) => <div style={{ maxWidth: 280, minHeight: 420 }}><Story /></div>],
};
export default meta;
type Story = StoryObj<typeof DateRangePicker>;

export const Playground: Story = {};
export const Empty: Story = { args: { defaultValue: null } };
export const OneMonth: Story = { args: { months: 1 } };
export const Presets: Story = {
  args: {
    presets: [7, 30, 90].map((n) => ({ label: `Last ${n} days`, range: (today) => ({ from: new Date(today.getFullYear(), today.getMonth(), today.getDate() - n + 1), to: today }) })),
  },
};
export const Limits: Story = { args: { min: new Date(2026, 10, 10), max: new Date(2026, 11, 24) } };
export const Sizes: Story = { render: (args) => <Stack gap="3"><DateRangePicker {...args} size="sm" /><DateRangePicker {...args} size="md" /><DateRangePicker {...args} size="lg" /></Stack> };
export const Disabled: Story = { args: { disabled: true } };
export const Invalid: Story = { render: (args) => <FormField label="Period" error="Pick at most 14 days."><DateRangePicker {...args} aria-label={undefined} /></FormField> };
