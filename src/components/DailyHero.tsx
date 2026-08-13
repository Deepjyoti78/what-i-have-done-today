import { useApp, getTasksForDate, getStreak } from '../store/useStore';

export default function DailyHero() {
  const today = new Date();
  const dateFormatted = today.toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  });

  const { state } = useApp();
  const tasks = getTasksForDate(state, state.currentDate);
  const completedCount = tasks.filter((t) => t.completed).length;

  // Calculate combined streak
  const dsaStreak = getStreak(state.habits, 'DSA');
  const buildStreak = getStreak(state.habits, 'BUILD');
  const bodyStreak = getStreak(state.habits, 'BODY');
  const peopleStreak = getStreak(state.habits, 'PEOPLE');
  const avgStreak = Math.round((dsaStreak + buildStreak + bodyStreak + peopleStreak) / 4);

  // Focus time estimation
  const focusMinutes = completedCount * 40; // rough estimate
  const focusHrs = Math.floor(focusMinutes / 60);
  const focusMins = focusMinutes % 60;

  return (
    <section className="animate-fade-in">
      {/* Date */}
      <p
        className="text-xs font-medium tracking-[0.15em] uppercase mb-6"
        style={{ color: 'var(--color-text-muted)' }}
      >
        {dateFormatted}
      </p>

      <div className="flex flex-col md:flex-row md:items-start md:justify-between gap-6 md:gap-8">
        {/* Main heading */}
        <div className="flex-1">

          <h1
            className="leading-[1.1] font-normal tracking-[-0.01em]"
            style={{
              color: 'var(--color-text-dark)',
              fontFamily: 'var(--font-display)',
              fontSize: 'clamp(2.2rem, 4vw, 3.2rem)',
              fontWeight: 400,
              whiteSpace: 'nowrap',
            }}
          >
            what i have done today?
          </h1>

          {/* Subtitle / Metrics Row */}
          <div className="mt-5">
            <p className="text-[var(--color-text-muted)] italic text-[15px] mb-4" style={{ fontFamily: 'var(--font-sans)' }}>
              Small steps. Quiet progress. Loud results.
            </p>
            <div className="flex flex-wrap items-center gap-3 sm:gap-4 text-sm font-medium">
              <div className="flex items-center gap-2">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--color-text-muted)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 11.08V12a10 10 0 11-5.93-9.14" />
                  <polyline points="22 4 12 14.01 9 11.01" />
                </svg>
                <span className="text-[var(--color-text-dark)]"><span className="text-[var(--color-burgundy)]">{completedCount}</span> of <span className="text-[var(--color-burgundy)]">{tasks.length}</span> tasks completed</span>
              </div>
              <div className="hidden sm:block w-px h-4 bg-[var(--color-divider)]" />
              <div className="flex items-center gap-2">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--color-text-muted)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <circle cx="12" cy="12" r="10" />
                  <polyline points="12 6 12 12 16 14" />
                </svg>
                <span className="text-[var(--color-text-dark)]"><span className="text-[var(--color-burgundy)]">{focusHrs}h {focusMins}m</span> focus time</span>
              </div>
              <div className="hidden sm:block w-px h-4 bg-[var(--color-divider)]" />
              <div className="flex items-center gap-2">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="var(--color-text-muted)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M17.5 19c-1.5-1.5-2-4-2-4s-1 1-1 3.5c0 0-3-1.5-3-5.5s1.5-6 1.5-6-3 3-3 7 1 4 1 6-4-1.5-4-5.5c0-4.5 4-8.5 4-8.5s.5 2 2.5 3c2 1 3 3 3 5s1 2 2.5 2c1.5 0 2.5-1 2.5-3 0-3-2.5-6-2.5-6s3.5 3 3.5 7.5c0 4.5-4 5.5-4 5.5z" />
                </svg>
                <span className="text-[var(--color-text-dark)]"><span className="text-[var(--color-burgundy)]">{avgStreak}</span> day streak</span>
              </div>
            </div>
          </div>
        </div>

        {/* Right — Quote */}
        <div
          className="md:max-w-[280px] w-full flex-shrink-0 flex gap-0"
          style={{ alignSelf: 'flex-start', marginTop: '4px' }}
        >
          {/* Left vertical rule + dot */}
          <div className="flex flex-col items-center mr-5 flex-shrink-0" style={{ paddingTop: '2px' }}>
            <div style={{
              width: '7px',
              height: '7px',
              borderRadius: '50%',
              backgroundColor: 'var(--color-burgundy)',
              flexShrink: 0,
            }} />
            <div style={{
              width: '1px',
              flex: 1,
              minHeight: '90px',
              backgroundColor: 'var(--color-beige-dark)',
              marginTop: '6px',
            }} />
          </div>

          {/* Quote content */}
          <div>
            {/* Eyebrow */}
            <p style={{
              fontSize: '10px',
              fontWeight: 700,
              letterSpacing: '0.12em',
              textTransform: 'uppercase',
              color: 'var(--color-burgundy)',
              marginBottom: '12px',
              fontFamily: 'var(--font-sans)',
            }}>
              Today's Thought
            </p>

            {/* Quote text */}
            <p style={{
              fontFamily: 'var(--font-display)',
              fontSize: '1.25rem',
              fontWeight: 400,
              fontStyle: 'italic',
              color: 'var(--color-text-dark)',
              lineHeight: 1.45,
              marginBottom: '16px',
            }}>
              <span style={{
                fontFamily: 'var(--font-display)',
                fontSize: '1.6rem',
                lineHeight: 0,
                verticalAlign: '-0.15em',
                color: 'var(--color-burgundy)',
                marginRight: '2px',
              }}>"</span>
              not everything has to make sense, sometimes it just has to be lived.
              <span style={{
                fontFamily: 'var(--font-display)',
                fontSize: '1.6rem',
                lineHeight: 0,
                verticalAlign: '-0.15em',
                color: 'var(--color-burgundy)',
                marginLeft: '2px',
              }}>"</span>
            </p>

            {/* Short rule */}
            <div style={{
              width: '28px',
              height: '2px',
              backgroundColor: 'var(--color-burgundy)',
              marginBottom: '10px',
              opacity: 0.7,
            }} />

            {/* Attribution */}
            <p style={{
              fontSize: '12px',
              color: 'var(--color-text-muted)',
              fontFamily: 'var(--font-sans)',
              fontStyle: 'normal',
            }}>
              — daily reflection
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
