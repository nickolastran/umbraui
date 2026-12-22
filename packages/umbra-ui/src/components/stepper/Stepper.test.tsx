import { render, screen } from '@testing-library/react';
import { expectNoA11yViolations } from '../../test/axe';
import { Stepper } from './Stepper';

const steps = [{ label: 'Import' }, { label: 'Configure', description: 'Set variables' }, { label: 'Deploy' }];

describe('Stepper', () => {
  it('marks completed, current and upcoming steps', async () => {
    const { container } = render(<Stepper steps={steps} current={2} aria-label="Setup" />);
    const [first, second, third] = screen.getAllByRole('listitem');
    expect(first).toHaveTextContent('Import (completed)');
    expect(second).toHaveAttribute('aria-current', 'step');
    expect(third).not.toHaveAttribute('aria-current');
    expect(third).not.toHaveTextContent('completed');
    await expectNoA11yViolations(container);
  });

  it('completes every step when current is past the end', () => {
    const { container } = render(<Stepper steps={steps} current={4} />);
    expect(container.querySelectorAll('[data-state=complete]')).toHaveLength(3);
  });
});
