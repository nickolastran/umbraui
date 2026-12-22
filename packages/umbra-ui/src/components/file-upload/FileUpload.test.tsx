import { fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { expectNoA11yViolations } from '../../test/axe';
import { FormField } from '../form-field/FormField';
import { FileUpload, formatBytes } from './FileUpload';

const file = (name: string, type: string, size = 10) => new File(['x'.repeat(size)], name, { type });

describe('FileUpload', () => {
  it('adds picked files, lists them and removes them', async () => {
    const onValueChange = vi.fn();
    const { container } = render(<FormField label="Assets"><FileUpload multiple onValueChange={onValueChange} /></FormField>);
    const input = screen.getByLabelText(/Assets/);
    await userEvent.upload(input, [file('a.png', 'image/png'), file('b.png', 'image/png')]);
    expect(screen.getAllByRole('listitem')).toHaveLength(2);
    await expectNoA11yViolations(container);
    await userEvent.click(screen.getByRole('button', { name: 'Remove a.png' }));
    expect(onValueChange.mock.lastCall![0].map((f: File) => f.name)).toEqual(['b.png']);
    expect(input).toHaveFocus();
  });

  it('checks type and size on drop and says what was wrong', () => {
    const onValueChange = vi.fn();
    render(<FileUpload multiple accept="image/*,.pdf" maxSize={1024} onValueChange={onValueChange} />);
    const area = screen.getByText('Drop files here, or browse').closest('label')!;
    fireEvent.drop(area, { dataTransfer: { files: [file('a.png', 'image/png'), file('DOC.PDF', ''), file('c.txt', 'text/plain'), file('big.png', 'image/png', 2048)] } });
    expect(onValueChange.mock.lastCall![0].map((f: File) => f.name)).toEqual(['a.png', 'DOC.PDF']);
    expect(screen.getByText('c.txt is not an accepted file type. big.png is larger than 1 KB.')).toBeInTheDocument();
  });

  it('keeps one file unless multiple, and ignores drops while disabled', () => {
    const onValueChange = vi.fn();
    const { rerender } = render(<FileUpload onValueChange={onValueChange} />);
    const drop = () => fireEvent.drop(document.querySelector('label')!, { dataTransfer: { files: [file('a', ''), file('b', '')] } });
    drop();
    expect(onValueChange.mock.lastCall![0]).toHaveLength(1);
    rerender(<FileUpload disabled onValueChange={onValueChange} />);
    drop();
    expect(onValueChange).toHaveBeenCalledTimes(1);
  });

  it('formats sizes', () => {
    expect([0, 1023, 1536, 5 * 1024 ** 2].map(formatBytes)).toEqual(['0 B', '1023 B', '1.5 KB', '5 MB']);
  });
});
