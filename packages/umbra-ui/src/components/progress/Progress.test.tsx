import { render, screen } from '@testing-library/react';
import { expectNoA11yViolations } from '../../test/axe';
import { Progress } from './Progress';

describe('Progress', () => {
  it('exposes the value and clamps the bar', async () => {
    const { container } = render(<Progress aria-label="Upload" value={150} max={200} />);
    const bar = screen.getByRole('progressbar', { name: 'Upload' });
    expect(bar).toHaveAttribute('aria-valuenow', '150');
    expect(bar).toHaveAttribute('aria-valuemax', '200');
    expect(bar.firstElementChild).toHaveStyle({ translate: '-25% 0' });
    await expectNoA11yViolations(container);
  });

  it('is indeterminate without a value', () => {
    render(<Progress aria-label="Loading" />);
    expect(screen.getByRole('progressbar')).not.toHaveAttribute('aria-valuenow');
    expect(screen.getByRole('progressbar')).toHaveAttribute('data-state', 'indeterminate');
  });
});
