import type { Meta, StoryObj } from '@storybook/react';
import { useState } from 'react';
import { Badge } from '../components/badge/Badge';
import { Button } from '../components/button/Button';
import { FormField } from '../components/form-field/FormField';
import { Stack } from '../components/layout/Layout';
import { NotificationStack } from './notification-stack/NotificationStack';
import { OTPInput } from './otp-input/OTPInput';

const meta: Meta = { title: 'Animated/Fields and notices', argTypes: { reducedMotion: { control: 'inline-radio', options: ['system', 'always', 'never'] } } };
export default meta;

type Otp = StoryObj<typeof OTPInput>;
export const OTPInputStory: Otp = {
  name: 'OTPInput',
  args: { 'aria-label': 'Verification code', length: 6, size: 'md', alphanumeric: false },
  argTypes: { size: { control: 'inline-radio', options: ['sm', 'md', 'lg'] } },
  render: (args) => <OTPInput {...args} />,
};
export const OTPInputSizes: Otp = { ...OTPInputStory, render: (args) => <Stack gap="3">{(['sm', 'md', 'lg'] as const).map((size) => <OTPInput key={size} {...args} size={size} defaultValue="4829" />)}</Stack> };
export const OTPInputInvalid: Otp = { render: () => <FormField label="Code" error="That code is wrong. Check the newest email."><OTPInput defaultValue="482914" /></FormField> };
export const OTPInputLoading: Otp = { ...OTPInputStory, args: { ...OTPInputStory.args, defaultValue: '482913', loading: true } };
export const OTPInputSuccess: Otp = { ...OTPInputStory, args: { ...OTPInputStory.args, defaultValue: '482913', success: true } };
export const OTPInputDisabled: Otp = { ...OTPInputStory, args: { ...OTPInputStory.args, defaultValue: '48', disabled: true } };
export const OTPInputReducedMotion: Otp = { ...OTPInputStory, args: { ...OTPInputStory.args, reducedMotion: 'always' } };

const notices = [
  { id: 'dark', badge: <Badge tone="accent">New</Badge>, title: 'Dark mode is here', description: 'Every screen now follows your system theme.' },
  { id: 'down', badge: <Badge tone="warning">Notice</Badge>, title: 'Scheduled maintenance', description: 'Offline on Sunday from 02:00 to 03:00 UTC. Your data stays safe.', action: <Button size="sm" variant="soft" tone="neutral">View status</Button> },
  { id: 'invite', badge: <Badge>Invite</Badge>, title: 'Mara invited you to Design Ops', description: 'Join to see shared projects and files.' },
];
type Notices = StoryObj<typeof NotificationStack>;
export const NotificationStackStory: Notices = {
  name: 'NotificationStack',
  render: (args) => {
    const [items, setItems] = useState(notices);
    return (
      <Stack gap="4">
        <NotificationStack {...args} items={items} onDismiss={(n) => setItems((s) => s.filter((i) => i.id !== n.id))} />
        <Button size="sm" variant="ghost" tone="neutral" onClick={() => setItems(notices)}>Reset</Button>
      </Stack>
    );
  },
};
export const NotificationStackReducedMotion: Notices = { ...NotificationStackStory, args: { reducedMotion: 'always' } };
