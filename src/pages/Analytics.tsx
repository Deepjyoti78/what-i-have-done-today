import { useApp, getStreak } from '../store/useStore';
import { HABIT_CATEGORIES } from '../types';

export default function Analytics() {
  const { state } = useApp();

  // Calculate total tasks completed
  const totalTasks = state.tasks.length;
  const completedTasks = state.tasks.filter((t) => t.completed).length;
  const completionRate = totalTasks > 0 ? Math.round((completedTasks / totalTasks) * 100) : 0;

  // Get unique dates with habits
  const uniqueDates = new Set(state.habits.map((h) => h.date));
  const totalDaysActive = uniqueDates.size;

  // Category breakdown
  const categoryStats = HABIT_CATEGORIES.map((cat) => {
    const entries = state.habits.filter((h) => h.category === cat.key);
    const streak = getStreak(state.habits, cat.key);
    return {
      ...cat,
      totalEntries: entries.length,
      streak,
      percentage: totalDaysActive > 0 ? Math.round((entries.length / Math.max(totalDaysActive, 1)) * 100) : 0,
    };
  });

  return (
    <div>
      <h1
        className="text-2xl font-normal mb-2"
        style={{ fontFamily: 'var(--font-serif)', color: 'var(--color-text-dark)' }}
      >
        Analytics
      </h1>
      <p className="text-sm mb-8" style={{ color: 'var(--color-text-muted)' }}>
        Your progress at a glance. Keep building the streak.
      </p>

      {/* Overview metrics */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
        {[
          { label: 'Total Tasks', value: totalTasks.toString() },
          { label: 'Completed', value: completedTasks.toString() },
          { label: 'Completion Rate', value: `${completionRate}%` },
          { label: 'Days Active', value: totalDaysActive.toString() },
        ].map((metric) => (
          <div
            key={metric.label}
            className="p-4 rounded-[var(--radius-card)] text-center"
            style={{
              border: '1px solid var(--color-beige-dark)',
              backgroundColor: 'var(--color-surface-elevated)',
            }}
          >
            <p className="text-2xl font-semibold mb-1" style={{ color: 'var(--color-burgundy)' }}>
              {metric.value}
            </p>
            <p className="text-[10px] font-semibold tracking-[0.1em] uppercase" style={{ color: 'var(--color-text-muted)' }}>
              {metric.label}
            </p>
          </div>
        ))}
      </div>

      <hr className="divider-dashed my-8" />

      {/* Category breakdown */}
      <h2 className="section-title mb-5">CATEGORY BREAKDOWN</h2>
      <div className="space-y-4">
        {categoryStats.map((cat) => (
          <div
            key={cat.key}
            className="p-4 rounded-[var(--radius-card)]"
            style={{
              border: '1px solid var(--color-beige-dark)',
              backgroundColor: 'var(--color-surface-elevated)',
            }}
          >
            <div className="flex items-center justify-between mb-3">
              <div className="flex items-center gap-2">
                <span
                  className="text-xs font-bold tracking-[0.08em]"
                  style={{ color: 'var(--color-burgundy)' }}
                >
                  {cat.number}
                </span>
                <span
                  className="text-sm font-bold tracking-[0.04em] uppercase"
                  style={{ color: 'var(--color-text-dark)' }}
                >
                  {cat.label}
                </span>
              </div>
              <span className="text-xs" style={{ color: 'var(--color-text-muted)' }}>
                {cat.totalEntries} entries · Streak {cat.streak} days
              </span>
            </div>
            {/* Progress bar */}
            <div
              className="h-2 rounded-full overflow-hidden"
              style={{ backgroundColor: 'var(--color-beige)' }}
            >
              <div
                className="h-full rounded-full transition-all duration-700 ease-out"
                style={{
                  width: `${Math.min(cat.percentage, 100)}%`,
                  backgroundColor: 'var(--color-burgundy)',
                  opacity: 0.6 + (cat.percentage / 250),
                }}
              />
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
