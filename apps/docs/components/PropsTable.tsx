import { Badge, Table, TableBody, TableCell, TableContainer, TableHead, TableHeader, TableRow } from 'umbra-ui';
import props from '@/generated/props.json';
import { SIZES } from '@/lib/playground';

type Doc = { description: string; props: { name: string; type: string; required: boolean; default: string | null; description: string }[] };

/** One value of a type. Sizes read as words, with the value you type in code beside them. */
function TypeValue({ value }: { value: string }) {
  const size = SIZES[value.replace(/"/g, '')];
  return (
    <span className="props-value">
      {size ? `${size} ` : null}
      <code>{value}</code>
    </span>
  );
}

/** Splits plain unions into separate values; anything with its own syntax (functions, objects) stays whole. */
const values = (type: string) => {
  const parts = type.split(' | ');
  return parts.every((p) => /^("[^"]*"|[\w.]+(\[\])?)$/.test(p)) ? parts : [type];
};

/** JSDoc text with its `code` marked up. */
const prose = (text: string) => text.split('`').map((part, i) => (i % 2 ? <code key={i}>{part}</code> : part));

/** Props tables generated from the library's TypeScript types (see scripts/generate.mjs). */
export function PropsTable({ names }: { names: string[] }) {
  return (
    <>
      {names.map((name) => {
        const doc = (props as Record<string, Doc>)[name];
        if (!doc?.props.length) return null;
        return (
          <div key={name}>
            {names.length > 1 ? <h3 className="props-table-title">{name}</h3> : null}
            <TableContainer aria-label={`${name} props`} className="props-table">
              <Table size="sm">
                <TableHeader>
                  <TableRow>
                    <TableHead>Prop</TableHead>
                    <TableHead>Type</TableHead>
                    <TableHead>Default</TableHead>
                    <TableHead>Description</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {doc.props.map((p) => (
                    <TableRow key={p.name}>
                      <TableCell>
                        <span className="props-name">
                          <code>{p.name}</code>
                          {p.required ? <Badge size="sm">Required</Badge> : null}
                        </span>
                      </TableCell>
                      <TableCell>
                        <span className="props-type" data-short={values(p.type).length <= 4 || undefined}>
                          {values(p.type).map((v) => (
                            <TypeValue key={v} value={v} />
                          ))}
                        </span>
                      </TableCell>
                      <TableCell>{p.default ? <TypeValue value={p.default} /> : '—'}</TableCell>
                      <TableCell className="props-description">{prose(p.description.replace(/\s*@default.*$/s, ''))}</TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </TableContainer>
          </div>
        );
      })}
    </>
  );
}
