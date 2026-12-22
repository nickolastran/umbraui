import { forwardRef } from 'react';
import type { HTMLAttributes, ReactNode } from 'react';
import { cx } from '../../utils/cx';
import { CheckIcon } from '../internal/icons';

/** One step in a {@link Stepper}. */
export interface StepperStep {
  /** Step name. */
  label: ReactNode;
  /** Short explanation under the name. */
  description?: ReactNode;
}

/** Props for {@link Stepper}. */
export interface StepperProps extends Omit<HTMLAttributes<HTMLOListElement>, 'children'> {
  /** Steps in order. */
  steps: StepperStep[];
  /** Current step (1-based). Earlier steps show as completed; one past the last completes them all. @default 1 */
  current?: number;
  /** Layout direction. @default "horizontal" */
  orientation?: 'horizontal' | 'vertical';
  /** Marker size. @default "md" */
  size?: 'sm' | 'md';
}

/** Shows progress through a fixed sequence, such as a setup flow. The current step is marked with `aria-current="step"`. */
export const Stepper = forwardRef<HTMLOListElement, StepperProps>(function Stepper(
  { steps, current = 1, orientation = 'horizontal', size = 'md', className, ...rest },
  ref,
) {
  return (
    <ol ref={ref} className={cx('umbra-stepper', className)} data-orientation={orientation} data-size={size} {...rest}>
      {steps.map((step, i) => {
        const n = i + 1;
        const state = n < current ? 'complete' : n === current ? 'current' : 'upcoming';
        return (
          <li key={i} className="umbra-stepper__step" data-state={state} aria-current={state === 'current' ? 'step' : undefined}>
            <span className="umbra-stepper__marker" aria-hidden="true">
              {state === 'complete' ? <CheckIcon /> : n}
            </span>
            <span className="umbra-stepper__text">
              <span className="umbra-stepper__label">
                {step.label}
                {state === 'complete' ? <span className="umbra-sr-only"> (completed)</span> : null}
              </span>
              {step.description ? <span className="umbra-stepper__description">{step.description}</span> : null}
            </span>
          </li>
        );
      })}
    </ol>
  );
});
