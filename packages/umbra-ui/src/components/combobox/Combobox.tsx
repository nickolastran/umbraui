import { forwardRef, useEffect, useId, useRef, useState } from 'react';
import type { InputHTMLAttributes, KeyboardEvent, ReactNode } from 'react';
import { Popover as P } from 'radix-ui';
import { cx } from '../../utils/cx';
import { useFieldControl } from '../form-field/FormField';
import { CheckIcon, ChevronDownIcon } from '../internal/icons';
import type { Size } from '../internal/types';

/** One option in a {@link Combobox}. */
export interface ComboboxOption {
  /** Value reported to `onValueChange` and submitted with forms. */
  value: string;
  /** Visible text; also what the search matches. */
  label: string;
  /** Extra search terms that are not shown. */
  keywords?: string[];
  /** Shown but not selectable. */
  disabled?: boolean;
}

/** Props for {@link Combobox}. Remaining props are spread onto the `<input>`; `className` and `style` go to the wrapper. */
export interface ComboboxProps extends Omit<InputHTMLAttributes<HTMLInputElement>, 'size' | 'value' | 'defaultValue' | 'type' | 'role'> {
  /** Options to search. */
  options: ComboboxOption[];
  /** Controlled value. An empty string means nothing is selected. */
  value?: string;
  /** Initial value when uncontrolled. @default "" */
  defaultValue?: string;
  /** Called with the chosen value, or an empty string when the field is cleared. */
  onValueChange?: (value: string) => void;
  /** Shown when nothing matches. @default "No results" */
  emptyMessage?: ReactNode;
  /** Control height. @default "md" */
  size?: Size;
  /** Marks the value as invalid (sets `aria-invalid`). Inherited from FormField when omitted. */
  invalid?: boolean;
}

// ponytail: plain substring match over every option on each keystroke. Virtualise the list past a few hundred options.
const matches = (o: ComboboxOption, query: string) => [o.label, ...(o.keywords ?? [])].join(' ').toLowerCase().includes(query.trim().toLowerCase());

/** A select you can type in. ↑ and ↓ move through the matches, Enter picks one, Escape closes the list. */
export const Combobox = forwardRef<HTMLInputElement, ComboboxProps>(function Combobox(
  { options, value: controlled, defaultValue = '', onValueChange, emptyMessage = 'No results', size = 'md', invalid, name, className, style, onChange, onKeyDown, onBlur, onClick, ...rest },
  ref,
) {
  const uid = useId();
  const listId = `${uid}-list`;
  const field = useFieldControl(rest, invalid);
  const [inner, setInner] = useState(defaultValue);
  const value = controlled ?? inner;
  const [open, setOpen] = useState(false);
  /** Text typed since the list opened. Kept while closed so the list does not change as it animates out. */
  const [typed, setTyped] = useState<string | null>(null);
  const [activeValue, setActiveValue] = useState<string | undefined>();
  const root = useRef<HTMLDivElement>(null);
  const list = useRef<HTMLDivElement>(null);
  const locked = field.disabled || rest.readOnly;

  const results = typed ? options.filter((o) => matches(o, typed)) : options;
  const enabled = results.filter((o) => !o.disabled);
  const active = enabled.find((o) => o.value === activeValue) ?? enabled.find((o) => o.value === value) ?? enabled[0];
  const optionId = (o: ComboboxOption) => `${uid}-option-${options.indexOf(o)}`;
  const activeId = open && active ? optionId(active) : undefined;

  useEffect(() => {
    if (activeId) list.current?.querySelector('[data-selected="true"]')?.scrollIntoView?.({ block: 'nearest' });
  }, [activeId]);

  const show = () => {
    if (locked || open) return;
    setActiveValue(undefined);
    setTyped(null);
    setOpen(true);
  };
  const hide = () => setOpen(false);
  const commit = (next: string) => {
    if (next === value) return;
    setInner(next);
    onValueChange?.(next);
  };
  const choose = (o: ComboboxOption) => {
    if (o.disabled) return;
    commit(o.value);
    hide();
  };

  const keyDown = (e: KeyboardEvent<HTMLInputElement>) => {
    onKeyDown?.(e);
    if (e.defaultPrevented || e.nativeEvent.isComposing) return;
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
      e.preventDefault();
      if (!open) return show();
      const by = e.key === 'ArrowDown' ? 1 : -1;
      const at = active ? enabled.indexOf(active) : -1;
      setActiveValue(enabled[(at + by + enabled.length) % enabled.length]?.value);
    } else if (e.key === 'Enter' && open) {
      e.preventDefault(); // pick the option instead of submitting the form
      if (active) choose(active);
    }
  };

  return (
    <P.Root open={open} onOpenChange={(next) => !next && hide()}>
      <P.Anchor asChild>
        <div ref={root} className={cx('umbra-combobox', className)} style={style}>
          <input
            ref={ref}
            autoComplete="off"
            className="umbra-input umbra-combobox__input"
            data-size={size}
            {...rest}
            {...field}
            type="text"
            role="combobox"
            aria-expanded={open}
            aria-controls={open ? listId : undefined}
            aria-autocomplete="list"
            aria-activedescendant={activeId}
            value={(open ? typed : null) ?? options.find((o) => o.value === value)?.label ?? ''}
            onChange={(e) => {
              onChange?.(e);
              setTyped(e.target.value);
              setActiveValue(undefined);
              setOpen(true);
              if (e.target.value === '') commit('');
            }}
            onClick={(e) => {
              onClick?.(e);
              show();
            }}
            onKeyDown={keyDown}
            onBlur={(e) => {
              onBlur?.(e);
              hide(); // unfinished text goes back to the selected option
            }}
          />
          <ChevronDownIcon className="umbra-combobox__icon" />
          {name ? <input type="hidden" name={name} value={value} disabled={field.disabled} /> : null}
        </div>
      </P.Anchor>
      <P.Portal>
        <P.Content
          ref={list}
          id={listId}
          role="listbox"
          aria-label={rest['aria-label'] ?? 'Options'}
          className="umbra-menu umbra-combobox__list"
          sideOffset={4}
          collisionPadding={8}
          // Focus never leaves the text field, and using the field does not count as clicking outside.
          onOpenAutoFocus={(e) => e.preventDefault()}
          onCloseAutoFocus={(e) => e.preventDefault()}
          onInteractOutside={(e) => root.current?.contains(e.target as Node) && e.preventDefault()}
          onMouseDown={(e) => e.preventDefault()}
        >
          {results.map((o) => (
            // Options are operated from the text field via aria-activedescendant; pointer use is an enhancement.
            // eslint-disable-next-line jsx-a11y/click-events-have-key-events
            <div
              key={o.value}
              id={optionId(o)}
              role="option"
              tabIndex={-1}
              aria-selected={o.value === value}
              aria-disabled={o.disabled || undefined}
              className="umbra-menu__item"
              data-selected={o === active}
              data-disabled={o.disabled ? '' : undefined}
              onPointerMove={() => !o.disabled && setActiveValue(o.value)}
              onClick={() => choose(o)}
            >
              {o.label}
              {o.value === value ? (
                <span className="umbra-menu__indicator">
                  <CheckIcon />
                </span>
              ) : null}
            </div>
          ))}
          {results.length === 0 ? (
            <div role="option" aria-disabled="true" aria-selected="false" tabIndex={-1} className="umbra-combobox__empty">
              {emptyMessage}
            </div>
          ) : null}
        </P.Content>
      </P.Portal>
    </P.Root>
  );
});
