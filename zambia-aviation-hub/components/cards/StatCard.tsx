import { Icon } from '@/components/ui/Icons';
import CountUp from '@/components/ui/CountUp';
import Reveal from '@/components/ui/Reveal';
import type { StatItem } from '@/types';

interface Props {
  stat: StatItem;
  delay?: 0 | 1 | 2 | 3 | 4;
}

export default function StatCard({ stat, delay = 0 }: Props) {
  const isGreen = stat.tone === 'green';
  return (
    <Reveal delay={delay}>
      <div className="stat-card">
        {/* Decorative corner orb — behind all content */}
        <div
          style={{
            position: 'absolute', right: -20, top: -20,
            width: 90, height: 90, borderRadius: '50%',
            background: isGreen ? 'var(--green-50)' : 'var(--blue-50)',
            opacity: 0.6, zIndex: 0, pointerEvents: 'none',
          }}
        />

        {/* Icon */}
        <div
          className={`ic${isGreen ? ' green' : ''}`}
          style={{ position: 'relative', zIndex: 1 }}
        >
          <Icon name={stat.icon} />
        </div>

        {/* Animated number */}
        <CountUp
          value={stat.v}
          suffix={stat.suffix}
          className="stat-value"
          style={{ fontSize: 40, display: 'block', position: 'relative', zIndex: 1, marginTop: 4 }}
        />

        {/* Label */}
        <div className="stat-label" style={{ position: 'relative', zIndex: 1 }}>
          {stat.k}
        </div>

        {/* Trend sub-label */}
        {stat.trend && (
          <div style={{
            position: 'relative', zIndex: 1,
            marginTop: 8, fontSize: 11.5, color: 'var(--faint)',
            fontFamily: "'JetBrains Mono', monospace",
            letterSpacing: '.02em', lineHeight: 1.4,
          }}>
            {stat.trend}
          </div>
        )}

        {/* Subtle bottom accent line */}
        <div
          style={{
            position: 'absolute', bottom: 0, left: 26, right: 26,
            height: 2, borderRadius: '1px 1px 0 0',
            background: isGreen
              ? 'linear-gradient(90deg, var(--green), transparent)'
              : 'linear-gradient(90deg, var(--blue), transparent)',
            opacity: 0.18, zIndex: 0,
          }}
        />
      </div>
    </Reveal>
  );
}
