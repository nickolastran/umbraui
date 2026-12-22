'use client';

import { use, useEffect, useMemo, useState, Suspense } from 'react';
import { Button, FormField, Input, Select, SelectItem, Skeleton, Slider, Switch, Tabs, TabsContent, TabsList, TabsTrigger } from 'umbra-ui';
import { demos } from '@/generated/demos';
import type { DemoModule, Playground, Value } from '@/lib/demo';
import { fromQuery, initial, isRange, ordered, SIZES, toCode, toProps, toQuery } from '@/lib/playground';
import { CodeBlock } from './CodeBlock';

const cache = new Map<string, Promise<DemoModule>>();
const load = (slug: string) => {
  if (!cache.has(slug)) cache.set(slug, demos[slug]!());
  return cache.get(slug)!;
};

const label = (name: string) => name.replace(/([A-Z])/g, ' $1').replace(/^./, (c) => c.toUpperCase());

function PlaygroundView({ playground, name, defaults }: { playground: Playground; name: string; defaults: Record<string, string> }) {
  const { controls } = playground;
  const [values, setValues] = useState(() => initial(controls));
  const [loaded, setLoaded] = useState(false);
  const set = (k: string, v: Value) => setValues((s) => ({ ...s, [k]: v }));

  // Shareable state: read the URL after mount (so hydration matches), then mirror every change back into it.
  useEffect(() => {
    setValues((s) => ({ ...s, ...fromQuery(controls, location.search) }));
    setLoaded(true);
  }, [controls]);
  useEffect(() => {
    if (!loaded) return;
    const search = toQuery(controls, values, location.search);
    if (search !== location.search) history.replaceState(history.state, '', `${location.pathname}${search}${location.hash}`);
  }, [loaded, values, controls]);
  const props = useMemo(() => toProps(values), [values]);
  const changed = toQuery(controls, values, '') !== '';
  return (
    <div className="playground">
      <div className="preview">{playground.render(props)}</div>
      <form className="playground__controls" aria-label="Playground controls" onSubmit={(e) => e.preventDefault()}>
        {Object.entries(controls).map(([key, control]) =>
          Array.isArray(control) ? (
            <FormField key={key} label={label(key)}>
              <Select size="sm" value={values[key] as string} onValueChange={(v) => set(key, v)}>
                {ordered(control).map((o) => (
                  <SelectItem key={o} value={o}>
                    {SIZES[o] ?? o}
                  </SelectItem>
                ))}
              </Select>
            </FormField>
          ) : isRange(control) ? (
            <FormField
              key={key}
              label={
                <span className="playground__range">
                  {label(key)} <output>{(values[key] as number).toLocaleString('en-US')}</output>
                </span>
              }
            >
              <Slider size="sm" min={control.min} max={control.max} step={control.step ?? 1} value={[values[key] as number]} onValueChange={([v]) => set(key, v!)} />
            </FormField>
          ) : typeof control === 'boolean' ? (
            <Switch key={key} size="sm" checked={values[key] as boolean} onCheckedChange={(v) => set(key, v)}>
              {label(key)}
            </Switch>
          ) : (
            <FormField key={key} label={label(key)}>
              <Input size="sm" value={values[key] as string} onChange={(e) => set(key, e.target.value)} />
            </FormField>
          ),
        )}
        <Button className="playground__reset" size="sm" variant="outline" tone="neutral" disabled={!changed} onClick={() => setValues(initial(controls))}>
          Reset
        </Button>
      </form>
      <CodeBlock code={toCode(name, playground, values, defaults)} label="Code for these settings" />
    </div>
  );
}

interface DemoPageProps {
  slug: string;
  code: string;
  wide: boolean;
  /** The page's main component. */
  name: string;
  /** Library defaults by component, so the playground code can leave them out. */
  defaults: Record<string, Record<string, string>>;
}

function Loaded({ slug, code, wide, name, defaults }: DemoPageProps) {
  const mod = use(load(slug));
  const Demo = mod.default;
  return (
    <>
      <Tabs defaultValue="preview">
        <TabsList aria-label="Preview or code">
          <TabsTrigger value="preview">Preview</TabsTrigger>
          <TabsTrigger value="code">Code</TabsTrigger>
        </TabsList>
        <TabsContent value="preview">
          <div className={wide ? 'preview preview--wide' : 'preview'}>
            <Demo />
          </div>
        </TabsContent>
        <TabsContent value="code">
          <CodeBlock code={code} label="Demo source" />
        </TabsContent>
      </Tabs>

      {mod.playground ? (
        <section aria-labelledby="playground">
          <h2 className="section-title" id="playground">
            Playground
          </h2>
          <PlaygroundView playground={mod.playground} name={name} defaults={defaults[(typeof mod.playground.code === 'object' && mod.playground.code.name) || name] ?? {}} />
        </section>
      ) : null}

      {mod.examples?.length ? (
        <section aria-labelledby="examples">
          <h2 className="section-title" id="examples">
            Variants and states
          </h2>
          {mod.examples.map((ex) => (
            <div className="example" key={ex.title}>
              <h3>{ex.title}</h3>
              {ex.description ? <p>{ex.description}</p> : null}
              <div className={wide ? 'preview preview--wide' : 'preview'}>{ex.render()}</div>
            </div>
          ))}
        </section>
      ) : null}
    </>
  );
}

/** Live preview with a Code tab, the playground and the variant examples for one component. */
export function DemoPage(props: DemoPageProps) {
  return (
    <Suspense fallback={<Skeleton variant="rect" height="14rem" />}>
      <Loaded {...props} />
    </Suspense>
  );
}
