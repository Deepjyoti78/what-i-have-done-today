import { useState } from 'react';
import { useApp, getStreak, getWeekDots, getHabitsForDate } from '../store/useStore';
import { HABIT_CATEGORIES } from '../types';
import type { HabitCategory } from '../types';
import type { ReactNode } from 'react';

const categoryIcons: Record<HabitCategory, ReactNode> = {
  DSA: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="16 18 22 12 16 6" /><polyline points="8 6 2 12 8 18" />
    </svg>
  ),
  BUILD: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <rect x="2" y="3" width="20" height="14" rx="2" ry="2" /><line x1="8" y1="21" x2="16" y2="21" /><line x1="12" y1="17" x2="12" y2="21" />
    </svg>
  ),
  BODY: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M18 8h1a4 4 0 010 8h-1" /><path d="M2 8h16v9a4 4 0 01-4 4H6a4 4 0 01-4-4V8z" />
    </svg>
  ),
  PEOPLE: (
    <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M17 21v-2a4 4 0 00-4-4H5a4 4 0 00-4 4v2" /><circle cx="9" cy="7" r="4" />
    </svg>
  ),
};

export default function Habits() {
  const { state, dispatch } = useApp();
  const [selectedCategory, setSelectedCategory] = useState<HabitCategory | null>(null);
  const [logValue, setLogValue] = useState('');
  const [logUnit, setLogUnit] = useState('');

  const todayHabits = getHabitsForDate(state, state.currentDate);

  const handleLog = (category: HabitCategory) => {
    if (!logValue.trim()) return;
    const description = `${logValue} ${logUnit}`.trim();
    const existing = todayHabits.find((h) => h.category === category);

    if (existing) {
      dispatch({
        type: 'UPDATE_HABIT',
        payload: { ...existing, value: parseFloat(logValue) || 0, unit: logUnit, description },
      });
    } else {
      dispatch({
        type: 'ADD_HABIT',
        payload: { category, value: parseFloat(logValue) || 0, unit: logUnit, description, date: state.currentDate },
      });
    }
    setSelectedCategory(null);
    setLogValue('');
    setLogUnit('');
  };

  return (
    <div>
      <h1
        className="text-2xl font-normal mb-2"
        style={{ fontFamily: 'var(--font-serif)', color: 'var(--color-text-dark)' }}
      >
        Habits
      </h1>
      <p className="text-sm mb-8" style={{ color: 'var(--color-text-muted)' }}>
        Track your four core areas. Log today&apos;s activity for each habit.
      </p>

      <div className="space-y-4">
        {HABIT_CATEGORIES.map((cat) => {
          const streak = getStreak(state.habits, cat.key);
          const dots = getWeekDots(state.habits, cat.key);
          const todayEntry = todayHabits.find((h) => h.category === cat.key);

          return (
            <div
              key={cat.key}
              className="p-5 rounded-[var(--radius-card)]"
              style={{
                border: '1px solid var(--color-beige-dark)',
                backgroundColor: 'var(--color-surface-elevated)',
              }}
            >
              <div className="flex items-start justify-between mb-4">
                <div className="flex items-center gap-3">
                  <div
                    className="w-10 h-10 rounded-full flex items-center justify-center"
                    style={{ backgroundColor: 'var(--color-burgundy)', color: 'var(--color-cream)' }}
                  >
                    {categoryIcons[cat.key]}
                  </div>
                  <div>
                    <p className="text-xs font-bold tracking-[0.12em]" style={{ color: 'var(--color-burgundy)' }}>
                      {cat.number}
                    </p>
                    <p className="text-base font-bold tracking-[0.04em] uppercase" style={{ color: 'var(--color-text-dark)' }}>
                      {cat.label}
                    </p>
                  </div>
                </div>
                <div className="text-right">
                  <p className="text-[10px] font-semibold tracking-[0.12em] uppercase" style={{ color: 'var(--color-text-muted)' }}>
                    STREAK {streak} DAYS
                  </p>
                  <div className="flex items-center gap-1.5 mt-1 justify-end">
                    {dots.map((filled, i) => (
                      <span key={i} className={`streak-dot ${filled ? 'filled' : 'empty'}`} />
                    ))}
                  </div>
                </div>
              </div>

              {/* Today's logged value */}
              {todayEntry && (
                <p className="text-lg font-semibold mb-3" style={{ color: 'var(--color-text-dark)' }}>
                  Today: {todayEntry.description}
                </p>
              )}

              {/* Log form */}
              {selectedCategory === cat.key ? (
                <div className="flex gap-2 items-center animate-slide-down">
                  <input
                    type="text"
                    value={logValue}
                    onChange={(e) => setLogValue(e.target.value)}
                    placeholder="Value (e.g. 3)"
                    autoFocus
                    className="px-3 py-2 text-sm rounded-[var(--radius-sm)] outline-none w-24"
                    style={{ border: '1px solid var(--color-beige-dark)', backgroundColor: 'var(--color-cream)', color: 'var(--color-text-dark)' }}
                  />
                  <input
                    type="text"
                    value={logUnit}
                    onChange={(e) => setLogUnit(e.target.value)}
                    placeholder={cat.defaultUnit}
                    className="px-3 py-2 text-sm rounded-[var(--radius-sm)] outline-none w-32"
                    style={{ border: '1px solid var(--color-beige-dark)', backgroundColor: 'var(--color-cream)', color: 'var(--color-text-dark)' }}
                    onKeyDown={(e) => e.key === 'Enter' && handleLog(cat.key)}
                  />
                  <button
                    onClick={() => handleLog(cat.key)}
                    className="px-4 py-2 text-xs font-medium rounded-[var(--radius-sm)]"
                    style={{ backgroundColor: 'var(--color-burgundy)', color: 'var(--color-cream)' }}
                  >
                    Log
                  </button>
                  <button
                    onClick={() => setSelectedCategory(null)}
                    className="px-3 py-2 text-xs rounded-[var(--radius-sm)]"
                    style={{ color: 'var(--color-text-muted)', border: '1px solid var(--color-beige-dark)' }}
                  >
                    Cancel
                  </button>
                </div>
              ) : (
                <button
                  onClick={() => {
                    setSelectedCategory(cat.key);
                    if (todayEntry) {
                      const parts = todayEntry.description.split(' ');
                      setLogValue(parts[0] || '');
                      setLogUnit(parts.slice(1).join(' ') || '');
                    }
                  }}
                  className="text-xs font-medium flex items-center gap-1.5 bg-transparent border-none cursor-pointer transition-colors"
                  style={{ color: 'var(--color-text-muted)' }}
                  onMouseEnter={(e) => (e.currentTarget.style.color = 'var(--color-burgundy)')}
                  onMouseLeave={(e) => (e.currentTarget.style.color = 'var(--color-text-muted)')}
                >
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <line x1="12" y1="5" x2="12" y2="19" /><line x1="5" y1="12" x2="19" y2="12" />
                  </svg>
                  {todayEntry ? 'Update today\'s log' : 'Log today\'s activity'}
                </button>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
