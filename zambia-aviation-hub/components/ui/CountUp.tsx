'use client';

import { useEffect, useRef, useState } from 'react';

interface CountUpProps {
  value: number;
  suffix?: string;
  className?: string;
  style?: React.CSSProperties;
}

export default function CountUp({ value, suffix = '', className, style }: CountUpProps) {
  const ref       = useRef<HTMLSpanElement>(null);
  const animated  = useRef(false);
  /* Start at the final value on SSR so there is no layout shift;
     the animation overrides it on the client once the element scrolls in. */
  const [display, setDisplay] = useState<string>(
    Number.isInteger(value) ? `${value}${suffix}` : `${value.toFixed(1)}${suffix}`
  );

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    /* Reset display to 0 before we observe — avoids flash of final value
       on mount before the animation kicks in on initial viewport items. */
    const isInt = Number.isInteger(value);
    setDisplay(`0${suffix}`);

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && !animated.current) {
          animated.current = true;
          const dur = 1200;
          const start = performance.now();

          const tick = (now: number) => {
            const p = Math.min(1, (now - start) / dur);
            const eased = 1 - Math.pow(1 - p, 3);
            const val = value * eased;
            setDisplay((isInt ? Math.round(val) : val.toFixed(1)) + suffix);
            if (p < 1) requestAnimationFrame(tick);
          };

          requestAnimationFrame(tick);
          observer.unobserve(el);
        }
      },
      { threshold: 0.4, rootMargin: '0px 0px -20px 0px' }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [value, suffix]);

  return (
    <span ref={ref} className={className} style={style}>
      {display}
    </span>
  );
}
