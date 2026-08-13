import { useApp, getTasksForDate, getProgress, getStreak } from '../store/useStore';

const motivationalQuotes = [
  'Consistency is what transforms average into excellence.',
  'Small steps every day lead to big results over time.',
  'Progress, not perfection, is the goal.',
  'Every great achievement begins with a single day of effort.',
  'Show up. Do the work. Trust the process.',
];

export default function ProgressSection() {
  const { state } = useApp();
  const tasks = getTasksForDate(state, state.currentDate);
  const progress = getProgress(tasks);
  const completedCount = tasks.filter((t) => t.completed).length;

  const dsaStreak = getStreak(state.habits, 'DSA');
  const buildStreak = getStreak(state.habits, 'BUILD');
  const bodyStreak = getStreak(state.habits, 'BODY');
  const peopleStreak = getStreak(state.habits, 'PEOPLE');
  const avgStreak = Math.round((dsaStreak + buildStreak + bodyStreak + peopleStreak) / 4);

  const focusMinutes = completedCount * 40;
  const focusHrs = Math.floor(focusMinutes / 60);
  const focusMins = focusMinutes % 60;
  const focusStr = focusHrs > 0 ? `${focusHrs}h ${focusMins}m` : `${focusMins}m`;

  // Pick a quote based on day of year for variety
  const dayOfYear = Math.floor((Date.now() - new Date(new Date().getFullYear(), 0, 0).getTime()) / 86400000);
  const quote = motivationalQuotes[dayOfYear % motivationalQuotes.length];

  const metrics = [
    {
      label: 'Focus Time',
      value: focusStr,
      icon: (
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <circle cx="12" cy="12" r="10" />
          <polyline points="12 6 12 12 16 14" />
        </svg>
      ),
    },
    {
      label: 'Tasks Done',
      value: `${completedCount} / ${tasks.length}`,
      icon: (
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M22 11.08V12a10 10 0 11-5.93-9.14" />
          <polyline points="22 4 12 14.01 9 11.01" />
        </svg>
      ),
    },
    {
      label: 'Streak',
      value: `${avgStreak} Day${avgStreak !== 1 ? 's' : ''}`,
      icon: (
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M13 2L3 14h9l-1 8 10-12h-9l1-8z" />
        </svg>
      ),
    },
    {
      label: 'Productivity',
      value: progress >= 80 ? 'Excellent' : progress >= 50 ? 'Good' : progress > 0 ? 'Building' : '—',
      valueColor: progress >= 50 ? 'var(--color-burgundy)' : 'var(--color-text-muted)',
      icon: (
        <svg width="15" height="15" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" />
          <polyline points="17 6 23 6 23 12" />
        </svg>
      ),
    },
  ];

  return (
    <section className="animate-fade-in h-full flex flex-col">
      <div className="flex-1 flex flex-col justify-between">
        <div>
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '16px' }}>
            {/* Left Column (Headers + Progress Bar) */}
            <div style={{ flex: 1, paddingRight: '24px' }}>
              <p style={{ fontSize: '10px', fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase', color: 'var(--color-burgundy)', marginBottom: '8px', fontFamily: 'var(--font-sans)' }}>Today</p>
              <h2 className="section-title" style={{ marginBottom: '48px' }}>Progress</h2>

              {/* Progress bar */}
              <div style={{ height: '10px', borderRadius: '999px', backgroundColor: 'var(--color-beige)', overflow: 'hidden', marginBottom: '12px' }}>
                <div style={{ height: '100%', borderRadius: '999px', width: `${progress}%`, backgroundColor: 'var(--color-burgundy)', transition: 'width 0.7s ease' }} />
              </div>
              <p style={{ fontSize: '11px', color: 'var(--color-text-muted)', fontWeight: 500 }}>
                {completedCount} of {tasks.length} tasks completed
              </p>
            </div>

            {/* Right Column (%) */}
            <div style={{ flexShrink: 0, display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', marginTop: '52px' }}>
              <div style={{ display: 'flex', alignItems: 'baseline', gap: '2px', justifyContent: 'center' }}>
                <span style={{ fontFamily: 'var(--font-display)', fontSize: '4rem', fontWeight: 500, color: 'var(--color-burgundy)', lineHeight: 0.85 }}>
                  {progress}
                </span>
                <span style={{ fontFamily: 'var(--font-display)', fontSize: '2.2rem', fontWeight: 400, color: 'var(--color-burgundy)', lineHeight: 0.85 }}>%</span>
              </div>
              <p style={{ fontSize: '10px', fontWeight: 700, letterSpacing: '0.14em', textTransform: 'uppercase', color: 'var(--color-text-muted)', marginTop: '12px', fontFamily: 'var(--font-sans)', textAlign: 'center' }}>
                Completed
              </p>
            </div>
          </div>
        </div>

        <div className="mt-6 mb-6">
          {/* Metric cards — 2×2 grid */}
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '10px' }}>
            {metrics.map((m) => (
              <div
                key={m.label}
                style={{
                  backgroundColor: 'var(--color-surface-elevated)',
                  border: '1px solid var(--color-border-light)',
                  borderRadius: '8px',
                  padding: '12px 14px',
                  display: 'flex',
                  alignItems: 'center',
                  gap: '10px',
                }}
              >
                {/* Icon circle */}
                <div style={{
                  width: '32px',
                  height: '32px',
                  borderRadius: '50%',
                  border: '1.5px solid rgba(122,30,30,0.25)',
                  color: 'var(--color-burgundy)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  flexShrink: 0,
                  backgroundColor: 'rgba(122,30,30,0.04)',
                }}>
                  {m.icon}
                </div>
                <div>
                  <p style={{ fontSize: '9px', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: 'var(--color-text-muted)', marginBottom: '2px', fontFamily: 'var(--font-sans)' }}>
                    {m.label}
                  </p>
                  <p style={{ fontSize: '14px', fontWeight: 500, fontFamily: 'var(--font-serif)', color: m.valueColor || 'var(--color-text-dark)', lineHeight: 1 }}>
                    {m.value}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Quote card */}
        <div style={{
          backgroundColor: 'rgba(232, 221, 202, 0.35)',
          borderRadius: '8px',
          padding: '14px 16px',
          display: 'flex',
          alignItems: 'flex-start',
          gap: '10px',
          border: '1px solid rgba(212,200,180,0.4)',
        }}>
          {/* Large opening quote */}
          <span style={{
            fontFamily: 'var(--font-display)',
            fontSize: '2.2rem',
            color: 'var(--color-burgundy)',
            lineHeight: 0.7,
            flexShrink: 0,
            marginTop: '4px',
            opacity: 0.7,
          }}>"</span>
          <p style={{
            fontFamily: 'var(--font-display)',
            fontSize: '1rem',
            fontStyle: 'italic',
            fontWeight: 400,
            color: 'var(--color-text-dark)',
            lineHeight: 1.5,
            margin: 0,
          }}>
            {quote}
          </p>
        </div>
      </div>
    </section>
  );
}
