export interface City {
  city: string;
  lat: number;
  lon: number;
}

export interface AirportStat {
  k: string;
  v: string;
  sub: string;
}

export interface Airport {
  code: string;
  icao: string;
  slug: string;
  name: string;
  short: string;
  city: string;
  region: string;
  type: string;
  typeClass: 'blue' | 'green' | 'sky';
  hero: string;
  heroLabel: string;
  tagline: string;
  overview: string;
  stats: AirportStat[];
  tags: string[];
  facilities: [string, string][];
  airlines: string[];
  routes: string[];
  facts: string[];
}

export interface AirlineStat {
  label: string;
  value: string;
}

export interface Airline {
  key: string;
  name: string;
  code: string;
  color: string;
  initials: string;
  founded: string;
  base: string;
  type: string;
  tagline: string;
  blurb: string;
  fleetSize: number;
  destinations: number;
  routesFocus: string;
  stats: [string, string][];
  aircraft: string[];
}

export interface Aircraft {
  name: string;
  airline: string;
  kind: string;
  media: string;
  mediaLabel: string;
  blurb: string;
  specs: [string, string][];
}

export interface Route {
  from: string;
  to: string;
  airline: string;
  dur: string;
  freq?: string;
  km?: number;
  aircraft?: string;
}

export interface CareerMeta {
  label: string;
  value: string;
}

export interface Career {
  slug: string;
  title: string;
  icon: string;
  tone: 'blue' | 'green';
  blurb: string;
  meta: [string, string][];
  path: string[];
  duration?: string;
}

export interface School {
  name: string;
  city: string;
  tag: string;
  programs: string[];
}

export interface StatItem {
  k: string;
  v: number;
  suffix: string;
  icon: string;
  tone: 'blue' | 'green';
  trend?: string;
}
