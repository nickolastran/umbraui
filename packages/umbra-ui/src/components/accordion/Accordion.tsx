import { forwardRef } from 'react';
import type { ComponentPropsWithoutRef } from 'react';
import { Accordion as A } from 'radix-ui';
import { cx } from '../../utils/cx';
import { ChevronDownIcon } from '../internal/icons';

/** Props for {@link Accordion}. `type="single"` opens one item at a time, `type="multiple"` any number. */
export type AccordionProps = ComponentPropsWithoutRef<typeof A.Root>;

/** Stacked sections that expand and collapse. Arrow keys move between headers. */
export const Accordion = forwardRef<HTMLDivElement, AccordionProps>(function Accordion({ className, ...rest }, ref) {
  return <A.Root ref={ref} className={cx('umbra-accordion', className)} {...rest} />;
});

/** Props for {@link AccordionItem}. */
export type AccordionItemProps = ComponentPropsWithoutRef<typeof A.Item>;
/** One section: an `AccordionTrigger` and its `AccordionContent`. Needs a unique `value`. */
export const AccordionItem = forwardRef<HTMLDivElement, AccordionItemProps>(function AccordionItem({ className, ...rest }, ref) {
  return <A.Item ref={ref} className={cx('umbra-accordion__item', className)} {...rest} />;
});

/** Props for {@link AccordionTrigger}. */
export type AccordionTriggerProps = Omit<ComponentPropsWithoutRef<typeof A.Trigger>, 'asChild'>;
/** The section header: a button inside a heading, with a chevron that turns when open. */
export const AccordionTrigger = forwardRef<HTMLButtonElement, AccordionTriggerProps>(function AccordionTrigger({ className, children, ...rest }, ref) {
  return (
    <A.Header className="umbra-accordion__header">
      <A.Trigger ref={ref} className={cx('umbra-accordion__trigger', className)} {...rest}>
        {children}
        <ChevronDownIcon className="umbra-accordion__chevron" aria-hidden="true" />
      </A.Trigger>
    </A.Header>
  );
});

/** Props for {@link AccordionContent}. */
export type AccordionContentProps = ComponentPropsWithoutRef<typeof A.Content>;
/** The collapsible panel. */
export const AccordionContent = forwardRef<HTMLDivElement, AccordionContentProps>(function AccordionContent({ className, children, ...rest }, ref) {
  return (
    <A.Content ref={ref} className={cx('umbra-accordion__content', className)} {...rest}>
      <div className="umbra-accordion__body">{children}</div>
    </A.Content>
  );
});
