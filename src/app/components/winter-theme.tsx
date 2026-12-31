'use client';

import { useMemo, useSyncExternalStore, type CSSProperties } from 'react';

enum Months {
  January = 0,
  February = 1,
  March = 2,
  April = 3,
  May = 4,
  June = 5,
  July = 6,
  August = 7,
  September = 8,
  October = 9,
  November = 10,
  December = 11,
}

/** Months the winter theme is active. */
const WINTER_MONTHS: readonly Months[] = [Months.December, Months.January, Months.February];

const GREETINGS: Partial<Record<Months, string>> = {
  [Months.December]: 'Happy Holidays!',
  [Months.January]: 'Happy New Year!',
};

/* Testing */
/* Add ?month=<value> to the URL and reload to preview any month */
const OVERRIDE_PARAM = 'month';

const MONTH_NAMES = Object.keys(Months).filter((key) =>
  Number.isNaN(Number(key)),
) as (keyof typeof Months)[];

/** undefined = no override, null = force the theme off, otherwise the month to pretend it is. */
function parseOverride(raw: string | null): Months | null | undefined {
  if (raw === null) {
    return undefined;
  }

  const value = raw.trim().toLowerCase();
  if (value === 'off' || value === 'none') {
    return null;
  }

  const asNumber = Number(value);
  if (Number.isInteger(asNumber) && asNumber >= 1 && asNumber <= 12) {
    return (asNumber - 1) as Months;
  }

  const name = MONTH_NAMES.find((n) => value.length >= 3 && n.toLowerCase().startsWith(value));
  return name !== undefined ? Months[name] : undefined;
}

function getWinterMonth(): Months | null {
  const override = parseOverride(new URLSearchParams(window.location.search).get(OVERRIDE_PARAM));
  const month = override === undefined ? (new Date().getMonth() as Months) : override;

  return month !== null && WINTER_MONTHS.includes(month) ? month : null;
}

function subscribe(onChange: () => void) {
  window.addEventListener('popstate', onChange);
  return () => window.removeEventListener('popstate', onChange);
}

function useWinterMonth(): Months | null {
  return useSyncExternalStore(subscribe, getWinterMonth, () => null);
}

type Flake = {
  left: number;
  size: number;
  duration: number;
  delay: number;
  drift: number;
  opacity: number;
};

/** Small seeded PRNG so flake generation is pure (no calling Math.random during render). */
function mulberry32(seed: number) {
  return () => {
    seed = (seed + 0x6d2b79f5) | 0;
    let t = Math.imul(seed ^ (seed >>> 15), 1 | seed);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function makeFlakes(count: number): Flake[] {
  const rand = mulberry32(1224);
  return Array.from({ length: count }, () => {
    const duration = 10 + rand() * 14;
    return {
      left: rand() * 100,
      size: 2 + rand() * 5,
      duration,
      delay: -rand() * duration, // start mid-fall, not all at the top
      drift: (rand() - 0.5) * 120,
      opacity: 0.35 + rand() * 0.55,
    };
  });
}

/** Soft snowfall across the whole viewport. Hidden for reduced-motion users. */
export function Snowfall({ count = 60 }: { count?: number }) {
  const month = useWinterMonth();
  const flakes = useMemo(() => makeFlakes(count), [count]);

  if (month === null) {
    return null;
  }

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-50 overflow-hidden motion-reduce:hidden"
    >
      {flakes.map((f, i) => (
        <span
          key={i}
          className="snowflake"
          style={
            {
              '--left': `${f.left}%`,
              '--size': `${f.size}px`,
              '--duration': `${f.duration}s`,
              '--delay': `${f.delay}s`,
              '--drift': `${f.drift}px`,
              '--opacity': f.opacity,
            } as CSSProperties
          }
        />
      ))}
    </div>
  );
}

export function WinterTheme() {
  const month = useWinterMonth();
  if (month === null) {
    return null;
  }

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 overflow-hidden">
      {/* icy glow behind the headline */}
      <div
        className="absolute left-1/2 top-1/2 h-112 w-176 max-w-full -translate-x-1/2 -translate-y-1/2"
        style={{
          background:
            'radial-gradient(closest-side, rgba(125,211,252,0.22), rgba(125,211,252,0) 100%)',
        }}
      />
    </div>
  );
}

export function SeasonalGreeting() {
  const month = useWinterMonth();
  if (month === null) {
    return null;
  }

  return <p className="mt-2 text-lg text-sky-200 drop-shadow-md">{GREETINGS[month]}</p>;
}
