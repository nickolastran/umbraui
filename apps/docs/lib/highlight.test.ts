import { readFileSync, readdirSync } from 'node:fs';
import { describe, expect, it } from 'vitest';
import { highlight, type Lang } from './highlight';

const kinds = (code: string, lang?: Lang) => highlight(code, lang).flatMap((t) => (t.kind ? [`${t.kind}:${t.text}`] : []));

describe('highlight', () => {
  it('colours an import and a JSX element', () => {
    expect(kinds(`import { Button } from 'umbra-ui'; // once`)).toEqual(['keyword:import', 'keyword:from', "string:'umbra-ui'", 'comment:// once']);
    expect(kinds('<Button size="sm" step={2} loading>Save</Button>')).toEqual(['tag:Button', 'attr:size', 'string:"sm"', 'attr:step', 'number:2', 'tag:Button']);
  });
  it('leaves words and apostrophes in JSX text alone', () => {
    expect(kinds("<p>Don't pay for 2 of them, it's free</p>")).toEqual(['tag:p', 'tag:p']);
    expect(kinds("const f = (a) => a ? 'x' : 'y';")).toEqual(['keyword:const', "string:'x'", "string:'y'"]);
  });
  it('colours shell and CSS', () => {
    expect(kinds('npm install motion   # peer', 'bash')).toEqual(['function:npm', 'keyword:install', 'string:motion', 'comment:# peer']);
    expect(kinds(':root {\n  --umbra-radius-md: 8px;\n}', 'css')).toEqual(['tag::root', 'attr:--umbra-radius-md', 'number:8px']);
  });
  it('never loses or repeats a character in any demo', () => {
    const dir = new URL('../demos/', import.meta.url);
    for (const f of readdirSync(dir)) {
      const code = readFileSync(new URL(f, dir), 'utf8');
      expect(highlight(code).map((t) => t.text).join('')).toBe(code);
    }
  });
});
