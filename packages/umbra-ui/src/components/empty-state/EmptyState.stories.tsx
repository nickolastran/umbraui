import type { Meta, StoryObj } from '@storybook/react';
import { Button } from '../button/Button';
import { SearchIcon } from '../internal/icons';
import { EmptyState } from './EmptyState';

const meta: Meta<typeof EmptyState> = {
  title: 'Static/EmptyState',
  component: EmptyState,
  args: { title: 'No deployments', description: 'Push a commit to create the first one.' },
  argTypes: { size: { control: 'inline-radio', options: ['sm', 'md'] } },
};
export default meta;
type Story = StoryObj<typeof EmptyState>;

export const Playground: Story = {};
export const Small: Story = { args: { size: 'sm' } };
export const WithIconAndActions: Story = { args: { icon: <SearchIcon width={24} height={24} />, children: <Button>Import project</Button> } };
