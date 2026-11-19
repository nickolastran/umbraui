import { forwardRef } from 'react';
import type { ComponentPropsWithoutRef } from 'react';
import { Progress as P } from 'radix-ui';
import { cx } from '../../utils/cx';

/** Props for {@link Progress}. */
export interface ProgressProps extends Omit<ComponentPropsWithoutRef<typeof P.Root>, 'asChild' | 'children'> {
  /** Current value from 0 to `max`. `null` shows an indeterminate bar. */
  value?: number | null;
  /** Value that counts as complete. @default 100 */
  max?: number;
  /** Bar thickness. @default "md" */
  size?: 'sm' | 'md';
}

/** A bar showing how far a task has got. Give it an `aria-label` or `aria-labelledby`. */
export const Progress = forwardRef<HTMLDivElement, ProgressProps>(function Progress({ value = null, max = 100, size = 'md', className, ...rest }, ref) {
  const pct = value == null ? null : Math.min(100, Math.max(0, (value / max) * 100));
  return (
    <P.Root ref={ref} className={cx('umbra-progress', className)} data-size={size} value={value} max={max} {...rest}>
      <P.Indicator className="umbra-progress__indicator" style={pct == null ? undefined : { translate: `${pct - 100}% 0` }} />
    </P.Root>
  );
});
