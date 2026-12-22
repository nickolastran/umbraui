import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { expectNoA11yViolations } from '../../test/axe';
import { FormField } from '../form-field/FormField';
import { NumberInput } from './NumberInput';

describe('NumberInput', () => {
  it('is named by its FormField and steps with the buttons', async () => {
    const onValueChange = vi.fn();
    const { container } = render(
      <FormField label="Replicas">
        <NumberInput defaultValue={2} min={1} max={3} onValueChange={onValueChange} />
      </FormField>,
    );
    const input = screen.getByRole('spinbutton', { name: 'Replicas' });
    await userEvent.click(screen.getByRole('button', { name: 'Increase' }));
    expect(input).toHaveValue(3);
    expect(onValueChange).toHaveBeenLastCalledWith(3);
    expect(screen.getByRole('button', { name: 'Increase' })).toBeDisabled();
    await expectNoA11yViolations(container);
  });

  it('clamps typed values on blur and reports an empty field as null', async () => {
    const onValueChange = vi.fn();
    render(<NumberInput aria-label="Replicas" defaultValue={2} min={1} max={10} onValueChange={onValueChange} />);
    const input = screen.getByRole('spinbutton');
    await userEvent.clear(input);
    expect(onValueChange).toHaveBeenLastCalledWith(null);
    await userEvent.type(input, '99');
    await userEvent.tab();
    expect(input).toHaveValue(10);
    expect(onValueChange).toHaveBeenLastCalledWith(10);
  });

  it('steps decimals without floating point drift', async () => {
    render(<NumberInput aria-label="Ratio" defaultValue={0.2} step={0.1} />);
    await userEvent.click(screen.getByRole('button', { name: 'Increase' }));
    expect(screen.getByRole('spinbutton')).toHaveValue(0.3);
  });

  it('stays on the controlled value', async () => {
    render(<NumberInput aria-label="Fixed" value={5} />);
    await userEvent.click(screen.getByRole('button', { name: 'Increase' }));
    expect(screen.getByRole('spinbutton')).toHaveValue(5);
  });

  it('locks the buttons when disabled or read-only', () => {
    render(<><NumberInput aria-label="Off" disabled /><NumberInput aria-label="Read" readOnly /></>);
    for (const b of screen.getAllByRole('button')) expect(b).toBeDisabled();
  });
});
