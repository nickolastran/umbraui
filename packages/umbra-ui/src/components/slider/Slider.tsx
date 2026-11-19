import { forwardRef } from 'react';
import type { ComponentPropsWithoutRef } from 'react';
import { Slider as S } from 'radix-ui';
import { cx } from '../../utils/cx';
import { useFieldControl, useFieldLabelId } from '../form-field/FormField';

/** Props for {@link Slider}. */
export interface SliderProps extends Omit<ComponentPropsWithoutRef<typeof S.Root>, 'asChild' | 'children'> {
  /** Track size. @default "md" */
  size?: 'sm' | 'md';
  /** Accessible name for each thumb, in order. Needed for ranges; a single thumb inside a FormField is named by its label. */
  thumbLabels?: string[];
}

/** Picks a number, or a range with two values, by dragging or with arrow keys. */
export const Slider = forwardRef<HTMLSpanElement, SliderProps>(function Slider(
  {
    size = 'md',
    thumbLabels,
    className,
    defaultValue = [0],
    value,
    'aria-label': ariaLabel,
    'aria-labelledby': labelledBy,
    'aria-describedby': describedBy,
    'aria-invalid': invalid,
    ...rest
  },
  ref,
) {
  // Field wiring goes on the thumbs: they are the focusable role="slider" elements.
  const field = useFieldControl({ id: rest.id, disabled: rest.disabled, 'aria-describedby': describedBy, 'aria-invalid': invalid });
  const fieldLabel = useFieldLabelId();
  const count = (value ?? defaultValue).length;
  return (
    <S.Root
      ref={ref}
      className={cx('umbra-slider', className)}
      data-size={size}
      defaultValue={defaultValue}
      value={value}
      {...rest}
      id={field.id}
      disabled={field.disabled}
    >
      <S.Track className="umbra-slider__track">
        <S.Range className="umbra-slider__range" />
      </S.Track>
      {Array.from({ length: count }, (_, i) => {
        const label = thumbLabels?.[i] ?? ariaLabel;
        return (
          <S.Thumb
            key={i}
            className="umbra-slider__thumb"
            aria-label={label}
            aria-labelledby={label ? undefined : (labelledBy ?? fieldLabel)}
            aria-describedby={field['aria-describedby']}
            aria-invalid={field['aria-invalid']}
          />
        );
      })}
    </S.Root>
  );
});
