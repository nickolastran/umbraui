import { forwardRef, useEffect, useId, useMemo, useRef, useState } from 'react';
import type { ButtonHTMLAttributes, KeyboardEvent, ReactNode } from 'react';
import { Popover as P } from 'radix-ui';
import { cx } from '../../utils/cx';
import { Button, IconButton } from '../button/Button';
import { useFieldControl, useFieldLabelId } from '../form-field/FormField';
import { CalendarIcon, ChevronLeftIcon, ChevronRightIcon } from '../internal/icons';
import type { Size } from '../internal/types';

/** A pair of days, both included. Times are ignored. */
export interface DateRange {
  /** First day. */
  from: Date;
  /** Last day. */
  to: Date;
}

/** A shortcut listed beside the calendars of a {@link DateRangePicker}. */
export interface DateRangePreset {
  /** Visible text. */
  label: string;
  /** Works out the range when the panel is open. `today` is midnight, local time. */
  range: (today: Date) => DateRange;
}

/** Props for {@link DateRangePicker}. Remaining props are spread onto the trigger button. */
export interface DateRangePickerProps extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, 'value' | 'defaultValue' | 'children' | 'type'> {
  /** Controlled range; `null` is empty. */
  value?: DateRange | null;
  /** Initial range when uncontrolled. @default null */
  defaultValue?: DateRange | null;
  /** Called with the new range once both days are picked. */
  onValueChange?: (value: DateRange) => void;
  /** Earliest day that can be picked. */
  min?: Date;
  /** Latest day that can be picked. */
  max?: Date;
  /** Shortcuts such as "Last 7 days". */
  presets?: DateRangePreset[];
  /** Months shown side by side. @default 2 */
  months?: 1 | 2;
  /** First day of the week: 0 is Sunday, 1 is Monday. @default 0 */
  weekStartsOn?: 0 | 1 | 2 | 3 | 4 | 5 | 6;
  /** BCP 47 locale for month, weekday and day names. Defaults to the runtime locale. */
  locale?: string;
  /** Text shown when no range is selected. @default "Pick dates" */
  placeholder?: ReactNode;
  /** Field name. Submits an ISO interval such as `2026-11-23/2026-12-22`. */
  name?: string;
  /** Control height. @default "md" */
  size?: Size;
  /** Marks the value as invalid (sets `aria-invalid`). Inherited from FormField when omitted. */
  invalid?: boolean;
  /** Accessible name of the panel. @default "Choose dates" */
  panelLabel?: string;
  /** Accessible name of the back button. @default "Previous month" */
  previousLabel?: string;
  /** Accessible name of the forward button. @default "Next month" */
  nextLabel?: string;
}

// Calendar maths on local dates. Going through the constructor keeps every result at midnight across clock changes.
const dayOf = (d: Date) => new Date(d.getFullYear(), d.getMonth(), d.getDate());
const addDays = (d: Date, n: number) => new Date(d.getFullYear(), d.getMonth(), d.getDate() + n);
const addMonths = (d: Date, n: number) => {
  const lastDay = new Date(d.getFullYear(), d.getMonth() + n + 1, 0).getDate();
  return new Date(d.getFullYear(), d.getMonth() + n, Math.min(d.getDate(), lastDay)); // Jan 31 → Feb 28, not Mar 3
};
/** Months since year 0, so stepping and comparing months is plain arithmetic. */
const monthOf = (d: Date) => d.getFullYear() * 12 + d.getMonth();
const iso = (d: Date) => [d.getFullYear(), d.getMonth() + 1, d.getDate()].map((n) => String(n).padStart(2, '0')).join('-');
const inOrder = (a: Date, b: Date): DateRange => (a <= b ? { from: a, to: b } : { from: b, to: a });

/** Picks a start and an end day from a calendar, with optional shortcuts. The range previews as you move. */
export const DateRangePicker = forwardRef<HTMLButtonElement, DateRangePickerProps>(function DateRangePicker(
  {
    value: controlled,
    defaultValue = null,
    onValueChange,
    min,
    max,
    presets,
    months = 2,
    weekStartsOn = 0,
    locale,
    placeholder = 'Pick dates',
    name,
    size = 'md',
    invalid,
    panelLabel = 'Choose dates',
    previousLabel = 'Previous month',
    nextLabel = 'Next month',
    className,
    ...rest
  },
  ref,
) {
  const uid = useId();
  const labelId = useFieldLabelId();
  // `required` is not valid on a button; the FormField label already shows it.
  const { id = `${uid}-trigger`, required: _required, ...field } = useFieldControl(rest, invalid);
  const [inner, setInner] = useState(defaultValue);
  const raw = controlled === undefined ? inner : controlled;
  const value = raw && inOrder(dayOf(raw.from), dayOf(raw.to));
  const first = min && dayOf(min);
  const last = max && dayOf(max);

  const [open, setOpen] = useState(false);
  /** First day picked, while waiting for the second. */
  const [anchor, setAnchor] = useState<Date | null>(null);
  /** Day under the keyboard or pointer: the tab stop of the grid and the moving end of the preview. */
  const [cursor, setCursor] = useState(() => new Date(0));
  /** First month on show, see {@link monthOf}. */
  const [view, setView] = useState(0);
  const grids = useRef<HTMLDivElement>(null);
  const focusCursor = useRef(false);

  const clamp = (d: Date) => (first && d < first ? first : last && d > last ? last : d);
  const allowed = (d: Date) => +clamp(d) === +d;
  const shown = anchor ? inOrder(anchor, cursor) : value;
  const today = dayOf(new Date());

  const fmt = useMemo(() => {
    const f = (options: Intl.DateTimeFormatOptions) => new Intl.DateTimeFormat(locale, options);
    return { range: f({ dateStyle: 'medium' }), day: f({ dateStyle: 'full' }), month: f({ month: 'long', year: 'numeric' }), short: f({ weekday: 'short' }), long: f({ weekday: 'long' }) };
  }, [locale]);

  useEffect(() => {
    if (focusCursor.current) grids.current?.querySelector<HTMLElement>('[tabindex="0"]')?.focus();
    focusCursor.current = false;
  }, [cursor]);

  const change = (next: boolean) => {
    if (next) {
      const start = clamp(value?.from ?? today);
      setAnchor(null);
      setCursor(start);
      // Do not open on a month that is entirely out of range.
      setView(last ? Math.max(Math.min(monthOf(start), monthOf(last) - months + 1), first ? monthOf(first) : 0) : monthOf(start));
    }
    setOpen(next);
  };
  const commit = (range: DateRange) => {
    const next = inOrder(dayOf(range.from), dayOf(range.to));
    setAnchor(null);
    setInner(next);
    onValueChange?.(next);
    setOpen(false);
  };
  const pick = (d: Date) => {
    if (anchor) return commit(inOrder(anchor, d));
    setAnchor(d);
    setCursor(d);
  };
  const turn = (by: 1 | -1) => {
    setView(view + by);
    // Keep the tab stop on a visible month.
    const m = monthOf(cursor) - view - by;
    if (m < 0 || m >= months) setCursor(clamp(addMonths(cursor, by)));
  };
  const onKeyDown = (e: KeyboardEvent<HTMLButtonElement>, d: Date) => {
    const forward = getComputedStyle(e.currentTarget).direction === 'rtl' ? -1 : 1;
    const column = (d.getDay() - weekStartsOn + 7) % 7;
    const moves: Record<string, () => Date> = {
      ArrowLeft: () => addDays(d, -forward),
      ArrowRight: () => addDays(d, forward),
      ArrowUp: () => addDays(d, -7),
      ArrowDown: () => addDays(d, 7),
      Home: () => addDays(d, -column),
      End: () => addDays(d, 6 - column),
      PageUp: () => addMonths(d, e.shiftKey ? -12 : -1),
      PageDown: () => addMonths(d, e.shiftKey ? 12 : 1),
    };
    const to = moves[e.key]?.();
    if (!to) return;
    e.preventDefault();
    const next = clamp(to);
    focusCursor.current = true;
    setCursor(next);
    setView(Math.min(monthOf(next), Math.max(view, monthOf(next) - months + 1)));
  };

  const calendar = (month: number, i: number) => {
    const start = new Date(Math.floor(month / 12), month % 12, 1);
    const blanks = (start.getDay() - weekStartsOn + 7) % 7;
    const titleId = `${uid}-month-${i}`;
    return (
      <div key={i} className="umbra-calendar">
        <div className="umbra-calendar__header">
          {i === 0 ? (
            <IconButton size="sm" aria-label={previousLabel} disabled={first && month <= monthOf(first)} onClick={() => turn(-1)}>
              <ChevronLeftIcon />
            </IconButton>
          ) : null}
          <div id={titleId} className="umbra-calendar__title" aria-live="polite">
            {fmt.month.format(start)}
          </div>
          {i === months - 1 ? (
            <IconButton size="sm" aria-label={nextLabel} disabled={last && month >= monthOf(last)} onClick={() => turn(1)}>
              <ChevronRightIcon />
            </IconButton>
          ) : null}
        </div>
        <table key={month} role="grid" aria-labelledby={titleId} className="umbra-calendar__grid">
          <thead>
            <tr>
              {Array.from({ length: 7 }, (_, c) => {
                const d = new Date(2023, 0, 1 + weekStartsOn + c); // 1 January 2023 was a Sunday
                return (
                  <th key={c} scope="col" abbr={fmt.long.format(d)}>
                    {fmt.short.format(d)}
                  </th>
                );
              })}
            </tr>
          </thead>
          <tbody>
            {/* Always six weeks, so the panel does not change height between months. */}
            {Array.from({ length: 6 }, (_, w) => (
              <tr key={w}>
                {Array.from({ length: 7 }, (_, c) => {
                  const d = addDays(start, w * 7 + c - blanks);
                  if (monthOf(d) !== month) return <td key={c} />;
                  const inside = shown !== null && d >= shown.from && d <= shown.to;
                  return (
                    <td
                      key={c}
                      role="gridcell"
                      aria-selected={inside}
                      data-in-range={inside || undefined}
                      data-from={(inside && +d === +shown.from) || undefined}
                      data-to={(inside && +d === +shown.to) || undefined}
                    >
                      <button
                        type="button"
                        className="umbra-calendar__day"
                        aria-label={fmt.day.format(d)}
                        aria-current={+d === +today ? 'date' : undefined}
                        tabIndex={+d === +cursor ? 0 : -1}
                        disabled={!allowed(d)}
                        onClick={() => pick(d)}
                        onPointerEnter={() => anchor && setCursor(d)}
                        onKeyDown={(e) => onKeyDown(e, d)}
                      >
                        {d.getDate()}
                      </button>
                    </td>
                  );
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    );
  };

  return (
    <P.Root open={open} onOpenChange={change}>
      <P.Trigger
        ref={ref}
        className={cx('umbra-select umbra-date-range', className)}
        data-size={size}
        data-placeholder={value ? undefined : ''}
        {...rest}
        {...field}
        id={id}
        // Name plus current value: a label alone would hide the dates from screen readers.
        aria-labelledby={rest['aria-labelledby'] ?? [rest['aria-label'] ? id : labelId, `${uid}-value`].filter(Boolean).join(' ')}
      >
        {/* Node and browsers can space formatted ranges differently, which React would report as a hydration mismatch. */}
        <span id={`${uid}-value`} className="umbra-select__value" suppressHydrationWarning>
          {value ? fmt.range.formatRange(value.from, value.to) : placeholder}
        </span>
        <CalendarIcon className="umbra-select__icon" />
      </P.Trigger>
      {name ? <input type="hidden" name={name} value={value ? `${iso(value.from)}/${iso(value.to)}` : ''} disabled={field.disabled} /> : null}
      <P.Portal>
        <P.Content
          className="umbra-popover umbra-date-range__panel"
          aria-label={panelLabel}
          align="start"
          sideOffset={4}
          collisionPadding={8}
          onOpenAutoFocus={(e) => {
            e.preventDefault();
            grids.current?.querySelector<HTMLElement>('[tabindex="0"]')?.focus();
          }}
        >
          {presets?.length ? (
            <div className="umbra-date-range__presets">
              {presets.map((p) => {
                const range = p.range(today);
                const current = value !== null && +dayOf(range.from) === +value.from && +dayOf(range.to) === +value.to;
                return (
                  <Button key={p.label} size="sm" variant="ghost" tone="neutral" aria-pressed={current} onClick={() => commit({ from: clamp(dayOf(range.from)), to: clamp(dayOf(range.to)) })}>
                    {p.label}
                  </Button>
                );
              })}
            </div>
          ) : null}
          <div ref={grids} className="umbra-date-range__months" data-picking={anchor ? '' : undefined}>
            {Array.from({ length: months }, (_, i) => calendar(view + i, i))}
          </div>
        </P.Content>
      </P.Portal>
    </P.Root>
  );
});
