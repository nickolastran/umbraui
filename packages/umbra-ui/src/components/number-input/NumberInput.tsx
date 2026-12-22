import { forwardRef, useRef, useState } from 'react';
import type { InputHTMLAttributes } from 'react';
import { cx } from '../../utils/cx';
import { useFieldControl } from '../form-field/FormField';
import { MinusIcon, PlusIcon } from '../internal/icons';
import type { Size } from '../internal/types';

/** Props for {@link NumberInput}. Remaining props are spread onto the `<input>`; `className` and `style` go to the wrapper. */
export interface NumberInputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size' | 'type' | 'value' | 'defaultValue' | 'min' | 'max' | 'step'> {
  /** Controlled value. `null` is an empty field. */
  value?: number | null;
  /** Initial value when uncontrolled. @default null */
  defaultValue?: number | null;
  /** Called with the new number, or `null` when the field is emptied. */
  onValueChange?: (value: number | null) => void;
  /** Smallest allowed value. Typed values are clamped on blur. */
  min?: number;
  /** Largest allowed value. Typed values are clamped on blur. */
  max?: number;
  /** Amount added or removed by the buttons and arrow keys. @default 1 */
  step?: number;
  /** Control height. @default "md" */
  size?: Size;
  /** Marks the value as invalid (sets `aria-invalid`). Inherited from FormField when omitted. */
  invalid?: boolean;
  /** Accessible name of the plus button. @default "Increase" */
  incrementLabel?: string;
  /** Accessible name of the minus button. @default "Decrease" */
  decrementLabel?: string;
}

/** A number field with minus and plus buttons. Built on the native number input, so arrow keys and form validation work. */
export const NumberInput = forwardRef<HTMLInputElement, NumberInputProps>(function NumberInput(
  {
    value: controlled,
    defaultValue = null,
    onValueChange,
    min,
    max,
    step = 1,
    size = 'md',
    invalid,
    incrementLabel = 'Increase',
    decrementLabel = 'Decrease',
    className,
    style,
    onChange,
    onBlur,
    ...rest
  },
  ref,
) {
  const [inner, setInner] = useState(defaultValue);
  const value = controlled === undefined ? inner : controlled;
  const input = useRef<HTMLInputElement | null>(null);
  const field = useFieldControl(rest, invalid);
  const locked = field.disabled || rest.readOnly;

  const commit = (next: number | null) => {
    if (next === value) return;
    setInner(next);
    onValueChange?.(next);
  };
  // The browser does the arithmetic (no 0.1 + 0.2 drift) and the event goes through the same path as typing.
  const nudge = (by: 1 | -1) => {
    const el = input.current;
    if (!el) return;
    if (by > 0) el.stepUp();
    else el.stepDown();
    el.dispatchEvent(new Event('input', { bubbles: true }));
  };

  return (
    <div className={cx('umbra-number-input', className)} style={style} data-size={size}>
      <button
        type="button"
        className="umbra-number-input__step"
        aria-label={decrementLabel}
        // The arrow keys do the same job, so the buttons stay out of the tab order.
        tabIndex={-1}
        disabled={locked || (value !== null && min !== undefined && value <= min)}
        onClick={() => nudge(-1)}
      >
        <MinusIcon />
      </button>
      <input
        ref={(el) => {
          input.current = el;
          if (typeof ref === 'function') ref(el);
          else if (ref) ref.current = el;
        }}
        className="umbra-input umbra-number-input__field"
        data-size={size}
        {...rest}
        {...field}
        type="number"
        min={min}
        max={max}
        step={step}
        value={value ?? ''}
        onChange={(e) => {
          onChange?.(e);
          const n = e.target.valueAsNumber;
          commit(Number.isNaN(n) ? null : n);
        }}
        onBlur={(e) => {
          onBlur?.(e);
          if (value !== null) commit(Math.min(max ?? Infinity, Math.max(min ?? -Infinity, value)));
        }}
      />
      <button
        type="button"
        className="umbra-number-input__step"
        aria-label={incrementLabel}
        tabIndex={-1}
        disabled={locked || (value !== null && max !== undefined && value >= max)}
        onClick={() => nudge(1)}
      >
        <PlusIcon />
      </button>
    </div>
  );
});
