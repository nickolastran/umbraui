import { forwardRef } from 'react';
import type { HTMLAttributes, ReactNode } from 'react';
import { cx } from '../../utils/cx';

/** Props for {@link EmptyState}. */
export interface EmptyStateProps extends Omit<HTMLAttributes<HTMLDivElement>, 'title'> {
  /** Says what is missing. */
  title: ReactNode;
  /** Element used for the title, so it fits the page's heading order. @default "h3" */
  titleAs?: 'h2' | 'h3' | 'h4' | 'p';
  /** Says why it is empty or what to do next. */
  description?: ReactNode;
  /** Decorative icon above the title. */
  icon?: ReactNode;
  /** Overall spacing. @default "md" */
  size?: 'sm' | 'md';
  /** Actions, usually one or two buttons. */
  children?: ReactNode;
}

/** Fills the place of a list or page that has nothing in it yet, and points to the next step. */
export const EmptyState = forwardRef<HTMLDivElement, EmptyStateProps>(function EmptyState(
  { title, titleAs: Title = 'h3', description, icon, size = 'md', className, children, ...rest },
  ref,
) {
  return (
    <div ref={ref} className={cx('umbra-empty', className)} data-size={size} {...rest}>
      {icon ? (
        <span className="umbra-empty__icon" aria-hidden="true">
          {icon}
        </span>
      ) : null}
      <Title className="umbra-empty__title">{title}</Title>
      {description ? <p className="umbra-empty__description">{description}</p> : null}
      {children ? <div className="umbra-empty__actions">{children}</div> : null}
    </div>
  );
});
