import type { City, Airport, Airline, Aircraft, Route, Career, School, StatItem } from '@/types';

export const CITIES: Record<string, City> = {
  LUN: { city: 'Lusaka',        lat: -15.33, lon: 28.45 },
  NLA: { city: 'Ndola',         lat: -12.99, lon: 28.66 },
  LVI: { city: 'Livingstone',   lat: -17.82, lon: 25.82 },
  MFU: { city: 'Mfuwe',         lat: -13.26, lon: 31.93 },
  SLI: { city: 'Solwezi',       lat: -12.17, lon: 26.36 },
  KMZ: { city: 'Kasama',        lat: -10.21, lon: 31.13 },
  CIP: { city: 'Chipata',       lat: -13.55, lon: 32.59 },
  MNS: { city: 'Mansa',         lat: -11.13, lon: 28.87 },
  MNR: { city: 'Mongu',         lat: -15.25, lon: 23.16 },
  JEK: { city: 'Lower Zambezi', lat: -15.74, lon: 29.40 },
  JNB: { city: 'Johannesburg',  lat: -26.13, lon: 28.24 },
};

export const AIRPORTS: Airport[] = [
  {
    code: 'LUN', icao: 'FLKK', slug: 'kenneth-kaunda',
    name: 'Kenneth Kaunda International Airport',
    short: 'Kenneth Kaunda Intl',
    city: 'Lusaka', region: 'Lusaka Province',
    type: 'International Hub', typeClass: 'blue',
    hero: 'ph--terminal', heroLabel: 'KKIA new terminal — exterior',
    tagline: 'Zambia\'s flagship gateway and the busiest airport in the country.',
    overview: 'Kenneth Kaunda International is Zambia\'s primary international gateway, located about 26 km north-east of Lusaka. A modern terminal complex opened in 2021, lifting annual capacity to roughly 6 million passengers and adding new aerobridges, expanded immigration halls and a dedicated VVIP pavilion. It is the main hub for both Proflight Zambia and the relaunched Zambia Airways.',
    stats: [
      { k: 'Passenger capacity', v: '6M',    sub: 'per year' },
      { k: 'Runway length',      v: '3,962m', sub: 'asphalt 10/28' },
      { k: 'Elevation',          v: '1,152m', sub: 'above sea level' },
      { k: 'Airlines',           v: '14+',    sub: 'operating' },
    ],
    tags: ['International', 'Hub', 'New terminal', 'Cargo'],
    facilities: [
      ['Terminals',       'Modern 2021 terminal with aerobridges & lounges'],
      ['Duty free',       'Retail concourse and dining options'],
      ['Cargo centre',    'Dedicated freight & perishables handling'],
      ['Ground transport','Taxi, car hire and shuttle links to Lusaka'],
      ['VVIP pavilion',   'Separate presidential & state terminal'],
      ['Fuel & MRO',      'Full Jet-A1 supply and maintenance apron'],
    ],
    airlines: ['Proflight Zambia', 'Zambia Airways', 'Ethiopian Airlines', 'Emirates', 'Kenya Airways', 'South African Airways'],
    routes: ['NLA', 'LVI', 'MFU', 'SLI', 'KMZ', 'JNB'],
    facts: [
      'The airport is named after Dr. Kenneth Kaunda, Zambia\'s first President, who led the country to independence in 1964.',
      'The 2021 terminal expansion was one of the largest single aviation infrastructure projects in Zambia\'s history.',
    ],
  },
  {
    code: 'NLA', icao: 'FLND', slug: 'simon-mwansa-kapwepwe',
    name: 'Simon Mwansa Kapwepwe International Airport',
    short: 'S.M. Kapwepwe Intl',
    city: 'Ndola', region: 'Copperbelt Province',
    type: 'International', typeClass: 'green',
    hero: 'ph--runway', heroLabel: 'Ndola — new airport apron',
    tagline: 'The brand-new gateway to Zambia\'s industrial Copperbelt.',
    overview: 'Opened in 2021 on a greenfield site, Simon Mwansa Kapwepwe International replaced the old Ndola airport and serves the mineral-rich Copperbelt. With a single long runway and a fresh passenger terminal, it handles business traffic tied to mining and manufacturing, plus growing regional connections toward the DR Congo border.',
    stats: [
      { k: 'Passenger capacity', v: '2M',    sub: 'per year' },
      { k: 'Runway length',      v: '3,500m', sub: 'asphalt' },
      { k: 'Elevation',          v: '1,271m', sub: 'above sea level' },
      { k: 'Opened',             v: '2021',   sub: 'greenfield build' },
    ],
    tags: ['International', 'Copperbelt', 'New build', 'Business'],
    facilities: [
      ['New terminal',    'Contemporary 2021 passenger building'],
      ['Cargo apron',     'Freight handling for mining supply chains'],
      ['Business lounge', 'Quiet space for corporate travellers'],
      ['Car hire',        'On-site rental and parking'],
      ['Fire & rescue',   'Category-rated emergency services'],
      ['Fuel supply',     'Jet-A1 and Avgas available'],
    ],
    airlines: ['Proflight Zambia', 'Zambia Airways'],
    routes: ['LUN', 'SLI', 'MNS'],
    facts: [
      'The airport is named after Simon Mwansa Kapwepwe, a Zambian independence leader and the country\'s first Vice-President.',
      'It sits close to the DR Congo border, making it a strategic node for cross-border Copperbelt trade.',
    ],
  },
  {
    code: 'LVI', icao: 'FLLI', slug: 'harry-mwaanga-nkumbula',
    name: 'Harry Mwaanga Nkumbula International Airport',
    short: 'H.M. Nkumbula Intl',
    city: 'Livingstone', region: 'Southern Province',
    type: 'International · Tourism', typeClass: 'sky',
    hero: 'ph--falls', heroLabel: 'Livingstone — Victoria Falls gateway',
    tagline: 'The tourism gateway to Victoria Falls — one of the Seven Natural Wonders.',
    overview: 'Harry Mwaanga Nkumbula International is the gateway to Mosi-oa-Tunya, the Victoria Falls, just minutes from the terminal. Refurbished to international standard, it welcomes leisure travellers from across the region and beyond, connecting them to one of the natural wonders of the world and Zambia\'s southern safari circuit.',
    stats: [
      { k: 'Passenger capacity', v: '700k',  sub: 'per year' },
      { k: 'Runway length',      v: '2,300m', sub: 'asphalt' },
      { k: 'To Vic Falls',       v: '11km',   sub: 'from terminal' },
      { k: 'Focus',              v: 'Tourism', sub: 'leisure traffic' },
    ],
    tags: ['Tourism', 'Victoria Falls', 'International', 'Leisure'],
    facilities: [
      ['Tourist info',  'Desks for tours, safaris & transfers'],
      ['Curio retail',  'Local craft and souvenir shops'],
      ['Café & bar',    'Relaxed dining for leisure travellers'],
      ['Car hire',      'Self-drive and guided transfer options'],
      ['Immigration',   'KAZA univisa processing'],
      ['Fuel supply',   'Jet-A1 for regional aircraft'],
    ],
    airlines: ['Proflight Zambia', 'Airlink', 'South African Airways'],
    routes: ['LUN', 'JNB'],
    facts: [
      'The airport is named after Harry Mwaanga Nkumbula, a pioneering Zambian nationalist leader.',
      'Victoria Falls — known locally as Mosi-oa-Tunya, "the smoke that thunders" — is just 11 km from the runway.',
    ],
  },
  {
    code: 'MFU', icao: 'FLMF', slug: 'mfuwe',
    name: 'Mfuwe International Airport',
    short: 'Mfuwe Intl',
    city: 'Mfuwe', region: 'Eastern Province',
    type: 'International · Safari', typeClass: 'green',
    hero: 'ph--park', heroLabel: 'Mfuwe — South Luangwa gateway',
    tagline: 'The wild gateway to South Luangwa National Park.',
    overview: 'Mfuwe International is the gateway to the South Luangwa National Park, one of Africa\'s greatest wildlife destinations and the birthplace of the walking safari. The compact terminal handles seasonal safari traffic, with light aircraft and regional turboprops linking guests to lodges across the Luangwa Valley.',
    stats: [
      { k: 'Passenger throughput', v: '120k',  sub: 'per year' },
      { k: 'Runway length',        v: '2,000m', sub: 'asphalt' },
      { k: 'To park gate',         v: '18km',   sub: 'from terminal' },
      { k: 'Focus',                v: 'Safari',  sub: 'eco-tourism' },
    ],
    tags: ['Safari', 'South Luangwa', 'Eco-tourism', 'International'],
    facilities: [
      ['Safari lounge',         'Lodge meet-and-greet and transfers'],
      ['Light aircraft apron',  'Bush charters to valley airstrips'],
      ['Café',                  'Refreshments for arriving guests'],
      ['Curio shop',            'Local crafts from the Luangwa community'],
      ['Fuel point',            'Jet-A1 and Avgas for charters'],
      ['Open-air terminal',     'Relaxed bush-style arrivals'],
    ],
    airlines: ['Proflight Zambia', 'Charter operators'],
    routes: ['LUN'],
    facts: [
      'South Luangwa is widely regarded as the birthplace of the walking safari.',
      'The Luangwa Valley supports one of the highest concentrations of leopard in Africa.',
    ],
  },
];

export const AIRLINES: Airline[] = [
  {
    key: 'proflight', name: 'Proflight Zambia', code: 'P0',
    color: '#2563eb', initials: 'PF',
    founded: '1991', base: 'Lusaka (KKIA)', type: 'Regional & domestic',
    tagline: 'Zambia\'s leading scheduled domestic airline.',
    blurb: 'Founded in 1991, Proflight Zambia is the country\'s largest domestic scheduled carrier, connecting Lusaka with the Copperbelt, the tourism south and remote safari strips, plus regional hops to South Africa.',
    fleetSize: 9, destinations: 12, routesFocus: 'Domestic network + Johannesburg',
    stats: [['Founded','1991'],['Fleet','9 aircraft'],['Destinations','12'],['Hub','Lusaka KKIA']],
    aircraft: ['crj200', 'jetstream41'],
  },
  {
    key: 'zambia', name: 'Zambia Airways', code: 'Q3',
    color: '#16a34a', initials: 'ZM',
    founded: '2021 (relaunch)', base: 'Lusaka (KKIA)', type: 'National flag carrier',
    tagline: 'The relaunched national flag carrier of Zambia.',
    blurb: 'Zambia Airways relaunched in 2021 as the national flag carrier, operating in partnership with Ethiopian Airlines. It flies turboprop and jet equipment from its Lusaka hub, rebuilding domestic links and regional routes across southern and eastern Africa.',
    fleetSize: 4, destinations: 8, routesFocus: 'Domestic + regional Africa',
    stats: [['Relaunched','2021'],['Fleet','4 aircraft'],['Destinations','8'],['Hub','Lusaka KKIA']],
    aircraft: ['dash8q400', 'b737'],
  },
];

export const AIRCRAFT: Record<string, Aircraft> = {
  crj200: {
    name: 'Bombardier CRJ-200', airline: 'proflight', kind: 'Regional jet',
    media: 'ph--aircraft', mediaLabel: 'CRJ-200 in Proflight livery',
    blurb: 'A 50-seat regional jet used on Proflight\'s higher-demand trunk routes and regional services.',
    specs: [['Seats','50'],['Type','Twin jet'],['Range','3,000 km'],['Cruise','785 km/h']],
  },
  jetstream41: {
    name: 'BAe Jetstream 41', airline: 'proflight', kind: 'Turboprop',
    media: 'ph--aircraft', mediaLabel: 'Jetstream 41 turboprop',
    blurb: 'A 29-seat turboprop ideal for shorter domestic sectors and regional airstrips.',
    specs: [['Seats','29'],['Type','Turboprop'],['Range','1,260 km'],['Cruise','550 km/h']],
  },
  dash8q400: {
    name: 'De Havilland Dash 8 Q400', airline: 'zambia', kind: 'Turboprop',
    media: 'ph--aircraft', mediaLabel: 'Dash 8 Q400 in Zambia Airways livery',
    blurb: 'A fast 78-seat turboprop forming the backbone of Zambia Airways\' domestic and regional network.',
    specs: [['Seats','78'],['Type','Turboprop'],['Range','2,040 km'],['Cruise','667 km/h']],
  },
  b737: {
    name: 'Boeing 737-800', airline: 'zambia', kind: 'Narrow-body jet',
    media: 'ph--aircraft', mediaLabel: '737-800 for regional jet routes',
    blurb: 'A narrow-body jet planned for higher-capacity regional and longer-haul African routes.',
    specs: [['Seats','154'],['Type','Twin jet'],['Range','5,400 km'],['Cruise','840 km/h']],
  },
};

export const ROUTES: Route[] = [
  { from: 'LUN', to: 'NLA', airline: 'proflight', dur: '0h 50m', freq: 'Daily',      km:  320, aircraft: 'crj200'      },
  { from: 'LUN', to: 'LVI', airline: 'proflight', dur: '1h 10m', freq: 'Daily',      km:  470, aircraft: 'crj200'      },
  { from: 'LUN', to: 'MFU', airline: 'proflight', dur: '1h 05m', freq: 'Daily',      km:  580, aircraft: 'crj200'      },
  { from: 'LUN', to: 'SLI', airline: 'proflight', dur: '1h 15m', freq: '5× weekly',  km:  610, aircraft: 'jetstream41' },
  { from: 'LUN', to: 'KMZ', airline: 'proflight', dur: '1h 30m', freq: '3× weekly',  km:  740, aircraft: 'jetstream41' },
  { from: 'LUN', to: 'JNB', airline: 'proflight', dur: '1h 50m', freq: '4× weekly',  km: 1100, aircraft: 'crj200'      },
  { from: 'LUN', to: 'NLA', airline: 'zambia',    dur: '0h 50m', freq: 'Daily',      km:  320, aircraft: 'dash8q400'   },
  { from: 'NLA', to: 'SLI', airline: 'zambia',    dur: '0h 45m', freq: '3× weekly',  km:  280, aircraft: 'dash8q400'   },
  { from: 'LUN', to: 'CIP', airline: 'zambia',    dur: '1h 20m', freq: '4× weekly',  km:  560, aircraft: 'dash8q400'   },
  { from: 'LUN', to: 'MNS', airline: 'zambia',    dur: '1h 25m', freq: '3× weekly',  km:  620, aircraft: 'dash8q400'   },
];

export const CAREERS: Career[] = [
  {
    slug: 'pilot', title: 'Commercial Pilot', icon: 'plane', tone: 'blue',
    blurb: 'Fly Zambia\'s skies — from regional turboprops to international jets — after earning your licences and type ratings.',
    meta: [['Entry','CPL / ATPL'],['Demand','High']],
    path: ['Grade 12 with maths & physics','Private Pilot Licence (PPL)','Commercial Pilot Licence (CPL)','Type rating & airline cadet programme'],
    duration: '3–5 years',
  },
  {
    slug: 'engineer', title: 'Aircraft Maintenance Engineer', icon: 'wrench', tone: 'blue',
    blurb: 'Keep aircraft airworthy. Licensed engineers inspect, repair and certify everything from turboprops to jets.',
    meta: [['Entry','AME licence'],['Demand','High']],
    path: ['Grade 12 with sciences','Aircraft maintenance diploma (ZASTI)','On-the-job apprenticeship','Category licence & type training'],
    duration: '3–4 years',
  },
  {
    slug: 'atc', title: 'Air Traffic Controller', icon: 'tower', tone: 'green',
    blurb: 'Direct aircraft safely through Zambian airspace from control towers and area control centres.',
    meta: [['Entry','ATC rating'],['Demand','Steady']],
    path: ['Grade 12 with maths & English','ATC foundation course','Simulator & rating training','On-site validation & licensing'],
    duration: '2–3 years',
  },
  {
    slug: 'cabin-crew', title: 'Cabin Crew', icon: 'crew', tone: 'blue',
    blurb: 'Be the face of Zambian aviation — delivering safety and hospitality on every flight.',
    meta: [['Entry','Crew certificate'],['Demand','Growing']],
    path: ['Grade 12 certificate','Cabin crew training course','Safety & emergency procedures','Airline induction & line flying'],
    duration: '3–6 months',
  },
  {
    slug: 'ground-ops', title: 'Ground Operations', icon: 'ground', tone: 'green',
    blurb: 'Run the turnaround — ramp handling, baggage, dispatch and turnaround coordination that keeps flights on time.',
    meta: [['Entry','Diploma / cert'],['Demand','Steady']],
    path: ['Grade 12 certificate','Ground handling certificate','Ramp safety & equipment training','Dispatch & operations roles'],
    duration: '6–12 months',
  },
  {
    slug: 'data-ops', title: 'Aviation Data & Operations', icon: 'data', tone: 'blue',
    blurb: 'Optimise schedules, fuel, fleets and routes using data — the fast-growing analytical side of aviation.',
    meta: [['Entry','Degree / cert'],['Demand','Rising']],
    path: ['Grade 12 with maths','Degree in data / operations','Aviation systems training','Operations control & analytics roles'],
    duration: '2–4 years',
  },
];

export const SCHOOLS: School[] = [
  {
    name: 'Zambia Air Services Training Institute (ZASTI)', city: 'Lusaka', tag: 'Flagship',
    programs: ['Aircraft maintenance','Air traffic services','Aeronautical telecoms','Ground operations'],
  },
  {
    name: 'Zambia Civil Aviation Authority — Training', city: 'Lusaka', tag: 'Regulator',
    programs: ['Safety oversight','Licensing pathways','Continuing education'],
  },
];

export const STATS: StatItem[] = [
  { k: 'International airports',      v: 4, suffix: '',  icon: 'airport', tone: 'blue',  trend: 'Lusaka · Ndola · Livingstone · Mfuwe' },
  { k: 'Domestic airports & strips',  v: 8, suffix: '+', icon: 'pin',     tone: 'green', trend: 'Spanning all 9 provinces' },
  { k: 'National carriers',           v: 2, suffix: '',  icon: 'plane',   tone: 'blue',  trend: 'Proflight Zambia · Zambia Airways' },
  { k: 'Annual passenger capacity',   v: 6, suffix: 'M', icon: 'users',   tone: 'blue',  trend: 'Post-2021 terminal expansion' },
];
