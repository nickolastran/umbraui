import { forwardRef, useEffect, useId, useLayoutEffect, useRef, useState } from 'react';
import type { CSSProperties, InputHTMLAttributes, ReactNode } from 'react';
import { AnimatePresence, animate, motion } from 'motion/react';
import { useFieldControl } from '../../components/form-field/FormField';
import { SuccessIcon } from '../../components/internal/icons';
import type { Size } from '../../components/internal/types';
import { cx } from '../../utils/cx';
import { useReducedMotion, type ReducedMotionSetting } from '../../utils/reduced-motion';
import { motionTokens, transitions } from '../presets';

// The selection is applied before paint; on the server there is nothing to select.
const useIsomorphicLayoutEffect = typeof window === 'undefined' ? useEffect : useLayoutEffect;

/** Props for {@link OTPInput}. Remaining props are spread onto the `<input>`; `className` and `style` go to the wrapper. */
export interface OTPInputProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size' | 'value' | 'defaultValue' | 'type' | 'maxLength' | 'onChange'> {
  /** Number of characters in the code. @default 6 */
  length?: number;
  /** Controlled value. */
  value?: string;
  /** Initial value when uncontrolled. @default "" */
  defaultValue?: string;
  /** Called with the code on every change. */
  onValueChange?: (value: string) => void;
  /** Called with the full code each time the last box is filled. Start verifying here. */
  onComplete?: (value: string) => void;
  /** Accepts letters as well as digits, shown in capitals. @default false */
  alphanumeric?: boolean;
  /** Box size. @default "md" */
  size?: Size;
  /** Marks the code as wrong: the boxes shake and the next character starts over. Inherited from FormField when omitted. */
  invalid?: boolean;
  /** Locks the field and pulses the boxes while the code is checked. Keeps focus. @default false */
  loading?: boolean;
  /** Locks the field and turns the boxes into a confirmation. @default false */
  success?: boolean;
  /** Text of the confirmation, also announced. @default "Verified" */
  successLabel?: ReactNode;
  /** Reduced-motion override. Under reduced motion nothing glides, pops or shakes. @default "system" */
  reducedMotion?: ReducedMotionSetting;
}

/**
 * A one-time code field. It is one real text input drawn as separate boxes, so paste, SMS autofill, forms and
 * screen readers all treat it as a single field.
 */
export const OTPInput = forwardRef<HTMLInputElement, OTPInputProps>(function OTPInput(
  {
    length = 6,
    value: controlled,
    defaultValue = '',
    onValueChange,
    onComplete,
    alphanumeric = false,
    size = 'md',
    invalid,
    loading = false,
    success = false,
    successLabel = 'Verified',
    reducedMotion,
    readOnly,
    className,
    style,
    onKeyDown,
    onPaste,
    onFocus,
    onBlur,
    onClick,
    ...rest
  },
  ref,
) {
  const reduced = useReducedMotion(reducedMotion);
  const field = useFieldControl(rest, invalid);
  const clean = (s: string) => s.replace(alphanumeric ? /[^a-z0-9]/gi : /\D/g, '').toUpperCase().slice(0, length);
  const [inner, setInner] = useState(() => clean(defaultValue));
  const value = controlled ?? inner;
  const [focused, setFocused] = useState(false);
  /** Box the caret is on. A new object each time, so the DOM selection is re-applied even when the index repeats. */
  const [caret, setCaret] = useState<{ at: number; all?: boolean }>({ at: 0 });
  /** Where the latest input landed; `null` until the user types, so a preset value does not animate in. */
  const [filledFrom, setFilledFrom] = useState<number | null>(null);
  const input = useRef<HTMLInputElement | null>(null);
  const cells = useRef<HTMLDivElement>(null);
  const ringId = useId();
  const locked = loading || success || readOnly || field.disabled;
  const at = Math.min(caret.at, value.length, length - 1);

  // Keep the current box's character selected, so typing replaces it instead of pushing the rest along.
  useIsomorphicLayoutEffect(() => {
    if (focused) input.current?.setSelectionRange(caret.all ? 0 : at, caret.all ? value.length : Math.min(at + 1, value.length));
  }, [caret, at, value, focused]);

  const failed = Boolean(field['aria-invalid']) && field['aria-invalid'] !== 'false' && !loading;
  const wasFailed = useRef(failed);
  useEffect(() => {
    if (failed && !wasFailed.current) {
      setCaret({ at: 0, all: true });
      if (!reduced && cells.current) animate(cells.current, { x: [0, -6, 5, -3, 2, 0] }, { duration: motionTokens.duration.slow });
    }
    wasFailed.current = failed;
  }, [failed, reduced]);

  const commit = (next: string, to: number, from: number) => {
    setCaret({ at: to });
    setFilledFrom(from);
    if (next === value) return;
    setInner(next);
    onValueChange?.(next);
    if (next.length === length) onComplete?.(next);
  };

  return (
    <div
      className={cx('umbra-otp', className)}
      style={style}
      // Codes read left to right in every language.
      dir="ltr"
      data-size={size}
      data-loading={loading || undefined}
      data-success={success || undefined}
      data-invalid={failed || undefined}
      data-disabled={field.disabled || undefined}
    >
      <input
        autoComplete="one-time-code"
        inputMode={alphanumeric ? 'text' : 'numeric'}
        autoCapitalize="characters"
        spellCheck={false}
        {...rest}
        {...field}
        ref={(el) => {
          input.current = el;
          if (typeof ref === 'function') ref(el);
          else if (ref) ref.current = el;
        }}
        type="text"
        className="umbra-otp__input"
        readOnly={locked}
        aria-busy={loading || undefined}
        value={value}
        onChange={(e) => {
          const next = clean(e.target.value);
          const to = clean(e.target.value.slice(0, e.target.selectionStart ?? undefined)).length;
          commit(next, to, Math.max(0, to - Math.max(1, next.length - value.length)));
        }}
        onPaste={(e) => {
          onPaste?.(e);
          if (e.defaultPrevented || locked) return;
          e.preventDefault();
          const text = clean(e.clipboardData.getData('text'));
          const { selectionStart, selectionEnd } = e.currentTarget;
          // A whole code replaces what is there; a fragment goes in at the caret.
          const start = text.length === length ? 0 : (selectionStart ?? value.length);
          if (text) commit(clean(value.slice(0, start) + text + value.slice(selectionEnd ?? start)), start + text.length, start);
        }}
        onKeyDown={(e) => {
          onKeyDown?.(e);
          if (e.defaultPrevented || e.ctrlKey || e.metaKey || e.altKey) return;
          const to = { ArrowLeft: at - 1, ArrowRight: at + 1, Home: 0, End: value.length }[e.key];
          if (to !== undefined && !e.shiftKey) setCaret({ at: Math.max(0, to) });
          // Stop characters the code cannot contain before they replace the selected one.
          else if (e.key.length > 1 || clean(e.key)) return;
          e.preventDefault();
        }}
        onFocus={(e) => {
          onFocus?.(e);
          setFocused(true);
          setCaret(failed ? { at: 0, all: true } : { at: value.length });
        }}
        onBlur={(e) => {
          onBlur?.(e);
          setFocused(false);
        }}
        onClick={(e) => {
          onClick?.(e);
          const box = e.currentTarget.getBoundingClientRect();
          // A click from the keyboard or a label has no position.
          if (e.detail && box.width) setCaret({ at: Math.floor(((e.clientX - box.left) / box.width) * length) });
        }}
      />
      <div ref={cells} className="umbra-otp__cells" aria-hidden="true">
        {Array.from({ length }, (_, i) => {
          const char = value[i];
          const active = focused && !locked && i === at;
          return (
            <span key={i} className="umbra-otp__cell" style={{ '--_i': i } as CSSProperties}>
              {char ? (
                <motion.span
                  key={char}
                  className="umbra-otp__char"
                  initial={filledFrom === null || reduced ? false : { opacity: 0, scale: 0.5 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ ...transitions.snappy, delay: Math.max(0, i - (filledFrom ?? i)) * motionTokens.duration.stagger }}
                >
                  {char}
                </motion.span>
              ) : active ? (
                <span className="umbra-otp__caret" />
              ) : null}
              {active ? <motion.span className="umbra-otp__ring" layoutId={ringId} transition={reduced ? transitions.instant : transitions.snappy} /> : null}
            </span>
          );
        })}
      </div>
      <AnimatePresence initial={false}>
        {success ? (
          <motion.div
            className="umbra-otp__success"
            aria-hidden="true"
            initial={{ opacity: 0, scale: reduced ? 1 : 0.94 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, transition: transitions.fast }}
            transition={reduced ? transitions.fast : transitions.snappy}
          >
            <SuccessIcon />
            {successLabel}
          </motion.div>
        ) : null}
      </AnimatePresence>
      <span className="umbra-sr-only" role="status">
        {success ? successLabel : null}
      </span>
    </div>
  );
});
