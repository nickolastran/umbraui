import type { Meta, StoryObj } from '@storybook/react';
import { Stack } from '../layout/Layout';
import { ToggleGroup, ToggleGroupItem } from './ToggleGroup';

const meta: Meta<typeof ToggleGroup> = { title: 'Static/ToggleGroup', component: ToggleGroup };
export default meta;
type Story = StoryObj<typeof ToggleGroup>;

const items = (
  <>
    <ToggleGroupItem value="day">Day</ToggleGroupItem>
    <ToggleGroupItem value="week">Week</ToggleGroupItem>
    <ToggleGroupItem value="month">Month</ToggleGroupItem>
  </>
);
export const Single: Story = { render: () => <ToggleGroup type="single" defaultValue="week" aria-label="Range">{items}</ToggleGroup> };
export const Multiple: Story = { render: () => <ToggleGroup type="multiple" defaultValue={['day', 'week']} aria-label="Ranges">{items}</ToggleGroup> };
export const Sizes: Story = { render: () => <Stack gap="3">{(['sm', 'md', 'lg'] as const).map((s) => <ToggleGroup key={s} size={s} type="single" defaultValue="day" aria-label={`Range ${s}`}>{items}</ToggleGroup>)}</Stack> };
export const Vertical: Story = { render: () => <ToggleGroup type="single" orientation="vertical" defaultValue="day" aria-label="Range">{items}</ToggleGroup> };
export const Disabled: Story = { render: () => <ToggleGroup type="single" disabled defaultValue="day" aria-label="Range">{items}</ToggleGroup> };
