import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { expectNoA11yViolations } from '../../test/axe';
import { Pagination, pageRange } from './Pagination';

describe('pageRange', () => {
  it('keeps first, last and neighbours, with gaps', () => {
    expect(pageRange(1, 0)).toEqual([]);
    expect(pageRange(1, 1)).toEqual([1]);
    expect(pageRange(1, 7)).toEqual([1, 2, 3, 4, 5, 6, 7]); // fits: show all
    expect(pageRange(1, 10)).toEqual([1, 2, '…', 10]);
    expect(pageRange(5, 10)).toEqual([1, '…', 4, 5, 6, '…', 10]);
    expect(pageRange(4, 10)).toEqual([1, 2, 3, 4, 5, '…', 10]); // a one-page gap shows the page
    expect(pageRange(10, 10, 2)).toEqual([1, '…', 8, 9, 10]);
  });
});

describe('Pagination', () => {
  it('moves between pages and marks the current one', async () => {
    const onPageChange = vi.fn();
    const { container } = render(<Pagination count={10} onPageChange={onPageChange} />);
    expect(screen.getByRole('button', { name: 'Previous page' })).toBeDisabled();
    expect(screen.getByRole('button', { name: 'Page 1' })).toHaveAttribute('aria-current', 'page');
    await userEvent.click(screen.getByRole('button', { name: 'Next page' }));
    expect(onPageChange).toHaveBeenLastCalledWith(2);
    expect(screen.getByRole('button', { name: 'Page 2' })).toHaveAttribute('aria-current', 'page');
    await userEvent.click(screen.getByRole('button', { name: 'Page 10' }));
    expect(screen.getByRole('button', { name: 'Next page' })).toBeDisabled();
    await expectNoA11yViolations(container);
  });

  it('follows the page prop when controlled', async () => {
    const onPageChange = vi.fn();
    render(<Pagination count={5} page={3} onPageChange={onPageChange} />);
    await userEvent.click(screen.getByRole('button', { name: 'Page 4' }));
    expect(onPageChange).toHaveBeenCalledWith(4);
    expect(screen.getByRole('button', { name: 'Page 3' })).toHaveAttribute('aria-current', 'page');
  });
});
