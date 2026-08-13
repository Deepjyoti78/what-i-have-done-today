import type { HabitCategory } from '../types';

// Title-case display labels
const categoryLabels: Record<HabitCategory, string> = {
  DSA:    'DSA',
  BUILD:  'Build',
  BODY:   'Body',
  PEOPLE: 'People',
};

interface HabitCardProps {
  number: string;
  category: HabitCategory;
  value: string;
  streak: number;
  weekDots: boolean[];
  onUpdate: (value: string) => void;
  disableEdit?: boolean;
}

export default function HabitCard({
  number,
  category,
  streak,
  weekDots,
  disableEdit = false,
}: HabitCardProps) {

  return (
    <div
      className="flex flex-col h-full relative overflow-hidden group"
      style={{
        padding: '28px 24px 22px',
        minHeight: '200px',
        borderRadius: '12px',
        border: '1px solid #E8E0D4',
        backgroundColor: '#FDFAF5',
        boxShadow: '0 1px 3px rgba(47,39,35,0.06)',
        cursor: disableEdit ? 'pointer' : 'default',
        transition: 'box-shadow 0.2s, border-color 0.2s',
      }}
      onMouseEnter={(e) => {
        (e.currentTarget as HTMLDivElement).style.boxShadow = '0 4px 16px rgba(47,39,35,0.1)';
        (e.currentTarget as HTMLDivElement).style.borderColor = 'rgba(122,30,30,0.2)';
      }}
      onMouseLeave={(e) => {
        (e.currentTarget as HTMLDivElement).style.boxShadow = '0 1px 3px rgba(47,39,35,0.06)';
        (e.currentTarget as HTMLDivElement).style.borderColor = '#E8E0D4';
      }}
    >
      {/* Inline SVG grain texture */}
      <svg
        aria-hidden="true"
        style={{
          position: 'absolute',
          inset: 0,
          width: '100%',
          height: '100%',
          pointerEvents: 'none',
          zIndex: 0,
          opacity: 0.05,
          borderRadius: 'inherit',
        }}
        xmlns="http://www.w3.org/2000/svg"
      >
        <filter id={`grain-${category}`}>
          <feTurbulence type="fractalNoise" baseFrequency="0.72" numOctaves="4" stitchTiles="stitch" />
          <feColorMatrix type="saturate" values="0" />
        </filter>
        <rect width="100%" height="100%" filter={`url(#grain-${category})`} />
      </svg>

      {/* Content layer above grain */}
      <div style={{ position: 'relative', zIndex: 1, display: 'flex', flexDirection: 'column', height: '100%' }}>

        {/* ── Number ── centered, burgundy */}
        <p
          style={{
            textAlign: 'center',
            fontSize: '11px',
            fontWeight: 700,
            letterSpacing: '0.1em',
            color: 'var(--color-burgundy)',
            marginBottom: '14px',
            fontFamily: 'var(--font-sans)',
          }}
        >
          {number}
        </p>

        {/* ── Category name ── large, centered, Cormorant Garamond */}
        <div style={{ flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <p
            style={{
              fontFamily: 'var(--font-display)',
              fontSize: '2.2rem',
              fontWeight: 400,
              color: 'var(--color-text-dark)',
              letterSpacing: '-0.01em',
              lineHeight: 1,
              textAlign: 'center',
            }}
          >
            {categoryLabels[category]}
          </p>
        </div>

        {/* ── Bottom: flame + streak + dots ── */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '10px',
            marginTop: '20px',
          }}
        >
          {/* Flame icon */}
          <svg
            width="14"
            height="14"
            viewBox="0 0 24 24"
            fill="none"
            stroke="var(--color-burgundy)"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            style={{ flexShrink: 0, opacity: 0.75 }}
          >
            <path d="M12 2c0 0-5 4.5-5 10a5 5 0 0 0 10 0c0-2.5-1.5-4.5-3-6 0 2-1.5 3-1.5 3S12 7 12 2z" />
          </svg>

          {/* Streak text */}
          <span
            style={{
              fontSize: '11px',
              fontWeight: 500,
              color: 'var(--color-text-muted)',
              whiteSpace: 'nowrap',
              fontFamily: 'var(--font-sans)',
            }}
          >
            {streak} day{streak !== 1 ? 's' : ''} streak
          </span>

          {/* Spacer */}
          <div style={{ flex: 1 }} />

          {/* Week dots */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '5px' }}>
            {weekDots.map((filled, i) => (
              <span
                key={i}
                style={{
                  display: 'block',
                  width: '7px',
                  height: '7px',
                  borderRadius: '50%',
                  backgroundColor: filled ? 'var(--color-burgundy)' : '#DDD4C2',
                  transition: 'background-color 0.15s',
                }}
              />
            ))}
          </div>
        </div>

      </div>
    </div>
  );
}
