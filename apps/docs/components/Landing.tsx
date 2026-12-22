'use client';

import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { useState } from 'react';
import { Button, Combobox, DateRangePicker, FormField, Inline, ToggleGroup, ToggleGroupItem, tokens } from 'umbra-ui';
import { HeroScene, Logo3D, Orb } from 'umbra-ui/3d';
import { ShimmerButton, TextReveal } from 'umbra-ui/motion';
import NotificationDemo from '@/demos/notification-stack';
import OTPDemo from '@/demos/otp-input';
import { bySlug, families, registry, type Family as FamilyName } from '@/lib/registry';
import { CodeBlock } from './CodeBlock';
import { Phase } from './FamilyTag';
import { ShadowStage } from './ShadowStage';
import { useAccent } from './TokenEditor';

const ACCENTS = [
  ['Indigo', tokens.dark['color-accent']],
  ['Teal', '#0e7490'],
  ['Green', '#15803d'],
  ['Amber', '#b45309'],
  ['Rose', '#be185d'],
] as const;
const AIRPORTS = [
  { value: 'sfo', label: 'San Francisco', keywords: ['bay area'] },
  { value: 'oak', label: 'Oakland', keywords: ['bay area'] },
  { value: 'sjc', label: 'San Jose', keywords: ['bay area'] },
  { value: 'lax', label: 'Los Angeles' },
  { value: 'jfk', label: 'New York' },
  { value: 'mia', label: 'Miami' },
];

/** One of the three imports: what it is and what it needs on the left, working pieces on the right. */
function Family({ family, lead, needs, code, children }: { family: FamilyName; lead: string; needs: string; code: string; children: React.ReactNode }) {
  return (
    <article className="family" data-family={family}>
      <div className="family__text">
        <h3>
          <Phase family={family} />
          {families[family].title}
        </h3>
        <p>{lead}</p>
        <p className="family__needs">{needs}</p>
        <CodeBlock code={code} label={`Import for ${families[family].title}`} />
      </div>
      <div className="family__pieces">{children}</div>
    </article>
  );
}

function Piece({ slug, wide, children }: { slug: string; wide?: boolean; children: React.ReactNode }) {
  return (
    <div className="piece" data-wide={wide || undefined}>
      <div className="piece__stage">{children}</div>
      <Link className="land__link" href={`/docs/${slug}`}>
        {bySlug(slug)!.name}
      </Link>
    </div>
  );
}

const CopyIcon = () => (
  <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.5" aria-hidden="true">
    <rect x="5" y="5" width="9" height="9" rx="2" />
    <path d="M11 5V3.5A1.5 1.5 0 0 0 9.5 2h-6A1.5 1.5 0 0 0 2 3.5v6A1.5 1.5 0 0 0 3.5 11H5" />
  </svg>
);
const CheckIcon = () => (
  <svg width="14" height="14" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="m3 8.5 3 3 7-7" />
  </svg>
);

export function Landing() {
  const router = useRouter();
  const [seat, setSeat] = useState('window');
  const { accent, setAccent, style } = useAccent();
  const hover = (style('dark') as Record<string, string>)['--umbra-color-accent-hover'] ?? tokens.dark['color-accent-hover'];
  const [copied, setCopied] = useState(false);
  const copyInstall = async () => {
    await navigator.clipboard.writeText('npm install umbra-ui');
    setCopied(true);
    setTimeout(() => setCopied(false), 1600);
  };
  return (
    <main>
      <HeroScene className="hero" quality="medium">
        <div className="hero__inner">
          <h1 className="hero__title">
            <TextReveal as="span">Interfaces that come</TextReveal> <span className="hero__dark">out of the dark</span>
          </h1>
          <p className="hero__lead">
            Umbra UI is a dark-first React component library. Forms, overlays, motion and WebGL scenes share one token system, so everything you ship looks
            like one product.
          </p>
          <Inline gap="3" justify="center">
            <ShimmerButton size="lg" onClick={() => router.push('/docs/getting-started')}>
              Get started
            </ShimmerButton>
            <Button asChild size="lg" variant="outline" tone="neutral">
              <Link href="/docs/button">Browse components</Link>
            </Button>
          </Inline>
          <div className="install">
            <button type="button" className="install__copy" onClick={copyInstall}>
              <code>npm install umbra-ui</code>
              <span className="install__status" aria-live="polite">
                {copied ? <CheckIcon /> : <CopyIcon />}
                <span className="install__label">{copied ? 'Copied' : 'Copy'}</span>
              </span>
            </button>
          </div>
        </div>
      </HeroScene>

      <section className="land" aria-labelledby="shadow">
        <div className="land__head">
          <h2 id="shadow">Dark where the shadow falls</h2>
          <p>
            This trip planner is one interface in two themes, and every control works. Dark is where each component is designed first, and light uses the same
            tokens with different values.
          </p>
        </div>
        <ShadowStage />
      </section>

      <section className="land" aria-labelledby="families">
        <div className="land__head">
          <h2 id="families">Take only what you need</h2>
          <p>Umbra ships as three imports. What you never import is never bundled, and its peer packages never need installing.</p>
        </div>
        <Family family="static" lead="Forms, overlays, layout and feedback, in plain CSS. They work in any React app and with server rendering." needs="Needs nothing else." code="import { DateRangePicker } from 'umbra-ui';">
          <Piece slug="date-range-picker" wide>
            <FormField label="Trip dates">
              <DateRangePicker locale="en-US" defaultValue={{ from: new Date(2045, 7, 10), to: new Date(2045, 7, 14) }} />
            </FormField>
          </Piece>
          <Piece slug="combobox">
            <FormField label="Fly from">
              <Combobox options={AIRPORTS} defaultValue="sfo" />
            </FormField>
          </Piece>
          <Piece slug="toggle-group">
            <FormField label="Seat">
              <ToggleGroup type="single" style={{ justifySelf: 'start', width: 'fit-content' }} value={seat} onValueChange={(v) => v && setSeat(v)}>
                <ToggleGroupItem value="window">Window</ToggleGroupItem>
                <ToggleGroupItem value="middle">Middle</ToggleGroupItem>
                <ToggleGroupItem value="aisle">Aisle</ToggleGroupItem>
              </ToggleGroup>
            </FormField>
          </Piece>
        </Family>
        <Family family="motion" lead="Movement that shows what just changed. Every one of them has a still version for people who prefer reduced motion." needs="Needs the motion package." code="import { OTPInput } from 'umbra-ui/motion';">
          <Piece slug="notification-stack">
            <NotificationDemo />
          </Piece>
          <Piece slug="otp-input">
            <OTPDemo />
          </Piece>
        </Family>
        <Family family="3d" lead="WebGL scenes that read their colours from your tokens, pause off screen and fall back to a still image without WebGL." needs="Needs three, @react-three/fiber and @react-three/drei." code="import { Logo3D } from 'umbra-ui/3d';">
          <Piece slug="logo-3d">
            <Logo3D aria-label="Umbra mark" style={{ width: 'min(100%, 260px)' }} />
          </Piece>
          <Piece slug="orb">
            <Orb aria-label="Orb" size="lg" />
          </Piece>
        </Family>
      </section>

      <section className="land land--split" aria-labelledby="token">
        <div className="land__head">
          <h2 id="token">Change the light</h2>
          <p>Pick an accent and this whole page follows, from the buttons to the eclipse at the top. Your app works the same way: it is all CSS variables.</p>
          <ToggleGroup className="lights" type="single" aria-label="Accent colour" value={accent} onValueChange={(v) => v && setAccent(v)}>
            {ACCENTS.map(([name, value]) => (
              <ToggleGroupItem key={value} value={value}>
                <span className="lights__dot" style={{ background: value }} />
                {name}
              </ToggleGroupItem>
            ))}
          </ToggleGroup>
          <Link className="land__link" href="/docs/theming">Change radius and font too</Link>
        </div>
        <CodeBlock lang="css" label="Accent override" code={`:root {\n  --umbra-color-accent: ${accent};\n  --umbra-color-accent-hover: ${hover};\n}`} />
      </section>

      <section className="land" aria-labelledby="index">
        <div className="land__head">
          <h2 id="index">Every component</h2>
          <p>Each has its own page with a playground, code to copy, a props table and accessibility notes.</p>
        </div>
        {(Object.keys(families) as FamilyName[]).map((f) => (
          <div className="index" key={f}>
            <h3>
              <Phase family={f} />
              {families[f].title}
            </h3>
            <ul>
              {registry
                .filter((r) => r.family === f)
                .map((r) => (
                  <li key={r.slug}>
                    <Link href={`/docs/${r.slug}`}>{r.name}</Link>
                  </li>
                ))}
            </ul>
          </div>
        ))}
      </section>
    </main>
  );
}
