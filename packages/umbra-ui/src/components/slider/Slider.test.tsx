import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { expectNoA11yViolations } from '../../test/axe';
import { FormField } from '../form-field/FormField';
import { Slider } from './Slider';

describe('Slider', () => {
  it('is named by its FormField label and moves with arrow keys', async () => {
    const onValueChange = vi.fn();
    const { container } = render(
      <FormField label="Volume" description="0 to 100">
        <Slider defaultValue={[40]} onValueChange={onValueChange} />
      </FormField>,
    );
    const thumb = screen.getByRole('slider', { name: 'Volume' });
    expect(thumb).toHaveAccessibleDescription('0 to 100');
    thumb.focus();
    await userEvent.keyboard('{ArrowRight}');
    expect(onValueChange).toHaveBeenCalledWith([41]);
    await expectNoA11yViolations(container);
  });

  it('renders one labelled thumb per value for ranges', () => {
    render(<Slider defaultValue={[20, 80]} thumbLabels={['Minimum price', 'Maximum price']} />);
    expect(screen.getByRole('slider', { name: 'Minimum price' })).toHaveAttribute('aria-valuenow', '20');
    expect(screen.getByRole('slider', { name: 'Maximum price' })).toHaveAttribute('aria-valuenow', '80');
  });
});
