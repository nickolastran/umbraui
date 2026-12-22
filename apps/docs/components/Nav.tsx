'use client';

import Link from 'next/link';
import { usePathname, useRouter } from 'next/navigation';
import { useState } from 'react';
import { Input } from 'umbra-ui';
import { families, search, type Family } from '@/lib/registry';

/** Sidebar navigation with a filter, grouped by family. Used in the desktop sidebar and the mobile menu dialog. */
export function Nav({ onNavigate }: { onNavigate?: () => void }) {
  const pathname = usePathname().replace(/\/$/, '');
  const router = useRouter();
  const [query, setQuery] = useState('');
  const { guides, components } = search(query);
  const first = components[0] ?? guides[0];
  const leave = () => {
    setQuery('');
    onNavigate?.();
  };
  const link = (slug: string, name: string) => {
    const href = `/docs/${slug}`;
    return (
      <li key={slug}>
        <Link className="nav-link" href={href} aria-current={pathname === href ? 'page' : undefined} onClick={leave}>
          {name}
        </Link>
      </li>
    );
  };
  return (
    <nav aria-label="Documentation">
      <form
        role="search"
        className="nav-search"
        onSubmit={(e) => {
          e.preventDefault();
          if (!query.trim() || !first) return;
          router.push(`/docs/${first.slug}`);
          leave();
        }}
      >
        <Input type="search" aria-label="Search components" placeholder="Search components" value={query} onChange={(e) => setQuery(e.target.value)} />
        <span className="umbra-sr-only" role="status">
          {query.trim() ? `${components.length + guides.length} results` : ''}
        </span>
      </form>
      {guides.length ? (
        <div className="nav-group">
          <h2>Guides</h2>
          <ul>{guides.map((g) => link(g.slug, g.name))}</ul>
        </div>
      ) : null}
      {(Object.keys(families) as Family[]).map((family) => {
        const entries = components.filter((r) => r.family === family);
        return entries.length ? (
          <div className="nav-group" key={family}>
            <h2>{families[family].title}</h2>
            <ul>{entries.map((r) => link(r.slug, r.name))}</ul>
          </div>
        ) : null;
      })}
      {first ? null : <p className="nav-empty">Nothing matches “{query.trim()}”. Try a shorter word, like “menu” or “input”.</p>}
    </nav>
  );
}
