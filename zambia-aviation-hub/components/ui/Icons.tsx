import React from 'react';

const svgProps = {
  width: '1em', height: '1em',
  viewBox: '0 0 24 24',
  fill: 'none',
  stroke: 'currentColor',
  strokeWidth: 1.8,
  strokeLinecap: 'round' as const,
  strokeLinejoin: 'round' as const,
};

export const PlaneFill = () => (
  <svg width="1em" height="1em" viewBox="0 0 24 24" fill="currentColor">
    <path d="M21 16v-2l-8-5V3.5a1.5 1.5 0 0 0-3 0V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5z" />
  </svg>
);

export const Plane = () => (
  <svg {...svgProps}>
    <path d="M17.8 19.2 16 11l3.5-3.5a2.1 2.1 0 0 0-3-3L13 8 4.8 6.2a.5.5 0 0 0-.5.8l3.9 4.2-2.6 2.6-1.6-.4a.5.5 0 0 0-.5.8L5 18l1.4 1.9a.5.5 0 0 0 .8-.1l.4-1.6 2.6-2.6 4.2 3.9a.5.5 0 0 0 .8-.5Z" />
  </svg>
);

export const Airport = () => (
  <svg {...svgProps}>
    <path d="M2 22h20M4 22V10l8-5 8 5v12M9 22v-5h6v5" />
    <path d="M12 5V2" />
  </svg>
);

export const Pin = () => (
  <svg {...svgProps}>
    <path d="M12 21s7-5.5 7-11a7 7 0 1 0-14 0c0 5.5 7 11 7 11Z" />
    <circle cx="12" cy="10" r="2.5" />
  </svg>
);

export const Users = () => (
  <svg {...svgProps}>
    <path d="M16 19v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2" />
    <circle cx="9" cy="7" r="4" />
    <path d="M22 19v-2a4 4 0 0 0-3-3.87M16 3.13A4 4 0 0 1 16 11" />
  </svg>
);

export const Arrow = () => (
  <svg width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
    <path d="M5 12h14M13 6l6 6-6 6" />
  </svg>
);

export const Route = () => (
  <svg {...svgProps}>
    <circle cx="6" cy="19" r="2.5" />
    <circle cx="18" cy="5" r="2.5" />
    <path d="M8.5 19H14a4 4 0 0 0 0-8h-4a4 4 0 0 1 0-8h5.5" />
  </svg>
);

export const Globe = () => (
  <svg {...svgProps}>
    <circle cx="12" cy="12" r="9" />
    <path d="M3 12h18M12 3c2.5 2.5 2.5 15 0 18M12 3c-2.5 2.5-2.5 15 0 18" />
  </svg>
);

export const Burger = () => (
  <svg width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round">
    <path d="M3 6h18M3 12h18M3 18h18" />
  </svg>
);

export const Close = () => (
  <svg width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round">
    <path d="M6 6l12 12M18 6 6 18" />
  </svg>
);

export const Chevron = () => (
  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round">
    <path d="m9 6 6 6-6 6" />
  </svg>
);

export const Runway = () => (
  <svg {...svgProps}>
    <path d="M9 2 7 22M15 2l2 20M11 7h2M10.5 12h3M10 17h4" />
  </svg>
);

export const Tower = () => (
  <svg {...svgProps}>
    <path d="M9 22h6M10 22l1-9M14 22l-1-9M8 4h8l-1 5H9z" />
    <path d="M12 4V2" />
  </svg>
);

export const Shop = () => (
  <svg {...svgProps}>
    <path d="M3 9 4.5 4h15L21 9M3 9v11h18V9M3 9h18M9 9v3a3 3 0 0 1-6 0M15 9v3a3 3 0 0 1-6 0M21 9v3a3 3 0 0 1-6 0" />
  </svg>
);

export const Coffee = () => (
  <svg {...svgProps}>
    <path d="M4 8h13v5a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5z" />
    <path d="M17 9h2a2.5 2.5 0 0 1 0 5h-2M7 3v2M11 3v2" />
  </svg>
);

export const Car = () => (
  <svg {...svgProps}>
    <path d="M5 13 6.5 7h11L19 13M3 13h18v5h-3v-2H6v2H3z" />
    <circle cx="7.5" cy="16" r="1" />
    <circle cx="16.5" cy="16" r="1" />
  </svg>
);

export const Fuel = () => (
  <svg {...svgProps}>
    <path d="M4 22V5a2 2 0 0 1 2-2h6a2 2 0 0 1 2 2v17M3 22h12M14 9h2.5a1.5 1.5 0 0 1 1.5 1.5V16a2 2 0 0 0 4 0V8l-3-3" />
  </svg>
);

export const Shield = () => (
  <svg {...svgProps}>
    <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10Z" />
  </svg>
);

export const Cargo = () => (
  <svg {...svgProps}>
    <path d="M3 8 12 3l9 5v8l-9 5-9-5z" />
    <path d="M3 8l9 5 9-5M12 13v8" />
  </svg>
);

export const Wrench = () => (
  <svg {...svgProps}>
    <path d="M14.7 6.3a4 4 0 0 0 5 5l-9 9a2.1 2.1 0 0 1-3-3z" />
    <path d="m14.7 6.3 2.8-2.8a1 1 0 0 1 1.5 0l1.5 1.5a1 1 0 0 1 0 1.5L17.7 9.3" />
  </svg>
);

export const Crew = () => (
  <svg {...svgProps}>
    <circle cx="12" cy="7" r="4" />
    <path d="M5.5 21a6.5 6.5 0 0 1 13 0" />
  </svg>
);

export const Ground = () => (
  <svg {...svgProps}>
    <path d="M3 17h13l4-4M3 17v3h13v-3M3 17l2-7h8l3 4M8 10V7h3v3" />
  </svg>
);

export const Data = () => (
  <svg {...svgProps}>
    <path d="M3 3v18h18" />
    <path d="M7 15l3-4 3 2 4-6" />
  </svg>
);

export const Book = () => (
  <svg {...svgProps}>
    <path d="M4 19V5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2zM19 19a2 2 0 0 1-2 2H6" />
  </svg>
);

export const Check = () => (
  <svg width="1em" height="1em" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2.2} strokeLinecap="round" strokeLinejoin="round">
    <path d="m20 6-11 11-5-5" />
  </svg>
);

const ICON_MAP: Record<string, React.FC> = {
  plane: Plane,
  planeFill: PlaneFill,
  airport: Airport,
  pin: Pin,
  users: Users,
  arrow: Arrow,
  route: Route,
  globe: Globe,
  burger: Burger,
  close: Close,
  chevron: Chevron,
  runway: Runway,
  tower: Tower,
  shop: Shop,
  coffee: Coffee,
  car: Car,
  fuel: Fuel,
  shield: Shield,
  cargo: Cargo,
  wrench: Wrench,
  crew: Crew,
  ground: Ground,
  data: Data,
  book: Book,
  check: Check,
};

export function Icon({ name, className }: { name: string; className?: string }) {
  const Component = ICON_MAP[name];
  if (!Component) return null;
  return (
    <span className={className} style={{ display: 'inline-flex', alignItems: 'center' }}>
      <Component />
    </span>
  );
}

export default ICON_MAP;
