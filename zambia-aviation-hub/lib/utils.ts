export function cn(...classes: (string | undefined | null | false)[]): string {
  return classes.filter(Boolean).join(' ');
}

export const FACILITY_ICON_MAP: Record<string, string> = {
  'Terminals': 'airport',
  'New terminal': 'airport',
  'Open-air terminal': 'airport',
  'Duty free': 'shop',
  'Curio retail': 'shop',
  'Curio shop': 'shop',
  'Retail': 'shop',
  'Cargo centre': 'cargo',
  'Cargo apron': 'cargo',
  'Ground transport': 'car',
  'Car hire': 'car',
  'VVIP pavilion': 'shield',
  'Immigration': 'shield',
  'Fire & rescue': 'shield',
  'Fuel & MRO': 'fuel',
  'Fuel supply': 'fuel',
  'Fuel point': 'fuel',
  'Café & bar': 'coffee',
  'Café': 'coffee',
  'Business lounge': 'coffee',
  'Tourist info': 'book',
  'Safari lounge': 'book',
  'Light aircraft apron': 'plane',
};
