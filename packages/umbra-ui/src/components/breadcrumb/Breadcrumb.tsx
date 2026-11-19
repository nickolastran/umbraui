import { forwardRef } from 'react';
import type { AnchorHTMLAttributes, HTMLAttributes } from 'react';
import { Slot } from 'radix-ui';
import { cx } from '../../utils/cx';

/** Props for {@link Breadcrumb}. */
export interface BreadcrumbProps extends HTMLAttributes<HTMLElement> {
  /** Accessible name of the navigation landmark. @default "Breadcrumb" */
  'aria-label'?: string;
}

/** Shows where the current page sits in the site. Holds `BreadcrumbItem`s; separators are drawn for you. */
export const Breadcrumb = forwardRef<HTMLElement, BreadcrumbProps>(function Breadcrumb({ className, children, 'aria-label': label = 'Breadcrumb', ...rest }, ref) {
  return (
    <nav ref={ref} aria-label={label} className={cx('umbra-breadcrumb', className)} {...rest}>
      <ol className="umbra-breadcrumb__list">{children}</ol>
    </nav>
  );
});

/** Props for {@link BreadcrumbItem}. */
export interface BreadcrumbItemProps extends AnchorHTMLAttributes<HTMLAnchorElement> {
  /** Marks the current page: rendered as text with `aria-current="page"` instead of a link. @default false */
  current?: boolean;
  /** Renders your own link component (e.g. Next.js `Link`) as the child. @default false */
  asChild?: boolean;
}

/** One step in the trail. A link by default; the last item is usually `current`. */
export const BreadcrumbItem = forwardRef<HTMLAnchorElement, BreadcrumbItemProps>(function BreadcrumbItem({ current = false, asChild = false, className, ...rest }, ref) {
  const Comp = current ? 'span' : asChild ? Slot.Root : 'a';
  return (
    <li className="umbra-breadcrumb__item">
      <Comp ref={ref} className={cx('umbra-breadcrumb__link', className)} aria-current={current ? 'page' : undefined} {...rest} />
    </li>
  );
});
