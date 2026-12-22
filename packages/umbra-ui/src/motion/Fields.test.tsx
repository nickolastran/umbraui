import { render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createRef, useState } from 'react';
import { FormField } from '../components/form-field/FormField';
import { expectNoA11yViolations } from '../test/axe';
import { NotificationStack } from './notification-stack/NotificationStack';
import { OTPInput } from './otp-input/OTPInput';

describe('OTPInput', () => {
  it('is one labelled field that completes once the last character is typed', async () => {
    const onComplete = vi.fn();
    const onValueChange = vi.fn();
    const ref = createRef<HTMLInputElement>();
    const { container } = render(
      <FormField label="Code"><OTPInput ref={ref} className="mine" length={4} name="code" onComplete={onComplete} onValueChange={onValueChange} /></FormField>,
    );
    const input = screen.getByRole('textbox', { name: 'Code' });
    expect(input).toBe(ref.current);
    expect(input).toHaveAttribute('autocomplete', 'one-time-code');
    expect(container.querySelector('.umbra-otp')).toHaveClass('mine');
    await userEvent.type(input, '12a3');
    expect(input).toHaveValue('123');
    expect(onComplete).not.toHaveBeenCalled();
    await userEvent.type(input, '4', { skipClick: true });
    expect(onComplete).toHaveBeenCalledExactlyOnceWith('1234');
    expect(onValueChange).toHaveBeenCalledTimes(4);
    await expectNoA11yViolations(container);
  });

  it('replaces the character under the caret and ignores ones that do not fit', async () => {
    render(<OTPInput aria-label="Code" length={4} defaultValue="1234" />);
    const input = screen.getByRole('textbox');
    await userEvent.tab();
    await userEvent.keyboard('{Home}{ArrowRight}x9');
    expect(input).toHaveValue('1934');
    await userEvent.keyboard('{End}7');
    expect(input).toHaveValue('1937');
    await userEvent.keyboard('{Backspace}');
    expect(input).toHaveValue('193');
  });

  it('takes a pasted code with spaces or dashes, replacing what was there', async () => {
    const onComplete = vi.fn();
    render(<OTPInput aria-label="Code" defaultValue="12" onComplete={onComplete} />);
    await userEvent.tab();
    await userEvent.paste('482 913');
    expect(onComplete).toHaveBeenCalledExactlyOnceWith('482913');
  });

  it('starts over after a wrong code', async () => {
    function Verify() {
      const [bad, setBad] = useState(false);
      return <OTPInput aria-label="Code" length={3} invalid={bad} onValueChange={() => setBad(false)} onComplete={() => setBad(true)} />;
    }
    render(<Verify />);
    const input = screen.getByRole('textbox');
    await userEvent.tab();
    await userEvent.keyboard('123');
    expect(input).toHaveAttribute('aria-invalid', 'true');
    await userEvent.keyboard('9');
    expect(input).toHaveValue('9');
    expect(input).not.toHaveAttribute('aria-invalid');
  });

  it('accepts capitals when alphanumeric; locks without losing focus while loading; announces success', async () => {
    const { rerender } = render(<OTPInput aria-label="Code" alphanumeric />);
    const input = screen.getByRole('textbox');
    await userEvent.tab();
    await userEvent.keyboard('a7');
    expect(input).toHaveValue('A7');
    rerender(<OTPInput aria-label="Code" alphanumeric loading />);
    await userEvent.keyboard('b');
    await userEvent.paste('ZZZZZZ');
    expect(input).toHaveValue('A7');
    expect(input).toHaveFocus();
    expect(input).toHaveAttribute('aria-busy', 'true');
    rerender(<OTPInput aria-label="Code" alphanumeric success successLabel="Done" reducedMotion="always" />);
    expect(screen.getByRole('status')).toHaveTextContent('Done');
  });
});

describe('NotificationStack', () => {
  const all = ['One', 'Two', 'Three', 'Four'].map((title) => ({ id: title, title, description: `${title} text`, action: <button>Open {title}</button> }));
  function Stack({ onDismiss = () => {} }: { onDismiss?: (id: string) => void }) {
    const [items, setItems] = useState(all);
    return <NotificationStack items={items} onDismiss={(n) => { onDismiss(n.id); setItems((s) => s.filter((i) => i.id !== n.id)); }} className="mine" />;
  }

  it('exposes only the front card', async () => {
    const { container } = render(<Stack />);
    expect(screen.getByRole('region', { name: 'Notifications' })).toHaveClass('umbra-notices', 'mine');
    expect(screen.getByRole('listitem', { name: 'One' })).toBeInTheDocument();
    expect(screen.queryByRole('listitem', { name: 'Two' })).not.toBeInTheDocument();
    expect(container.querySelectorAll('[inert]')).toHaveLength(3);
    await expectNoA11yViolations(container);
  });

  it('dismisses from the keyboard and moves focus to the next card', async () => {
    const onDismiss = vi.fn();
    render(<Stack onDismiss={onDismiss} />);
    await userEvent.tab();
    await userEvent.tab();
    expect(screen.getByRole('button', { name: 'Dismiss' })).toHaveAccessibleDescription('One');
    await userEvent.keyboard('{Enter}');
    expect(onDismiss).toHaveBeenCalledWith('One');
    await waitFor(() => expect(document.activeElement).toHaveAccessibleDescription('Two'));
    await waitFor(() => expect(screen.queryByText('One')).not.toBeInTheDocument());
  });

  it('does not steal focus when a card is removed from outside', () => {
    const { rerender } = render(<NotificationStack items={all} onDismiss={() => {}} />);
    rerender(<NotificationStack items={all.slice(1)} onDismiss={() => {}} />);
    expect(document.body).toHaveFocus();
    rerender(<NotificationStack items={[]} onDismiss={() => {}} reducedMotion="always" />);
    expect(screen.getByRole('region')).toBeInTheDocument();
  });
});
