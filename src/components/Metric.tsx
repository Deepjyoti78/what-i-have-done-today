import type { ReactNode } from 'react';

interface MetricProps {
  icon: ReactNode;
  label: string;
  value: string;
}

export default function Metric({ icon, label, value }: MetricProps) {
  return (
    <div className="flex items-center gap-3">
      <div
        className="w-8 h-8 rounded-full flex items-center justify-center flex-shrink-0 border-[1.5px]"
        style={{
          borderColor: 'var(--color-burgundy)',
          color: 'var(--color-burgundy)',
          backgroundColor: 'transparent',
        }}
      >
        {icon}
      </div>
      <div>
        <p
          className="text-[10px] font-bold tracking-[0.1em] uppercase mb-0.5"
          style={{ color: 'var(--color-text-dark)' }}
        >
          {label}
        </p>
        <p
          className="text-sm font-medium"
          style={{ color: 'var(--color-text-dark)', fontFamily: 'var(--font-serif)' }}
        >
          {value}
        </p>
      </div>
    </div>
  );
}
