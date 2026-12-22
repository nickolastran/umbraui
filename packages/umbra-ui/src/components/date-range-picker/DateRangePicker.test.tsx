import { render, screen, within } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { createRef } from 'react';
import { expectNoA11yViolations } from '../../test/axe';
import { FormField } from '../form-field/FormField';
import { DateRangePicker, type DateRange } from './DateRangePicker';

const d = (y: number, m: number, day: number) => new Date(y, m - 1, day);
const day = (name: string) => screen.getByRole('button', { name: new RegExp(name) });
const range: DateRange = { from: d(2026, 1, 28), to: d(2026, 2, 3) };

describe('DateRangePicker', () => {
  it('shows the range, opens on its start and selects every day in it across months', async () => {
    const ref = createRef<HTMLButtonElement>();
    render(<FormField label="Period"><DateRangePicker ref={ref} className="mine" locale="en-US" defaultValue={range} /></FormField>);
    const trigger = screen.getByRole('button', { name: /^Period Jan 28.*Feb 3, 2026$/ });
    expect(trigger).toBe(ref.current);
    expect(trigger).toHaveClass('mine');
    await userEvent.click(trigger);
    expect(day('January 28, 2026')).toHaveFocus();
    expect(screen.getByRole('grid', { name: 'February 2026' })).toBeInTheDocument();
    expect(screen.getAllByRole('gridcell', { selected: true })).toHaveLength(7);
    await expectNoA11yViolations(document.body);
  });

  it('picks two days in either order, reports them sorted and closes', async () => {
    const onValueChange = vi.fn();
    const { container } = render(<DateRangePicker aria-label="Period" name="period" locale="en-US" defaultValue={range} onValueChange={onValueChange} />);
    await userEvent.click(screen.getByRole('button'));
    await userEvent.click(day('February 10, 2026'));
    expect(onValueChange).not.toHaveBeenCalled();
    await userEvent.click(day('January 30, 2026'));
    expect(onValueChange).toHaveBeenCalledWith({ from: d(2026, 1, 30), to: d(2026, 2, 10) });
    expect(screen.queryByRole('grid')).not.toBeInTheDocument();
    expect(container.querySelector('input[name=period]')).toHaveValue('2026-01-30/2026-02-10');
  });

  it('moves by day, week, week edge and month from the keyboard, turning pages as needed', async () => {
    render(<DateRangePicker aria-label="Period" locale="en-US" weekStartsOn={1} defaultValue={{ from: d(2026, 1, 31), to: d(2026, 1, 31) }} />);
    await userEvent.click(screen.getByRole('button'));
    await userEvent.keyboard('{PageDown}');
    expect(day('February 28, 2026')).toHaveFocus(); // the month is shorter
    await userEvent.keyboard('{ArrowRight}');
    expect(day('March 1, 2026')).toHaveFocus();
    expect(screen.queryByRole('grid', { name: 'January 2026' })).not.toBeInTheDocument();
    await userEvent.keyboard('{ArrowUp}{Home}');
    expect(day('February 16, 2026')).toHaveFocus();
    await userEvent.keyboard('{End}');
    expect(day('February 22, 2026')).toHaveFocus();
  });

  it('stays within min and max', async () => {
    render(<DateRangePicker aria-label="Period" locale="en-US" months={1} min={d(2026, 1, 27)} max={d(2026, 1, 30)} defaultValue={{ from: d(2026, 1, 28), to: d(2026, 1, 28) }} />);
    await userEvent.click(screen.getByRole('button'));
    expect(day('January 26, 2026')).toBeDisabled();
    expect(screen.getByRole('button', { name: 'Previous month' })).toBeDisabled();
    expect(screen.getByRole('button', { name: 'Next month' })).toBeDisabled();
    await userEvent.keyboard('{ArrowDown}');
    expect(day('January 30, 2026')).toHaveFocus();
  });

  it('applies presets', async () => {
    const onValueChange = vi.fn();
    render(<DateRangePicker aria-label="Period" locale="en-US" value={range} onValueChange={onValueChange} presets={[{ label: 'Launch week', range: () => ({ from: d(2026, 3, 2), to: d(2026, 3, 6) }) }]} />);
    await userEvent.click(screen.getByRole('button'));
    const preset = within(screen.getByRole('dialog', { name: 'Choose dates' })).getByRole('button', { name: 'Launch week' });
    expect(preset).toHaveAttribute('aria-pressed', 'false');
    await userEvent.click(preset);
    expect(onValueChange).toHaveBeenCalledWith({ from: d(2026, 3, 2), to: d(2026, 3, 6) });
    expect(screen.getByRole('button')).toHaveTextContent('Jan 28'); // controlled
  });

  it('is closed off when disabled', async () => {
    render(<DateRangePicker aria-label="Period" disabled />);
    await userEvent.click(screen.getByRole('button', { name: 'Period Pick dates' }));
    expect(screen.queryByRole('dialog')).not.toBeInTheDocument();
  });
});
