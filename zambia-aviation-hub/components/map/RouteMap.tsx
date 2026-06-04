'use client';

import { useRef, useState, useCallback, type ReactElement } from 'react';
import { CITIES, ROUTES } from '@/data';
import { proj, arcPath, MAP_CONFIG, AIRLINE_COLORS } from '@/lib/mapUtils';

interface RouteMapProps {
  filter?: 'all' | 'proflight' | 'zambia';
  allNodes?: boolean;
  compact?: boolean;
  onNode?: (code: string) => void;
}

interface TooltipState {
  visible: boolean;
  x: number;
  y: number;
  city: string;
  code: string;
  routes: number;
}

export default function RouteMap({ filter = 'all', allNodes = false, onNode }: RouteMapProps) {
  const wrapRef = useRef<HTMLDivElement>(null);
  const [tooltip, setTooltip] = useState<TooltipState>({ visible: false, x: 0, y: 0, city: '', code: '', routes: 0 });
  const [hoveredCode, setHoveredCode] = useState<string | null>(null);

  const routes = ROUTES.filter(r => filter === 'all' || r.airline === filter);
  const { W, H } = MAP_CONFIG;

  const nodeCodes = new Set<string>(['LUN']);
  routes.forEach(r => { nodeCodes.add(r.from); nodeCodes.add(r.to); });
  if (allNodes) Object.keys(CITIES).forEach(c => nodeCodes.add(c));

  // Grid lines
  const gridLines: ReactElement[] = [];
  for (let gx = 0; gx <= W; gx += 60) {
    gridLines.push(<line key={`gx${gx}`} x1={gx} y1={0} x2={gx} y2={H} />);
  }
  for (let gy = 0; gy <= H; gy += 60) {
    gridLines.push(<line key={`gy${gy}`} x1={0} y1={gy} x2={W} y2={gy} />);
  }

  const lunP = proj('LUN');
  const lviP = proj('LVI');
  const mfuP = proj('MFU');
  const nlaP = proj('NLA');

  const handleNodeEnter = useCallback((code: string, e: React.MouseEvent<SVGGElement>) => {
    if (!wrapRef.current) return;
    const c = CITIES[code];
    const rcount = ROUTES.filter(r => r.from === code || r.to === code).length;
    const rect = (e.currentTarget as SVGGElement).getBoundingClientRect();
    const wrapRect = wrapRef.current.getBoundingClientRect();
    setHoveredCode(code);
    setTooltip({
      visible: true,
      x: rect.left - wrapRect.left + rect.width / 2 - 70,
      y: rect.top - wrapRect.top - 64,
      city: c.city,
      code,
      routes: rcount,
    });
  }, []);

  const handleNodeLeave = useCallback(() => {
    setHoveredCode(null);
    setTooltip(t => ({ ...t, visible: false }));
  }, []);

  return (
    <div ref={wrapRef} style={{ position: 'relative', width: '100%' }}>
      <svg
        className="map-svg"
        viewBox={`0 0 ${W} ${H}`}
        preserveAspectRatio="xMidYMid meet"
      >
        {/* Background */}
        <defs>
          <linearGradient id="mapBg" x1="0" y1="0" x2="0" y2="1">
            <stop offset="0%" stopColor="#f8fbff" />
            <stop offset="100%" stopColor="#f0f6ff" />
          </linearGradient>
          <filter id="blobBlur">
            <feGaussianBlur stdDeviation="18" />
          </filter>
        </defs>
        <rect width={W} height={H} fill="url(#mapBg)" />

        {/* Grid */}
        <g className="map-grid">{gridLines}</g>

        {/* Terrain blobs — more visible */}
        <g filter="url(#blobBlur)">
          <ellipse cx={lunP.x} cy={lunP.y - 10} rx={200} ry={160} fill="rgba(37,99,235,0.09)" />
          <ellipse cx={lviP.x + 40} cy={lviP.y} rx={130} ry={100} fill="rgba(22,163,74,0.09)" />
          <ellipse cx={mfuP.x} cy={mfuP.y} rx={100} ry={90} fill="rgba(14,165,233,0.09)" />
          <ellipse cx={nlaP.x} cy={nlaP.y} rx={90}  ry={80} fill="rgba(37,99,235,0.07)" />
        </g>

        {/* Routes / arcs */}
        <g className="arcs">
          {routes.map((r, i) => {
            const a = proj(r.from);
            const b = proj(r.to);
            const col = AIRLINE_COLORS[r.airline];
            const lift = (a.regional || b.regional) ? 0.10 : 0.22;
            const d = arcPath(a, b, lift);
            const isHovered = hoveredCode === r.from || hoveredCode === r.to;
            return (
              <path
                key={`${r.from}-${r.to}-${r.airline}-${i}`}
                className="arc"
                d={d}
                stroke={col}
                strokeWidth={isHovered ? 3 : 2.2}
                opacity={isHovered ? 0.9 : 0.58}
                style={{
                  strokeDasharray: '7 9',
                  animation: `dash-fly ${2.6 + (i % 4) * 0.4}s linear infinite`,
                  strokeDashoffset: (i * 7) % 16,
                  transition: 'opacity .2s, stroke-width .2s',
                }}
              />
            );
          })}
        </g>

        {/* Nodes */}
        <g className="nodes">
          {[...nodeCodes].map(code => {
            const p = proj(code);
            const c = CITIES[code];
            const isHub = code === 'LUN';
            const isHovered = hoveredCode === code;
            const baseR = isHub ? 9 : 6.5;
            const r = isHovered ? baseR + 2.5 : baseR;
            const fill = isHub ? '#2563eb' : (p.regional ? '#5a6b8c' : '#0c1a3a');
            const labelDy = p.regional ? 22 : (p.y < 80 ? 22 : -16);

            return (
              <g
                key={code}
                className="node-g"
                onMouseEnter={(e) => handleNodeEnter(code, e)}
                onMouseLeave={handleNodeLeave}
                onClick={() => onNode?.(code)}
                style={{ cursor: onNode || true ? 'pointer' : 'default' }}
              >
                {/* Hover ring */}
                {isHovered && (
                  <circle cx={p.x} cy={p.y} r={r + 8} fill={fill} opacity={0.12} />
                )}
                {/* Hub pulse ring */}
                {isHub && (
                  <circle cx={p.x} cy={p.y} r={17} fill="none" stroke="#2563eb" strokeWidth={2} opacity={0.25}>
                    <animate attributeName="r" values="13;23;13" dur="2.8s" repeatCount="indefinite" />
                    <animate attributeName="opacity" values="0.4;0;0.4" dur="2.8s" repeatCount="indefinite" />
                  </circle>
                )}
                {/* Node dot */}
                <circle
                  className="node-dot"
                  cx={p.x} cy={p.y} r={r}
                  fill={fill} stroke="#fff" strokeWidth={2.5}
                  style={{ transition: 'r .2s' }}
                />
                {/* City label */}
                <text
                  className="node-label"
                  x={p.x}
                  y={p.y + labelDy}
                  textAnchor="middle"
                  style={{ fontWeight: isHub ? 800 : 600, fontSize: isHub ? 14 : 12 }}
                >
                  {c.city}{p.regional ? ' ↗' : ''}
                </text>
                {/* IATA code */}
                <text className="node-code" x={p.x} y={p.y + labelDy + 14} textAnchor="middle">
                  {code}
                </text>
                {/* Hit target */}
                <circle cx={p.x} cy={p.y} r={24} fill="transparent" />
              </g>
            );
          })}
        </g>
      </svg>

      {/* Tooltip */}
      <div
        className={`map-tip${tooltip.visible ? ' visible' : ''}`}
        style={{ left: tooltip.x, top: tooltip.y, pointerEvents: 'none' }}
      >
        <span className="map-tip-city">{tooltip.city}</span>
        <span className="map-tip-sub">
          {tooltip.code} · {tooltip.routes} route{tooltip.routes !== 1 ? 's' : ''}
        </span>
      </div>

      <style>{`
        @keyframes dash-fly { to { stroke-dashoffset: 0; } }
      `}</style>
    </div>
  );
}
