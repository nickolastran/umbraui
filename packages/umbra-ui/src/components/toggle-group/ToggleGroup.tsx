import { forwardRef } from 'react';
import type { ComponentPropsWithoutRef } from 'react';
import { ToggleGroup as T } from 'radix-ui';
import { cx } from '../../utils/cx';
import { useFieldControl, useFieldLabelId } from '../form-field/FormField';
import type { Size } from '../internal/types';

/** Props for {@link ToggleGroup}. `type="single"` keeps at most one item pressed, `type="multiple"` any number. */
export type ToggleGroupProps = ComponentPropsWithoutRef<typeof T.Root> & {
  /** Item height. @default "md" */
  size?: Size;
};

/** A row of buttons that stay pressed, for view switchers and formatting options. Arrow keys move between items. */
export const ToggleGroup = forwardRef<HTMLDivElement, ToggleGroupProps>(function ToggleGroup({ size = 'md', className, ...rest }, ref) {
  const labelId = useFieldLabelId();
  const { id, disabled, 'aria-describedby': describedBy } = useFieldControl({ id: rest.id, disabled: rest.disabled, 'aria-describedby': rest['aria-describedby'] });
  return (
    <T.Root
      ref={ref}
      className={cx('umbra-toggle-group', className)}
      data-size={size}
      aria-labelledby={rest['aria-label'] ? undefined : labelId}
      {...rest}
      id={id}
      disabled={disabled}
      aria-describedby={describedBy}
    />
  );
});

/** Props for {@link ToggleGroupItem}. */
export interface ToggleGroupItemProps extends Omit<ComponentPropsWithoutRef<typeof T.Item>, 'asChild'> {
  /** Value reported while this item is pressed. */
  value: string;
}

/** One button inside a {@link ToggleGroup}. Give icon-only items an `aria-label`. */
export const ToggleGroupItem = forwardRef<HTMLButtonElement, ToggleGroupItemProps>(function ToggleGroupItem({ className, ...rest }, ref) {
  return <T.Item ref={ref} className={cx('umbra-toggle-group__item', className)} {...rest} />;
});
