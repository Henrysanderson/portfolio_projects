import { CITIES } from '@/data';

export const MAP_CONFIG = {
  W: 760,
  H: 620,
  bounds: { lonMin: 21.3, lonMax: 33.9, latMin: -18.7, latMax: -9.5 },
  regional: new Set(['JNB']),
};

export function proj(code: string): { x: number; y: number; regional: boolean } {
  const c = CITIES[code];
  const b = MAP_CONFIG.bounds;
  const pad = 64;
  let x = pad + ((c.lon - b.lonMin) / (b.lonMax - b.lonMin)) * (MAP_CONFIG.W - pad * 2);
  let y = pad + ((b.latMax - c.lat) / (b.latMax - b.latMin)) * (MAP_CONFIG.H - pad * 2);
  const regional = MAP_CONFIG.regional.has(code);
  if (regional) y = MAP_CONFIG.H - 34;
  return { x, y, regional };
}

export function arcPath(a: { x: number; y: number }, b: { x: number; y: number }, lift = 0.18): string {
  const mx = (a.x + b.x) / 2;
  const my = (a.y + b.y) / 2;
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const len = Math.hypot(dx, dy) || 1;
  const nx = -dy / len;
  const ny = dx / len;
  const k = lift * len;
  const cx = mx + nx * k;
  const cy = my + ny * k;
  return `M${a.x.toFixed(1)} ${a.y.toFixed(1)} Q${cx.toFixed(1)} ${cy.toFixed(1)} ${b.x.toFixed(1)} ${b.y.toFixed(1)}`;
}

export const AIRLINE_COLORS: Record<string, string> = {
  proflight: '#2563eb',
  zambia: '#16a34a',
};
