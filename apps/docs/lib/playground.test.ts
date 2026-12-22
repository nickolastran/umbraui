import { describe, expect, it } from 'vitest';
import type { Playground } from './demo';
import { fromQuery, toCode, toQuery } from './playground';

const play = (controls: Playground['controls'], code?: Playground['code']): Playground => ({ controls, code, render: () => null });
const controls = { size: ['md', 'sm'], loading: false, value: { min: 0, max: 100, value: 60 }, children: 'Deploy' };

describe('playground', () => {
  it('prints only props that differ from the library default', () => {
    const p = play(controls);
    expect(toCode('Button', p, { size: 'md', loading: false, value: 60, children: 'Deploy' }, { size: 'md' })).toBe('<Button value={60}>Deploy</Button>');
    expect(toCode('Button', p, { size: 'sm', loading: true, value: 5, children: '' }, { size: 'md' })).toBe('<Button size="sm" loading value={5} />');
    expect(toCode('Marquee', play({ fade: true, motion: true }), { fade: false, motion: false }, { fade: 'true' })).toBe('<Marquee fade={false} reducedMotion="always" />');
  });

  it('escapes text that JSX would misread, and applies wrappers', () => {
    expect(toCode('Kbd', play({}), { title: 'a "b"', children: '{x}' }, {})).toBe('<Kbd title={"a \\"b\\""}>{"{x}"}</Kbd>');
    expect(toCode('Dialog', play({}, { name: 'DialogContent', wrap: (e) => `<Dialog>${e}</Dialog>` }), {}, {})).toBe('<Dialog><DialogContent /></Dialog>');
  });

  it('round-trips settings through the URL and rejects bad values', () => {
    const values = { size: 'sm', loading: true, value: 5, children: 'Go' };
    expect(fromQuery(controls, toQuery(controls, values, '?ref=x'))).toEqual(values);
    expect(fromQuery(controls, '?size=huge&loading=1&value=900')).toEqual({});
    expect(fromQuery(controls, '?value=')).toEqual({});
  });
});
