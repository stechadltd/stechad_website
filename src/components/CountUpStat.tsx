import React, { useEffect, useRef, useState } from 'react';

interface CountUpStatProps {
  value: number;
  suffix?: string;
  label: string;
  className?: string;
  valueClassName?: string;
  labelClassName?: string;
}

export const CountUpStat: React.FC<CountUpStatProps> = ({
  value,
  suffix = '',
  label,
  className = '',
  valueClassName = 'text-3xl font-bold text-[#16181D]',
  labelClassName = 'text-xs text-slate-600',
}) => {
  const ref = useRef<HTMLDivElement | null>(null);
  const [display, setDisplay] = useState(value);
  const hasAnimatedRef = useRef(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      setDisplay(value);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        if (entries[0]?.isIntersecting && !hasAnimatedRef.current) {
          hasAnimatedRef.current = true;
          const start = performance.now();
          const duration = 1200;
          const step = (now: number) => {
            const p = Math.min((now - start) / duration, 1);
            const eased = 1 - Math.pow(1 - p, 3);
            setDisplay(Math.round(value * eased));
            if (p < 1) requestAnimationFrame(step);
          };
          requestAnimationFrame(step);
          observer.disconnect();
        }
      },
      { threshold: 0.2 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [value]);

  return (
    <div ref={ref} className={className}>
      <div className={`font-display tabular-nums ${valueClassName}`}>
        {display.toLocaleString('en-US')}
        {suffix}
      </div>
      <div className={`mt-1 ${labelClassName}`}>{label}</div>
    </div>
  );
};
