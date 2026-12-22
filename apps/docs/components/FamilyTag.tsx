import { Badge } from 'umbra-ui';
import { families, type Family } from '@/lib/registry';

// A new moon, a crescent and a ring: one eclipse phase per family.
const PHASE: Record<Family, string> = {
  static: 'M6 1a5 5 0 1 0 0 10A5 5 0 1 0 6 1Z',
  motion: 'M8 1.4A5 5 0 1 0 8 10.6A5.2 5.2 0 0 1 8 1.4Z',
  '3d': 'M6 1a5 5 0 1 0 0 10A5 5 0 1 0 6 1ZM6 3a3 3 0 1 1 0 6A3 3 0 1 1 6 3Z',
};

/** The family's eclipse phase as an icon. */
export const Phase = ({ family }: { family: Family }) => (
  <svg className="phase" viewBox="0 0 12 12" fill="currentColor" fillRule="evenodd" aria-hidden="true">
    <path d={PHASE[family]} />
  </svg>
);

/** Says which family (and so which import path) a component belongs to. */
export function FamilyTag({ family }: { family: Family }) {
  return (
    <Badge className="family-tag">
      <Phase family={family} />
      {families[family].title}
    </Badge>
  );
}
