interface PlaceholderMediaProps {
  theme: string;
  label: string;
  style?: React.CSSProperties;
  className?: string;
  children?: React.ReactNode;
}

const THEME_GRADIENTS: Record<string, string> = {
  'ph--terminal': 'linear-gradient(150deg, #e7edf6 0%, #dde6f3 60%, #cdd9ec 100%)',
  'ph--runway':   'linear-gradient(115deg, #cdd9ec 0%, #e6edf6 50%, #dbe6f4 100%)',
  'ph--aircraft': 'linear-gradient(135deg, #d4e6fb 0%, #eef4fc 60%, #e7eefa 100%)',
  'ph--park':     'linear-gradient(150deg, #cfeede 0%, #e5f4ec 55%, #eef4fc 100%)',
  'ph--falls':    'linear-gradient(160deg, #cfe6f7 0%, #d8eee4 70%, #eaf5ef 100%)',
  'ph--sky':      'linear-gradient(170deg, #bfe0fb 0%, #e4f1fc 55%, #f3f8fe 100%)',
};

function TerminalIllustration() {
  return (
    <svg viewBox="0 0 400 240" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}>
      {/* Sky gradient top */}
      <rect width="400" height="140" fill="url(#termSky)" />
      {/* Ground */}
      <rect y="160" width="400" height="80" fill="rgba(180,196,220,0.25)" />
      {/* Terminal building */}
      <rect x="60" y="80" width="280" height="80" rx="4" fill="rgba(255,255,255,0.45)" />
      <rect x="60" y="80" width="280" height="80" rx="4" stroke="rgba(37,99,235,0.15)" strokeWidth="1" />
      {/* Glass panels */}
      {[80,120,160,200,240,280,300].map((x, i) => (
        <rect key={i} x={x} y="88" width="28" height="50" rx="2" fill="rgba(37,99,235,0.08)" stroke="rgba(37,99,235,0.12)" strokeWidth="0.8" />
      ))}
      {/* Roof accent */}
      <rect x="50" y="75" width="300" height="8" rx="3" fill="rgba(37,99,235,0.18)" />
      {/* Control tower */}
      <rect x="185" y="40" width="30" height="42" rx="2" fill="rgba(255,255,255,0.5)" stroke="rgba(37,99,235,0.15)" strokeWidth="1" />
      <rect x="180" y="35" width="40" height="10" rx="4" fill="rgba(37,99,235,0.2)" />
      {/* Runway strip */}
      <rect x="0" y="175" width="400" height="16" fill="rgba(140,160,190,0.3)" />
      {[20,60,100,140,180,220,260,300,340,380].map((x, i) => (
        <rect key={i} x={x} y="181" width="20" height="4" rx="1" fill="rgba(255,255,255,0.5)" />
      ))}
      {/* Jetbridge */}
      <path d="M180 160 L155 175" stroke="rgba(37,99,235,0.2)" strokeWidth="3" strokeLinecap="round" />
      <path d="M220 160 L245 175" stroke="rgba(37,99,235,0.2)" strokeWidth="3" strokeLinecap="round" />
      {/* Subtle highlight */}
      <ellipse cx="200" cy="90" rx="150" ry="40" fill="rgba(255,255,255,0.15)" />
      <defs>
        <linearGradient id="termSky" x1="0" y1="0" x2="0" y2="140" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="rgba(219,231,248,0.4)" />
          <stop offset="100%" stopColor="rgba(255,255,255,0)" />
        </linearGradient>
      </defs>
    </svg>
  );
}

function RunwayIllustration() {
  return (
    <svg viewBox="0 0 400 240" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}>
      {/* Sky */}
      <rect width="400" height="150" fill="url(#runSky)" />
      {/* Horizon line */}
      <line x1="0" y1="150" x2="400" y2="150" stroke="rgba(180,200,220,0.4)" strokeWidth="1" />
      {/* Terrain */}
      <path d="M0 150 Q100 130 200 145 Q300 155 400 140 L400 240 L0 240Z" fill="rgba(180,210,190,0.2)" />
      {/* Runway surface */}
      <path d="M120 240 L160 120 L240 120 L280 240Z" fill="rgba(160,175,200,0.35)" />
      <path d="M120 240 L160 120 L240 120 L280 240Z" stroke="rgba(37,99,235,0.1)" strokeWidth="1" />
      {/* Runway centerline */}
      {[130,145,160,175,190,205,220].map((y, i) => (
        <line key={i} x1="198" y1={y} x2="202" y2={y + 10} stroke="rgba(255,255,255,0.6)" strokeWidth="2" strokeLinecap="round" />
      ))}
      {/* Edge lights */}
      {[0,1,2,3,4,5,6,7].map((i) => (
        <circle key={i} cx={165 + i * 10} cy={120 + i * 15} r="2" fill="rgba(255,220,80,0.6)" />
      ))}
      {[0,1,2,3,4,5,6,7].map((i) => (
        <circle key={i} cx={235 - i * 10} cy={120 + i * 15} r="2" fill="rgba(255,220,80,0.6)" />
      ))}
      {/* Aircraft silhouette at top */}
      <path d="M195 90 L210 95 L215 93 L210 91 L198 86 L182 91 L177 93 L182 95 Z" fill="rgba(37,99,235,0.25)" />
      <path d="M200 86 L200 100" stroke="rgba(37,99,235,0.2)" strokeWidth="1.5" />
      <defs>
        <linearGradient id="runSky" x1="0" y1="0" x2="0" y2="150" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="rgba(180,210,245,0.5)" />
          <stop offset="100%" stopColor="rgba(220,235,248,0.2)" />
        </linearGradient>
      </defs>
    </svg>
  );
}

function AircraftIllustration() {
  return (
    <svg viewBox="0 0 400 240" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}>
      {/* Sky layers */}
      <rect width="400" height="240" fill="url(#acSky)" />
      {/* Clouds */}
      <ellipse cx="80" cy="60" rx="55" ry="22" fill="rgba(255,255,255,0.4)" />
      <ellipse cx="50" cy="65" rx="35" ry="18" fill="rgba(255,255,255,0.3)" />
      <ellipse cx="320" cy="45" rx="45" ry="18" fill="rgba(255,255,255,0.35)" />
      <ellipse cx="350" cy="50" rx="30" ry="14" fill="rgba(255,255,255,0.25)" />
      {/* Aircraft body */}
      <path d="M100 120 Q200 105 300 120 Q310 122 314 125 Q310 128 300 130 Q200 145 100 130 Z" fill="rgba(255,255,255,0.7)" stroke="rgba(37,99,235,0.2)" strokeWidth="1" />
      {/* Wings */}
      <path d="M190 120 L140 150 L165 155 L210 130Z" fill="rgba(37,99,235,0.2)" stroke="rgba(37,99,235,0.15)" strokeWidth="0.5" />
      <path d="M210 120 L260 150 L235 155 L190 130Z" fill="rgba(37,99,235,0.2)" stroke="rgba(37,99,235,0.15)" strokeWidth="0.5" />
      {/* Windows */}
      {[145,160,175,190,205,220,235,250,265].map((x, i) => (
        <ellipse key={i} cx={x} cy={120} rx="5" ry="4" fill="rgba(37,99,235,0.15)" />
      ))}
      {/* Engines */}
      <ellipse cx="168" cy="148" rx="10" ry="5" fill="rgba(37,99,235,0.25)" />
      <ellipse cx="232" cy="148" rx="10" ry="5" fill="rgba(37,99,235,0.25)" />
      {/* Tail */}
      <path d="M296 125 L308 100 L318 106 L306 128Z" fill="rgba(37,99,235,0.18)" />
      {/* Horizon glow */}
      <ellipse cx="200" cy="200" rx="200" ry="50" fill="rgba(255,255,255,0.12)" />
      <defs>
        <linearGradient id="acSky" x1="0" y1="0" x2="0" y2="240" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="rgba(186,218,245,0.6)" />
          <stop offset="60%" stopColor="rgba(212,232,250,0.3)" />
          <stop offset="100%" stopColor="rgba(231,240,250,0.1)" />
        </linearGradient>
      </defs>
    </svg>
  );
}

function ParkIllustration() {
  return (
    <svg viewBox="0 0 400 240" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}>
      <rect width="400" height="240" fill="url(#parkSky)" />
      {/* Sun */}
      <circle cx="340" cy="50" r="28" fill="rgba(255,210,80,0.25)" />
      <circle cx="340" cy="50" r="18" fill="rgba(255,220,100,0.3)" />
      {/* Hills */}
      <path d="M0 180 Q80 130 160 165 Q240 200 320 145 Q360 120 400 155 L400 240 L0 240Z" fill="rgba(134,190,140,0.3)" />
      <path d="M0 200 Q60 175 120 185 Q180 195 240 170 Q300 148 360 178 Q380 188 400 180 L400 240 L0 240Z" fill="rgba(100,175,120,0.25)" />
      {/* Trees */}
      {[40, 90, 150, 220, 290, 340].map((x, i) => (
        <g key={i} transform={`translate(${x}, ${140 + (i % 3) * 10})`}>
          <rect x="-2" y="18" width="4" height="14" rx="1" fill="rgba(100,130,80,0.3)" />
          <ellipse cx="0" cy="12" rx="12" ry="16" fill="rgba(80,160,90,0.28)" />
          <ellipse cx="0" cy="6" rx="8" ry="10" fill="rgba(90,175,100,0.25)" />
        </g>
      ))}
      {/* River */}
      <path d="M0 210 Q100 195 200 205 Q300 215 400 200" stroke="rgba(37,150,200,0.2)" strokeWidth="8" fill="none" />
      {/* Light rays */}
      <ellipse cx="200" cy="100" rx="180" ry="60" fill="rgba(255,255,255,0.08)" />
      <defs>
        <linearGradient id="parkSky" x1="0" y1="0" x2="0" y2="240" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="rgba(180,225,200,0.5)" />
          <stop offset="55%" stopColor="rgba(210,240,220,0.25)" />
          <stop offset="100%" stopColor="rgba(230,248,235,0.1)" />
        </linearGradient>
      </defs>
    </svg>
  );
}

function FallsIllustration() {
  return (
    <svg viewBox="0 0 400 240" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}>
      <rect width="400" height="240" fill="url(#fallSky)" />
      {/* Mist cloud */}
      <ellipse cx="200" cy="155" rx="140" ry="55" fill="rgba(255,255,255,0.35)" />
      <ellipse cx="200" cy="145" rx="100" ry="40" fill="rgba(255,255,255,0.3)" />
      {/* Gorge walls */}
      <path d="M0 80 L0 240 L130 240 L130 100 Q145 80 160 95 L160 240 L240 240 L240 95 Q255 80 270 100 L270 240 L400 240 L400 80Z" fill="rgba(100,130,110,0.25)" />
      {/* Waterfall streams */}
      {[140,160,180,200,220,240,260].map((x, i) => (
        <path key={i} d={`M${x} 80 Q${x + (i % 3 - 1) * 4} ${150} ${x + (i % 2) * 3} 200`}
          stroke="rgba(37,150,200,0.25)" strokeWidth={3 + (i % 3)} fill="none" strokeLinecap="round" />
      ))}
      {/* Rainbow arc */}
      <path d="M100 180 Q200 100 300 180" stroke="rgba(150,100,200,0.12)" strokeWidth="8" fill="none" />
      <path d="M110 185 Q200 110 290 185" stroke="rgba(37,150,200,0.1)" strokeWidth="6" fill="none" />
      {/* Spray particles */}
      {[155,170,185,200,215,230,245].map((x, i) => (
        <circle key={i} cx={x} cy={145 + (i % 4) * 5} r={2 + i % 3} fill="rgba(255,255,255,0.4)" />
      ))}
      <defs>
        <linearGradient id="fallSky" x1="0" y1="0" x2="0" y2="240" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="rgba(180,218,238,0.6)" />
          <stop offset="60%" stopColor="rgba(195,228,218,0.3)" />
          <stop offset="100%" stopColor="rgba(220,240,232,0.1)" />
        </linearGradient>
      </defs>
    </svg>
  );
}

function SkyIllustration() {
  return (
    <svg viewBox="0 0 400 240" fill="none" xmlns="http://www.w3.org/2000/svg" style={{ position: 'absolute', inset: 0, width: '100%', height: '100%' }}>
      <rect width="400" height="240" fill="url(#skySky)" />
      <ellipse cx="80" cy="70" rx="70" ry="28" fill="rgba(255,255,255,0.45)" />
      <ellipse cx="45" cy="75" rx="45" ry="22" fill="rgba(255,255,255,0.35)" />
      <ellipse cx="300" cy="50" rx="80" ry="30" fill="rgba(255,255,255,0.4)" />
      <ellipse cx="350" cy="55" rx="50" ry="22" fill="rgba(255,255,255,0.3)" />
      <ellipse cx="200" cy="130" rx="55" ry="20" fill="rgba(255,255,255,0.3)" />
      <defs>
        <linearGradient id="skySky" x1="0" y1="0" x2="0" y2="240" gradientUnits="userSpaceOnUse">
          <stop offset="0%" stopColor="rgba(150,200,240,0.6)" />
          <stop offset="100%" stopColor="rgba(210,235,250,0.3)" />
        </linearGradient>
      </defs>
    </svg>
  );
}

const ILLUSTRATIONS: Record<string, () => React.ReactElement> = {
  'ph--terminal': TerminalIllustration,
  'ph--runway':   RunwayIllustration,
  'ph--aircraft': AircraftIllustration,
  'ph--park':     ParkIllustration,
  'ph--falls':    FallsIllustration,
  'ph--sky':      SkyIllustration,
};

export default function PlaceholderMedia({ theme, label, style, className, children }: PlaceholderMediaProps) {
  const gradient = THEME_GRADIENTS[theme] || THEME_GRADIENTS['ph--terminal'];
  const Illustration = ILLUSTRATIONS[theme];

  return (
    <div
      className={className}
      style={{
        position: 'relative',
        overflow: 'hidden',
        background: gradient,
        isolation: 'isolate',
        ...style,
      }}
    >
      {/* Atmospheric overlay */}
      <div style={{
        position: 'absolute', inset: 0, zIndex: 1,
        background: 'radial-gradient(120% 80% at 78% 12%, rgba(255,255,255,0.7), transparent 55%), radial-gradient(90% 70% at 18% 95%, rgba(37,99,235,0.10), transparent 60%)',
        pointerEvents: 'none',
      }} />

      {/* SVG Illustration */}
      {Illustration && (
        <div style={{ position: 'absolute', inset: 0, zIndex: 2, opacity: 0.9, pointerEvents: 'none' }}>
          <Illustration />
        </div>
      )}

      {/* Label chip */}
      <div style={{
        position: 'absolute', left: 14, bottom: 13, zIndex: 4,
        fontFamily: "'JetBrains Mono', monospace",
        fontSize: 11, fontWeight: 500, letterSpacing: '.03em',
        color: '#44567a',
        background: 'rgba(255,255,255,0.82)',
        backdropFilter: 'blur(4px)',
        padding: '5px 10px', borderRadius: 999,
        display: 'inline-flex', alignItems: 'center', gap: 6,
        boxShadow: '0 1px 2px rgba(12,26,58,.06)',
      }}>
        ✈ {label}
      </div>

      {/* Slot for absolute-positioned children (type badge, code badge, etc.) */}
      {children}
    </div>
  );
}
