'use client';

import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from 'umbra-ui';

export default function Demo() {
  return (
    <Accordion type="single" collapsible defaultValue="install" style={{ width: '100%', maxWidth: 480 }}>
      <AccordionItem value="install">
        <AccordionTrigger>How do I install it?</AccordionTrigger>
        <AccordionContent>Run npm install umbra-ui and import umbra-ui/styles.css once.</AccordionContent>
      </AccordionItem>
      <AccordionItem value="ssr">
        <AccordionTrigger>Does it work with server rendering?</AccordionTrigger>
        <AccordionContent>Yes. Add ThemeScript to the head to avoid a flash of the wrong theme.</AccordionContent>
      </AccordionItem>
      <AccordionItem value="license">
        <AccordionTrigger>What is the licence?</AccordionTrigger>
        <AccordionContent>MIT.</AccordionContent>
      </AccordionItem>
    </Accordion>
  );
}
// ---
import type { Playground } from '@/lib/demo';

export const playground: Playground = {
  controls: { type: ['single', 'multiple'] },
  render: (p) => (
    <Accordion key={p.type} {...p} {...(p.type === 'single' ? { collapsible: true } : {})} style={{ width: '100%', maxWidth: 480 }}>
      {['Shipping', 'Returns', 'Warranty'].map((t) => (
        <AccordionItem key={t} value={t}>
          <AccordionTrigger>{t}</AccordionTrigger>
          <AccordionContent>Details about {t.toLowerCase()}.</AccordionContent>
        </AccordionItem>
      ))}
    </Accordion>
  ),
  code: ({ type }) =>
    `<Accordion type="${type}"${type === 'single' ? ' collapsible' : ''}>\n  <AccordionItem value="shipping">\n    <AccordionTrigger>Shipping</AccordionTrigger>\n    <AccordionContent>Details about shipping.</AccordionContent>\n  </AccordionItem>\n</Accordion>`,
};
