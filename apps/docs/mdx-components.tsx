import type { MDXComponents } from 'mdx/types';
import { CodeBlock } from '@/components/CodeBlock';
import type { Lang } from '@/lib/highlight';

const text = (node: unknown): string =>
  typeof node === 'string' ? node : Array.isArray(node) ? node.map(text).join('') : ((node as { props?: { children?: unknown } })?.props?.children ? text((node as { props: { children: unknown } }).props.children) : '');

export function useMDXComponents(components: MDXComponents): MDXComponents {
  return {
    ...components,
    // MDX puts the fence's language on the inner <code> as "language-bash".
    pre: ({ children }) => {
      const lang = (children as { props?: { className?: string } })?.props?.className?.replace('language-', '');
      return <CodeBlock code={text(children).trimEnd()} lang={lang === 'bash' || lang === 'css' ? (lang satisfies Lang) : 'tsx'} />;
    },
  };
}
