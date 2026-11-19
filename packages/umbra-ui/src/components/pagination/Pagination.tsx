import { forwardRef, useState } from 'react';
import type { HTMLAttributes } from 'react';
import { cx } from '../../utils/cx';
import { Button, IconButton } from '../button/Button';
import { ChevronLeftIcon, ChevronRightIcon } from '../internal/icons';
import type { Size } from '../internal/types';

/**
 * Pages to show: the first, the last, and `siblings` either side of `page`, with `'…'` for gaps.
 * A gap of exactly one page shows that page instead, since an ellipsis would take the same space.
 * Short lists that would fit in the widest truncated layout show every page.
 */
export function pageRange(page: number, count: number, siblings = 1): (number | '…')[] {
  if (count <= 2 * siblings + 5) return Array.from({ length: Math.max(0, count) }, (_, i) => i + 1);
  const keep = new Set([1, count]);
  for (let p = page - siblings; p <= page + siblings; p++) if (p >= 1 && p <= count) keep.add(p);
  const out: (number | '…')[] = [];
  let prev = 0;
  for (const p of [...keep].sort((a, b) => a - b)) {
    if (p - prev === 2) out.push(prev + 1);
    else if (p - prev > 2) out.push('…');
    out.push(p);
    prev = p;
  }
  return out;
}

/** Props for {@link Pagination}. */
export interface PaginationProps extends Omit<HTMLAttributes<HTMLElement>, 'onChange'> {
  /** Total number of pages. */
  count: number;
  /** Current page (1-based), when controlled. */
  page?: number;
  /** Starting page when uncontrolled. @default 1 */
  defaultPage?: number;
  /** Called with the new page. */
  onPageChange?: (page: number) => void;
  /** Pages shown either side of the current one. @default 1 */
  siblings?: number;
  /** Button size. @default "md" */
  size?: Size;
  /** Accessible name of the navigation landmark. @default "Pagination" */
  'aria-label'?: string;
}

/** Moves between pages of results. The current page is marked with `aria-current="page"`. */
export const Pagination = forwardRef<HTMLElement, PaginationProps>(function Pagination(
  { count, page: controlled, defaultPage = 1, onPageChange, siblings = 1, size = 'md', className, 'aria-label': label = 'Pagination', ...rest },
  ref,
) {
  const [uncontrolled, setUncontrolled] = useState(defaultPage);
  const page = controlled ?? uncontrolled;
  const go = (p: number) => {
    if (controlled === undefined) setUncontrolled(p);
    onPageChange?.(p);
  };
  return (
    <nav ref={ref} aria-label={label} className={cx('umbra-pagination', className)} {...rest}>
      <IconButton size={size} aria-label="Previous page" disabled={page <= 1} onClick={() => go(page - 1)}>
        <ChevronLeftIcon />
      </IconButton>
      {pageRange(page, count, siblings).map((p, i) =>
        p === '…' ? (
          <span key={`gap-${i}`} className="umbra-pagination__gap" aria-hidden="true">
            …
          </span>
        ) : (
          <Button
            key={p}
            size={size}
            variant={p === page ? 'soft' : 'ghost'}
            tone={p === page ? 'accent' : 'neutral'}
            aria-current={p === page ? 'page' : undefined}
            aria-label={`Page ${p}`}
            onClick={() => p !== page && go(p)}
          >
            {p}
          </Button>
        ),
      )}
      <IconButton size={size} aria-label="Next page" disabled={page >= count} onClick={() => go(page + 1)}>
        <ChevronRightIcon />
      </IconButton>
    </nav>
  );
});
