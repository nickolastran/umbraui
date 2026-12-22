import type { Meta, StoryObj } from '@storybook/react';
import { Stepper } from './Stepper';

const meta: Meta<typeof Stepper> = {
  title: 'Static/Stepper',
  component: Stepper,
  args: {
    'aria-label': 'Project setup',
    current: 2,
    steps: [
      { label: 'Import', description: 'Connect a repository' },
      { label: 'Configure', description: 'Set environment variables' },
      { label: 'Deploy', description: 'Go live' },
    ],
  },
  argTypes: { orientation: { control: 'inline-radio', options: ['horizontal', 'vertical'] }, size: { control: 'inline-radio', options: ['sm', 'md'] } },
};
export default meta;
type Story = StoryObj<typeof Stepper>;

export const Playground: Story = {};
export const Vertical: Story = { args: { orientation: 'vertical' } };
export const Small: Story = { args: { size: 'sm' } };
export const AllComplete: Story = { args: { current: 4 } };
