'use client';

import { Badge, Table, TableBody, TableCaption, TableCell, TableContainer, TableHead, TableHeader, TableRow } from 'umbra-ui';

const rows = [
  { id: 'dpl_9f2', branch: 'main', status: 'Ready', tone: 'success', ms: '412 ms' },
  { id: 'dpl_9f1', branch: 'feat/tokens', status: 'Building', tone: 'info', ms: '—' },
  { id: 'dpl_9f0', branch: 'fix/focus-ring', status: 'Failed', tone: 'danger', ms: '1,288 ms' },
] as const;

export default function Demo({ size, interactive }: { size?: 'sm' | 'md'; interactive?: boolean }) {
  return (
    <TableContainer aria-label="Recent deployments">
      <Table size={size} interactive={interactive}>
        <TableCaption>Recent deployments</TableCaption>
        <TableHeader>
          <TableRow>
            <TableHead>Deployment</TableHead>
            <TableHead>Branch</TableHead>
            <TableHead>Status</TableHead>
            <TableHead numeric>Build time</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {rows.map((r) => (
            <TableRow key={r.id}>
              <TableCell><code>{r.id}</code></TableCell>
              <TableCell>{r.branch}</TableCell>
              <TableCell><Badge tone={r.tone} dot>{r.status}</Badge></TableCell>
              <TableCell numeric>{r.ms}</TableCell>
            </TableRow>
          ))}
        </TableBody>
      </Table>
    </TableContainer>
  );
}
// ---
import { useState } from 'react';
import { Checkbox, EmptyState } from 'umbra-ui';
import type { Playground } from '@/lib/demo';

const data = Array.from({ length: 12 }, (_, i) => ({ ...rows[i % 3]!, id: `dpl_${(0x9f2 - i).toString(16)}` }));

function DataTable({ size, interactive, selectable, count }: { size: 'sm' | 'md'; interactive: boolean; selectable: boolean; count: number }) {
  const [picked, setPicked] = useState<string[]>(['dpl_9f1']);
  const shown = data.slice(0, count);
  const chosen = shown.filter((r) => picked.includes(r.id));
  if (!count) return <EmptyState size="sm" title="No deployments" description="Push a commit to create the first one." />;
  return (
    <TableContainer aria-label="Deployments (playground)">
      <Table size={size} interactive={interactive}>
        <TableHeader>
          <TableRow>
            {selectable ? (
              <TableHead style={{ width: 0 }}>
                <Checkbox
                  aria-label="Select all"
                  checked={chosen.length === shown.length ? true : chosen.length ? 'indeterminate' : false}
                  onCheckedChange={(v) => setPicked(v === true ? shown.map((r) => r.id) : [])}
                />
              </TableHead>
            ) : null}
            <TableHead>Deployment</TableHead>
            <TableHead>Status</TableHead>
            <TableHead numeric>Build time</TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {shown.map((r) => {
            const selected = selectable && picked.includes(r.id);
            return (
              <TableRow key={r.id} selected={selected}>
                {selectable ? (
                  <TableCell>
                    <Checkbox aria-label={`Select ${r.id}`} checked={selected} onCheckedChange={() => setPicked((p) => (selected ? p.filter((id) => id !== r.id) : [...p, r.id]))} />
                  </TableCell>
                ) : null}
                <TableCell>{r.id}</TableCell>
                <TableCell><Badge tone={r.tone} dot>{r.status}</Badge></TableCell>
                <TableCell numeric>{r.ms}</TableCell>
              </TableRow>
            );
          })}
        </TableBody>
      </Table>
    </TableContainer>
  );
}

export const playground: Playground = {
  controls: { size: ['md', 'sm'], rows: { min: 0, max: 12, value: 4 }, selectable: true, interactive: true },
  render: ({ rows: count, ...p }) => <DataTable {...p} count={count} />,
  code: ({ size, interactive, selectable, rows: count }) =>
    count === 0
      ? '<EmptyState\n  size="sm"\n  title="No deployments"\n  description="Push a commit to create the first one."\n/>'
      : `<TableContainer aria-label="Deployments">
  <Table${size === 'sm' ? ' size="sm"' : ''}${interactive ? ' interactive' : ''}>
    <TableHeader>…</TableHeader>
    <TableBody>
      {rows.map((row) => (
        <TableRow key={row.id}${selectable ? ' selected={picked.includes(row.id)}' : ''}>${selectable ? '\n          <TableCell>\n            <Checkbox\n              aria-label={`Select ${row.id}`}\n              checked={picked.includes(row.id)}\n              onCheckedChange={() => toggle(row.id)}\n            />\n          </TableCell>' : ''}
          <TableCell>{row.id}</TableCell>
          <TableCell numeric>{row.time}</TableCell>
        </TableRow>
      ))}
    </TableBody>
  </Table>
</TableContainer>`,
};
