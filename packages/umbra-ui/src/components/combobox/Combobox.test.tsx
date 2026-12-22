import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { expectNoA11yViolations } from '../../test/axe';
import { FormField } from '../form-field/FormField';
import { Combobox } from './Combobox';

const options = [
  { value: 'iad', label: 'Washington, D.C.', keywords: ['us-east'] },
  { value: 'fra', label: 'Frankfurt' },
  { value: 'gru', label: 'São Paulo', disabled: true },
  { value: 'syd', label: 'Sydney' },
];

describe('Combobox', () => {
  it('filters while typing and picks with Enter', async () => {
    const onValueChange = vi.fn();
    render(<FormField label="Region"><Combobox options={options} onValueChange={onValueChange} /></FormField>);
    const input = screen.getByRole('combobox', { name: 'Region' });
    await userEvent.type(input, 'fra');
    expect(screen.getAllByRole('option')).toHaveLength(1);
    await expectNoA11yViolations();
    await userEvent.keyboard('{Enter}');
    expect(onValueChange).toHaveBeenCalledExactlyOnceWith('fra');
    expect(input).toHaveValue('Frankfurt');
    expect(input).toHaveFocus();
    expect(screen.queryByRole('listbox')).not.toBeInTheDocument();
  });

  it('moves with the arrow keys, skipping disabled options', async () => {
    render(<Combobox aria-label="Region" options={options} defaultValue="fra" />);
    const input = screen.getByRole('combobox');
    await userEvent.click(input);
    expect(screen.getAllByRole('option')).toHaveLength(4);
    await userEvent.keyboard('{ArrowDown}');
    expect(input).toHaveAttribute('aria-activedescendant', screen.getByRole('option', { name: 'Sydney' }).id);
    await userEvent.keyboard('{Enter}');
    expect(input).toHaveValue('Sydney');
  });

  it('matches keywords, picks by click, and reports no matches', async () => {
    render(<Combobox aria-label="Region" options={options} />);
    const input = screen.getByRole('combobox');
    await userEvent.type(input, 'us-east');
    await userEvent.click(screen.getByRole('option', { name: 'Washington, D.C.' }));
    expect(input).toHaveValue('Washington, D.C.');
    await userEvent.type(input, 'zzz');
    expect(screen.getByRole('option')).toHaveTextContent('No results');
  });

  it('restores the selection after Escape or blur, and clears when emptied', async () => {
    const onValueChange = vi.fn();
    render(<Combobox aria-label="Region" name="region" options={options} defaultValue="fra" onValueChange={onValueChange} />);
    const input = screen.getByRole('combobox');
    await userEvent.type(input, 'x{Escape}');
    expect(input).toHaveValue('Frankfurt');
    await userEvent.type(input, 'x');
    await userEvent.tab();
    expect(input).toHaveValue('Frankfurt');
    expect(onValueChange).not.toHaveBeenCalled();
    await userEvent.clear(input);
    expect(onValueChange).toHaveBeenLastCalledWith('');
    expect(document.querySelector<HTMLInputElement>('input[name=region]')).toHaveValue('');
  });

  it('does not open when disabled', async () => {
    render(<Combobox aria-label="Region" options={options} disabled />);
    await userEvent.click(screen.getByRole('combobox'));
    expect(screen.queryByRole('listbox')).not.toBeInTheDocument();
  });
});
