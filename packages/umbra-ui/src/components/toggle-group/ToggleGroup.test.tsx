import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { expectNoA11yViolations } from '../../test/axe';
import { FormField } from '../form-field/FormField';
import { ToggleGroup, ToggleGroupItem } from './ToggleGroup';

describe('ToggleGroup', () => {
  it('presses one item at a time, by pointer and keyboard', async () => {
    const onValueChange = vi.fn();
    const { container } = render(
      <FormField label="View">
        <ToggleGroup type="single" defaultValue="list" onValueChange={onValueChange}>
          <ToggleGroupItem value="list">List</ToggleGroupItem>
          <ToggleGroupItem value="grid">Grid</ToggleGroupItem>
        </ToggleGroup>
      </FormField>,
    );
    expect(container.querySelector('.umbra-toggle-group')).toHaveAccessibleName('View');
    expect(screen.getByRole('radio', { name: 'List' })).toBeChecked();
    await userEvent.tab();
    await userEvent.keyboard('{ArrowRight}{Enter}');
    expect(onValueChange).toHaveBeenLastCalledWith('grid');
    expect(screen.getByRole('radio', { name: 'Grid' })).toBeChecked();
    await expectNoA11yViolations(container);
  });

  it('allows several pressed items', async () => {
    const onValueChange = vi.fn();
    render(
      <ToggleGroup type="multiple" aria-label="Format" defaultValue={['b']} onValueChange={onValueChange}>
        <ToggleGroupItem value="b">Bold</ToggleGroupItem>
        <ToggleGroupItem value="i">Italic</ToggleGroupItem>
      </ToggleGroup>,
    );
    await userEvent.click(screen.getByRole('button', { name: 'Italic' }));
    expect(onValueChange).toHaveBeenLastCalledWith(['b', 'i']);
  });
});
