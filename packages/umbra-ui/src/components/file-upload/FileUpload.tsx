import { forwardRef, useEffect, useRef, useState } from 'react';
import type { InputHTMLAttributes, ReactNode } from 'react';
import { cx } from '../../utils/cx';
import { IconButton } from '../button/Button';
import { useFieldControl } from '../form-field/FormField';
import { CloseIcon } from '../internal/icons';

/** Formats a byte count, e.g. `1.5 MB`. */
export function formatBytes(bytes: number): string {
  const units = ['B', 'KB', 'MB', 'GB'];
  let i = 0;
  let n = bytes;
  while (n >= 1024 && i < units.length - 1) {
    n /= 1024;
    i++;
  }
  return `${Number(n.toFixed(1))} ${units[i]}`;
}

/** Same rules as the native `accept` attribute, which browsers do not apply to dropped files. */
const accepts = (file: File, accept?: string) => {
  const rules = (accept ?? '').split(',').map((r) => r.trim().toLowerCase()).filter(Boolean);
  if (!rules.length) return true;
  const type = file.type.toLowerCase();
  return rules.some((r) => (r.startsWith('.') ? file.name.toLowerCase().endsWith(r) : r.endsWith('/*') ? type.startsWith(r.slice(0, -1)) : type === r));
};

/** Props for {@link FileUpload}. Remaining props are spread onto the file `<input>`; `className` and `style` go to the wrapper. */
export interface FileUploadProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'type' | 'value' | 'defaultValue' | 'children' | 'size'> {
  /** Controlled list of files. */
  value?: File[];
  /** Called with the full list after files are added or removed. */
  onValueChange?: (files: File[]) => void;
  /** File types to allow, as in the native attribute: `"image/*,.pdf"`. */
  accept?: string;
  /** Allow more than one file. New files are added to the list instead of replacing it. @default false */
  multiple?: boolean;
  /** Largest allowed file, in bytes. */
  maxSize?: number;
  /** Marks the control as invalid (sets `aria-invalid`). Inherited from FormField when omitted. */
  invalid?: boolean;
  /** Text inside the drop area. @default "Drop a file here, or browse" */
  children?: ReactNode;
}

/** A drop area that is also a normal file picker, with a removable list of the chosen files. Submits with forms; uploading is up to you. */
export const FileUpload = forwardRef<HTMLInputElement, FileUploadProps>(function FileUpload(
  { value: controlled, onValueChange, accept, multiple = false, maxSize, invalid, children, className, style, onChange, ...rest },
  ref,
) {
  const [inner, setInner] = useState<File[]>([]);
  const files = controlled ?? inner;
  const [error, setError] = useState('');
  const [over, setOver] = useState(false);
  const input = useRef<HTMLInputElement | null>(null);
  const field = useFieldControl(rest, invalid);

  // Keep the real input in step with the list, so form submission and `required` see dropped and removed files too.
  useEffect(() => {
    if (!input.current || typeof DataTransfer === 'undefined') return;
    const data = new DataTransfer();
    for (const f of files) data.items.add(f);
    input.current.files = data.files;
  }, [files]);

  const commit = (next: File[]) => {
    setInner(next);
    onValueChange?.(next);
  };
  const add = (incoming: File[]) => {
    const problems: string[] = [];
    const good = incoming.filter((f) => {
      const problem = !accepts(f, accept) ? 'is not an accepted file type' : maxSize !== undefined && f.size > maxSize ? `is larger than ${formatBytes(maxSize)}` : '';
      if (problem) problems.push(`${f.name} ${problem}.`);
      return !problem;
    });
    setError(problems.join(' '));
    if (good.length) commit(multiple ? [...files, ...good] : good.slice(0, 1));
  };

  return (
    <div className={cx('umbra-upload', className)} style={style}>
      <label
        className="umbra-upload__area"
        data-over={over || undefined}
        data-disabled={field.disabled || undefined}
        onDragOver={(e) => {
          e.preventDefault();
          if (!field.disabled) setOver(true);
        }}
        onDragLeave={() => setOver(false)}
        onDrop={(e) => {
          e.preventDefault();
          setOver(false);
          if (!field.disabled) add([...e.dataTransfer.files]);
        }}
      >
        <input
          ref={(el) => {
            input.current = el;
            if (typeof ref === 'function') ref(el);
            else if (ref) ref.current = el;
          }}
          className="umbra-sr-only"
          {...rest}
          {...field}
          type="file"
          accept={accept}
          multiple={multiple}
          onChange={(e) => {
            onChange?.(e);
            if (e.target.files?.length) add([...e.target.files]);
          }}
        />
        <span>{children ?? (multiple ? 'Drop files here, or browse' : 'Drop a file here, or browse')}</span>
        {maxSize !== undefined ? <span className="umbra-upload__hint">Up to {formatBytes(maxSize)}{multiple ? ' each' : ''}</span> : null}
      </label>
      <p className="umbra-upload__error" aria-live="polite" hidden={!error}>
        {error}
      </p>
      {files.length ? (
        <ul className="umbra-upload__list">
          {files.map((f, i) => (
            <li key={`${f.name}-${f.lastModified}-${i}`} className="umbra-upload__file">
              <span className="umbra-upload__name">{f.name}</span>
              <span className="umbra-upload__size">{formatBytes(f.size)}</span>
              <IconButton
                size="sm"
                aria-label={`Remove ${f.name}`}
                disabled={field.disabled}
                onClick={() => {
                  commit(files.filter((_, j) => j !== i));
                  input.current?.focus(); // the button is about to disappear
                }}
              >
                <CloseIcon />
              </IconButton>
            </li>
          ))}
        </ul>
      ) : null}
    </div>
  );
});
