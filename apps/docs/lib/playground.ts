import type { Controls, Playground, Range, Values } from './demo';

/** Size names read as words everywhere in the docs. */
export const SIZES: Record<string, string> = { xs: 'Extra small', sm: 'Small', md: 'Medium', lg: 'Large', xl: 'Extra large' };
const sizeOrder = Object.keys(SIZES);
/** Lists sizes smallest → largest; the default is still the control's first entry. */
export const ordered = (options: readonly string[]) =>
  options.every((o) => o in SIZES) ? [...options].sort((a, b) => sizeOrder.indexOf(a) - sizeOrder.indexOf(b)) : options;

export const isRange = (c: Controls[string]): c is Range => typeof c === 'object' && !Array.isArray(c);

export const initial = (controls: Controls): Values =>
  Object.fromEntries(Object.entries(controls).map(([k, c]) => [k, Array.isArray(c) ? c[0] : isRange(c) ? c.value : c])) as Values;

/** Control values from the query string, e.g. `?size=lg&disabled=true`. Unknown keys and invalid options are ignored. */
export const fromQuery = (controls: Controls, search: string) => {
  const q = new URLSearchParams(search);
  const out: Values = {};
  for (const [k, c] of Object.entries(controls)) {
    const v = q.get(k);
    if (v === null) continue;
    if (Array.isArray(c)) {
      if (c.includes(v)) out[k] = v;
    } else if (typeof c === 'boolean') {
      if (v === 'true' || v === 'false') out[k] = v === 'true';
    } else if (isRange(c)) {
      const n = Number(v);
      if (v.trim() && n >= c.min && n <= c.max) out[k] = n;
    } else out[k] = v;
  }
  return out;
};

/** The query string for `values`, keeping unrelated params and dropping controls left at their default. */
export const toQuery = (controls: Controls, values: Values, search: string) => {
  const q = new URLSearchParams(search);
  const defaults = initial(controls);
  for (const k of Object.keys(controls)) {
    if (values[k] === defaults[k]) q.delete(k);
    else q.set(k, String(values[k]));
  }
  const s = q.toString();
  return s ? `?${s}` : '';
};

/** `motion` is a docs-level control: it maps onto every animated component's `reducedMotion` prop. */
export const toProps = ({ motion, ...rest }: Values): Values => (motion === undefined ? rest : { ...rest, reducedMotion: motion ? 'never' : 'always' });

export const indent = (s: string) => s.replace(/^(?=.)/gm, '  ');

/** The code for the current settings. Props equal to the library default are left out, so it stays as short as you would write it. */
export const toCode = (name: string, { code, controls }: Playground, values: Values, documented: Record<string, string>) => {
  if (typeof code === 'function') return code(values);
  const defaults = { ...documented, ...code?.defaults };
  const { motion, children: text, ...props } = values;
  if (motion === false) props.reducedMotion = 'always';
  const attrs = code?.attrs?.split('\n') ?? [];
  for (const [k, v] of Object.entries(props)) {
    if (String(v) === (defaults[k] ?? (typeof controls[k] === 'boolean' ? 'false' : undefined)) || v === '') continue;
    if (v === true) attrs.push(k);
    else if (typeof v === 'string') attrs.push(/["\\{}\n]/.test(v) ? `${k}={${JSON.stringify(v)}}` : `${k}="${v}"`);
    else attrs.push(`${k}={${v}}`);
  }
  const children = code?.children ?? (text === undefined ? '' : /[{}<>]/.test(String(text)) ? `{${JSON.stringify(text)}}` : String(text));
  const tag = code?.name ?? name;
  const line = [`<${tag}`, ...attrs].join(' ');
  const open = line.length > 72 && attrs.length > 1 ? `<${tag}\n${indent(attrs.join('\n'))}\n` : line;
  const broken = open !== line;
  const element = !children
    ? `${open}${broken ? '/>' : ' />'}`
    : broken || children.includes('\n') || line.length + children.length > 72
      ? `${open}>\n${indent(children)}\n</${tag}>`
      : `${open}>${children}</${tag}>`;
  return code?.wrap ? code.wrap(element) : element;
};
