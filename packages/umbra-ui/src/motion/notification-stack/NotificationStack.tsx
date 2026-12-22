import { forwardRef, useEffect, useId, useRef, useState } from 'react';
import type { CSSProperties, HTMLAttributes, ReactNode } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { CloseIcon } from '../../components/internal/icons';
import { cx } from '../../utils/cx';
import { useReducedMotion, type ReducedMotionSetting } from '../../utils/reduced-motion';
import { transitions } from '../presets';

/** One card in a {@link NotificationStack}. */
export interface NotificationItem {
  /** Unique id. */
  id: string;
  /** Heading of the card, and its accessible name. */
  title: ReactNode;
  /** Text under the title. */
  description?: ReactNode;
  /** Small label above the title, e.g. a `Badge`. */
  badge?: ReactNode;
  /** Buttons or links under the text. */
  action?: ReactNode;
}

/** Props for {@link NotificationStack}. */
export interface NotificationStackProps extends Omit<HTMLAttributes<HTMLElement>, 'children'> {
  /** Cards to show, front one first. */
  items: NotificationItem[];
  /** Called when the front card is dismissed. Remove it from `items` to reveal the next. */
  onDismiss: (item: NotificationItem) => void;
  /** Cards visible at once, counting the front one. @default 3 */
  max?: number;
  /** Accessible name of the stack. @default "Notifications" */
  label?: string;
  /** Accessible label of the dismiss button. @default "Dismiss" */
  closeLabel?: string;
  /** Reduced-motion override. Under reduced motion cards only fade, and cannot be swiped. @default "system" */
  reducedMotion?: ReducedMotionSetting;
}

/** Notices stacked behind each other. Dismiss or swipe the front one and the next springs forward. */
export const NotificationStack = forwardRef<HTMLElement, NotificationStackProps>(function NotificationStack(
  { items, onDismiss, max = 3, label = 'Notifications', closeLabel = 'Dismiss', reducedMotion, className, style, ...rest },
  ref,
) {
  const reduced = useReducedMotion(reducedMotion);
  const uid = useId();
  const list = useRef<HTMLUListElement>(null);
  const refocus = useRef(false);
  /** Side the front card leaves towards: 1 is right, -1 is left. */
  const [side, setSide] = useState(1);
  const [height, setHeight] = useState(0);
  const front = items[0]?.id;

  // The dismissed card held focus: hand it to the next one instead of dropping it to the page.
  useEffect(() => {
    // Cards on their way out are still in the DOM, before the new front one.
    const fronts = list.current?.querySelectorAll<HTMLElement>('[data-front] .umbra-notices__close');
    if (refocus.current) fronts?.[fronts.length - 1]?.focus();
    refocus.current = false;
  }, [front]);
  // ponytail: the stack keeps its tallest height until it empties, so dismissing a long card does not shift the page. Measure per width if it must also shrink on resize.
  useEffect(() => {
    setHeight((h) => (front === undefined ? 0 : Math.max(h, list.current?.offsetHeight ?? 0)));
  }, [front]);

  const dismiss = (item: NotificationItem, to: number) => {
    refocus.current = Boolean(list.current?.contains(document.activeElement));
    setSide(to);
    onDismiss(item);
  };

  return (
    <section ref={ref} aria-label={label} className={cx('umbra-notices', className)} style={{ '--_behind': max - 1, ...style } as CSSProperties} {...rest}>
      <ul ref={list} className="umbra-notices__list" style={{ minHeight: height || undefined }}>
        <AnimatePresence initial={false} custom={side}>
          {items.map((item, depth) => {
            const titleId = `${uid}-${item.id}`;
            const hidden = depth >= max;
            const at = Math.min(depth, max - 1);
            return (
              <motion.li
                key={item.id}
                className="umbra-notices__card"
                data-front={depth === 0 || undefined}
                aria-labelledby={titleId}
                aria-hidden={depth > 0 || undefined}
                // Counted from the back, so a leaving card stays above the one taking its place.
                style={{ zIndex: items.length - depth, originY: 1 }}
                custom={side}
                variants={{ leave: (to: number) => ({ opacity: 0, x: reduced ? 0 : to * 160, transition: reduced ? transitions.fast : transitions.base }) }}
                initial={{ opacity: 0, y: at * 12, scale: 1 - at * 0.05 }}
                animate={{ opacity: hidden ? 0 : 1, y: at * 12, scale: 1 - at * 0.05 }}
                exit="leave"
                transition={reduced ? transitions.instant : transitions.smooth}
                drag={depth === 0 && !reduced ? 'x' : false}
                dragSnapToOrigin
                onDragEnd={(_, { offset, velocity }) => {
                  if (Math.abs(offset.x) > 96 || Math.abs(velocity.x) > 500) dismiss(item, Math.sign(offset.x) || 1);
                }}
              >
                {/* Cards behind are out of reach until they come forward (set via ref: React 18 and 19 disagree on the prop). */}
                <div className="umbra-notices__body" ref={(el) => void el?.toggleAttribute('inert', depth > 0)}>
                  {item.badge ? <div className="umbra-notices__badge">{item.badge}</div> : null}
                  <div id={titleId} className="umbra-notices__title">
                    {item.title}
                  </div>
                  {item.description ? <div className="umbra-notices__description">{item.description}</div> : null}
                  {item.action ? <div className="umbra-notices__action">{item.action}</div> : null}
                  <button
                    type="button"
                    className="umbra-button umbra-icon-button umbra-notices__close"
                    data-variant="ghost"
                    data-tone="neutral"
                    data-size="sm"
                    aria-label={closeLabel}
                    aria-describedby={titleId}
                    onClick={() => dismiss(item, 1)}
                  >
                    <CloseIcon />
                  </button>
                </div>
              </motion.li>
            );
          })}
        </AnimatePresence>
      </ul>
    </section>
  );
});
