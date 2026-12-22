'use client';

import { useInView } from 'motion/react';
import { useEffect, useRef, useState, type CSSProperties, type Dispatch, type FocusEvent, type PointerEvent, type SetStateAction } from 'react';
import { Avatar, Badge, Button, Checkbox, FormField, NumberInput, Radio, RadioGroup, Slider, Switch } from 'umbra-ui';
import { useAccent } from './TokenEditor';

// Solar eclipse of August 12, 2045. Local times and figures from timeanddate.com, via Wikipedia.
// Only Miami is in the path of totality. `at` is when it goes dark there, and the deepest point everywhere else.
const PLACES: { id: string; name: string; at: string; covered: number; dark?: string }[] = [
  { id: 'san-francisco', name: 'San Francisco, CA', at: '9:17 AM', covered: 95 },
  { id: 'los-angeles', name: 'Los Angeles, CA', at: '9:21 AM', covered: 79 },
  { id: 'new-york', name: 'New York, NY', at: '1:26 PM', covered: 51 },
  { id: 'miami', name: 'Miami, FL', at: '1:37 PM', covered: 100, dark: '2 min 28 s' },
];
const PACKING = ['Eclipse glasses', 'Solar filter for the camera', 'Sun hat and water'];

const START = { place: 'miami', people: 2 as number | null, packed: ['Eclipse glasses'], remind: true, saved: false };
type Trip = typeof START;

function Planner({ trip, setTrip }: { trip: Trip; setTrip: Dispatch<SetStateAction<Trip>> }) {
  const place = PLACES.find((p) => p.id === trip.place)!;
  const set = (patch: Partial<Trip>) => setTrip((t) => ({ ...t, saved: false, ...patch }));
  return (
    <div className="planner">
      <div className="planner__bar">
        <strong>Eclipse trip</strong>
        <Badge>August 12, 2045</Badge>
        <div className="planner__people">
          <Avatar size="sm" name="Lena Hartmann" />
          <Avatar size="sm" name="Omar Saleh" />
        </div>
      </div>
      <RadioGroup className="planner__places" aria-label="Where to watch" value={trip.place} onValueChange={(v) => set({ place: v })}>
        {PLACES.map((p) => (
          <div className="planner__place" key={p.id}>
            <Radio value={p.id}>{p.name}</Radio>
            <span className="planner__time">{p.dark ? 'Fully dark' : `${p.covered}% covered`}</span>
            <span className="planner__track" aria-hidden="true">
              <span style={{ width: `${p.covered}%` }} />
            </span>
          </div>
        ))}
      </RadioGroup>
      <div className="planner__detail">
        <div>
          <p className="planner__big">{place.dark ?? `${place.covered}% covered`}</p>
          <p className="planner__note">
            {place.dark
              ? `of darkness in ${place.name}, from ${place.at} local time`
              : `in ${place.name} at ${place.at}. Travel to see it go fully dark.`}
          </p>
        </div>
        <div className="planner__form">
          <FormField label="Travelers">
            <NumberInput min={1} max={12} value={trip.people} onValueChange={(people) => set({ people })} />
          </FormField>
          <div className="planner__checks" role="group" aria-label="Packing list">
            {PACKING.map((item) => (
              <Checkbox
                key={item}
                checked={trip.packed.includes(item)}
                onCheckedChange={(on) => set({ packed: on === true ? [...trip.packed, item] : trip.packed.filter((i) => i !== item) })}
              >
                {item}
              </Checkbox>
            ))}
          </div>
        </div>
        <div className="planner__foot">
          <Switch checked={trip.remind} onCheckedChange={(remind) => set({ remind })}>
            Remind me an hour before
          </Switch>
          <Button onClick={() => set({ saved: true })}>{trip.saved ? 'Trip saved' : 'Save trip'}</Button>
        </div>
      </div>
    </div>
  );
}

const clamp = (n: number) => Math.min(100, Math.max(0, n));

/**
 * One interface drawn twice: in the light theme, and in the dark theme clipped to a round shadow you can drag.
 * The light copy is the real one. The dark copy is inert, so clicks fall through it and assistive tech never sees it.
 */
export function ShadowStage() {
  const stage = useRef<HTMLDivElement>(null);
  const live = useRef<HTMLDivElement>(null);
  const dark = useRef<HTMLDivElement>(null);
  const grab = useRef<{ dx: number; dy: number } | null>(null);
  const [trip, setTrip] = useState(START);
  const [at, setAt] = useState({ x: 175, y: 50 });
  const [glide, setGlide] = useState(true);
  const seen = useInView(stage, { once: true, amount: 0.35 });
  const { style } = useAccent();

  // The one unprompted movement on the page: the shadow slides in once, when the stage is first seen.
  useEffect(() => {
    if (seen) setAt({ x: 34, y: 50 });
  }, [seen]);

  const point = (e: PointerEvent) => {
    const r = stage.current!.getBoundingClientRect();
    return { x: ((e.clientX - r.left) / r.width) * 100, y: ((e.clientY - r.top) / r.height) * 100 };
  };
  const down = (e: PointerEvent<SVGCircleElement>) => {
    const p = point(e);
    e.currentTarget.setPointerCapture(e.pointerId);
    grab.current = { dx: at.x - p.x, dy: at.y - p.y };
    setGlide(false);
  };
  const move = (e: PointerEvent) => {
    if (!grab.current) return;
    const p = point(e);
    setAt({ x: clamp(p.x + grab.current.dx), y: clamp(p.y + grab.current.dy) });
  };
  const release = () => (grab.current = null);

  // Both copies have the same markup, so the focused element's twin is the one at the same index.
  const mirrorFocus = (e: FocusEvent) => {
    dark.current?.querySelector('[data-mirror-focus]')?.removeAttribute('data-mirror-focus');
    if (e.type !== 'focus' || !e.target.matches(':focus-visible')) return;
    const i = [...live.current!.querySelectorAll('*')].indexOf(e.target);
    dark.current?.querySelectorAll('*')[i]?.setAttribute('data-mirror-focus', '');
  };

  return (
    <div className="shadow">
      <div ref={stage} className="shadow__stage" data-glide={glide || undefined} style={{ '--x': `${at.x}%`, '--y': `${at.y}%` } as CSSProperties}>
        <div className="shadow__disc" aria-hidden="true" />
        <div ref={live} className="shadow__copy" data-umbra-theme="light" style={style('light')} onFocus={mirrorFocus} onBlur={mirrorFocus}>
          <Planner trip={trip} setTrip={setTrip} />
        </div>
        <div ref={dark} className="shadow__copy shadow__copy--dark" data-umbra-theme="dark" style={style('dark')} inert aria-hidden="true">
          <Planner trip={trip} setTrip={setTrip} />
        </div>
        <div className="shadow__rim" aria-hidden="true" />
        <svg className="shadow__grab" aria-hidden="true">
          <circle onPointerDown={down} onPointerMove={move} onPointerUp={release} onPointerCancel={release} />
        </svg>
      </div>
      <div className="shadow__control">
        <span id="shadow-label">Move the shadow, or drag its edge</span>
        <Slider
          aria-labelledby="shadow-label"
          value={[Math.round(clamp(at.x))]}
          onValueChange={([x]) => {
            setGlide(false);
            setAt((a) => ({ ...a, x: x! }));
          }}
        />
      </div>
    </div>
  );
}
