export type Lang = 'tsx' | 'css' | 'bash';
export interface Token {
  text: string;
  /** Class suffix, see `.tok-*` in globals.css. Plain text has none. */
  kind?: string;
}

// First match wins, so comments and strings come before anything they could contain.
// ponytail: regexes, not a parser. Fine for our own short samples; use Shiki if we ever show arbitrary code.
const RULES: Record<Lang, [kind: string, pattern: RegExp][]> = {
  tsx: [
    ['comment', /\/\*[\s\S]*?\*\/|(?<!:)\/\/.*/],
    ['plain', /(?<=[^=\s]>)[^<>{}=;()]+(?=[<{])/], // text between tags: `for` or an apostrophe in it means nothing
    ['string', /(?<!\w)'(?:\\.|[^'\\\n])*'|"(?:\\.|[^"\\\n])*"|`(?:\\.|[^`\\])*`/],
    ['tag', /(?<=<\/?)[A-Za-z][\w.]*/],
    ['keyword', /(?<![.\w-])(?:import|export|from|default|function|return|const|let|if|else|async|await|new|type|interface|extends|as|for|of|in|typeof)(?![\w-]|\??:)/],
    ['number', /(?<![\w-])(?:\d[\d_]*(?:\.\d+)?|true|false|null|undefined|Infinity)(?![\w-])/],
    ['attr', /(?<=\s)[\w-]+(?==["{])|(?<![\w?.])[\w-]+(?=\??:\s)/],
    ['function', /(?<![\w])[a-z]\w*(?=\()/],
  ],
  css: [
    ['comment', /\/\*[\s\S]*?\*\//],
    ['string', /'[^'\n]*'|"[^"\n]*"/],
    ['attr', /--[\w-]+|[\w-]+(?=:\s)/],
    ['number', /#[\da-fA-F]{3,8}\b|(?<![\w-])\d*\.?\d+(?:%|[a-z]+)?/],
    ['keyword', /@[\w-]+/],
    ['tag', /:root|\[[\w-]+|\.[a-z][\w-]*/],
  ],
  bash: [
    ['comment', /#.*/],
    ['function', /(?<=^|\n)\w+/],
    ['keyword', /(?<=^npm |\nnpm )\w+/],
    ['attr', /(?<=\s)--?[\w-]+/],
    ['string', /(?<=\s)@?[a-z][\w./@-]*/],
  ],
};

/** Splits code into coloured pieces. Joining their text always gives the input back. */
export function highlight(code: string, lang: Lang = 'tsx'): Token[] {
  const rules = RULES[lang];
  const all = new RegExp(rules.map(([, r]) => `(${r.source})`).join('|'), 'g');
  const out: Token[] = [];
  let at = 0;
  for (const m of code.matchAll(all)) {
    if (m.index > at) out.push({ text: code.slice(at, m.index) });
    const kind = rules[m.slice(1).findIndex((g) => g !== undefined)]![0];
    out.push(kind === 'plain' ? { text: m[0] } : { text: m[0], kind });
    at = m.index + m[0].length;
  }
  if (at < code.length) out.push({ text: code.slice(at) });
  return out;
}
