import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { expectNoA11yViolations } from '../../test/axe';
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from './Accordion';

const faq = (props: Partial<React.ComponentProps<typeof Accordion>> = {}) => (
  <Accordion type="single" collapsible {...(props as object)}>
    <AccordionItem value="a">
      <AccordionTrigger>Is it free?</AccordionTrigger>
      <AccordionContent>Yes, MIT licensed.</AccordionContent>
    </AccordionItem>
    <AccordionItem value="b">
      <AccordionTrigger>Does it support SSR?</AccordionTrigger>
      <AccordionContent>Yes.</AccordionContent>
    </AccordionItem>
  </Accordion>
);

describe('Accordion', () => {
  it('opens one item at a time and toggles aria-expanded', async () => {
    render(faq());
    const [a, b] = screen.getAllByRole('button');
    expect(a).toHaveAttribute('aria-expanded', 'false');
    await userEvent.click(a!);
    expect(a).toHaveAttribute('aria-expanded', 'true');
    expect(screen.getByText('Yes, MIT licensed.')).toBeVisible();
    await userEvent.click(b!);
    expect(a).toHaveAttribute('aria-expanded', 'false');
    expect(b).toHaveAttribute('aria-expanded', 'true');
  });

  it('wraps triggers in headings and has no a11y violations', async () => {
    const { container } = render(faq({ defaultValue: 'a' } as never));
    expect(screen.getAllByRole('heading')).toHaveLength(2);
    await expectNoA11yViolations(container);
  });
});
