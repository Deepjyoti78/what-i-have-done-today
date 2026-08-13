import { useState } from 'react';
import { useApp } from '../store/useStore';

export default function Calendar() {
  const { state } = useApp();
  const [currentMonth, setCurrentMonth] = useState(new Date());

  const year = currentMonth.getFullYear();
  const month = currentMonth.getMonth();
  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const today = new Date().toISOString().split('T')[0];

  const monthName = currentMonth.toLocaleDateString('en-US', { month: 'long', year: 'numeric' });

  // Get activity data for this month
  const getActivityForDate = (day: number): { hasTask: boolean; hasHabit: boolean; hasJournal: boolean } => {
    const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    return {
      hasTask: state.tasks.some((t) => t.date === dateStr),
      hasHabit: state.habits.some((h) => h.date === dateStr),
      hasJournal: state.journals.some((j) => j.date === dateStr),
    };
  };

  const prevMonth = () => setCurrentMonth(new Date(year, month - 1, 1));
  const nextMonth = () => setCurrentMonth(new Date(year, month + 1, 1));

  const days = [];
  for (let i = 0; i < firstDay; i++) {
    days.push(<div key={`empty-${i}`} />);
  }
  for (let day = 1; day <= daysInMonth; day++) {
    const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(day).padStart(2, '0')}`;
    const activity = getActivityForDate(day);
    const isToday = dateStr === today;
    const hasAnyActivity = activity.hasTask || activity.hasHabit || activity.hasJournal;

    days.push(
      <div
        key={day}
        className={`relative flex flex-col items-center justify-center py-3 rounded-[var(--radius-sm)] transition-colors cursor-default ${
          isToday ? 'font-bold' : ''
        }`}
        style={{
          backgroundColor: isToday ? 'var(--color-beige)' : 'transparent',
          color: isToday ? 'var(--color-burgundy)' : 'var(--color-text-dark)',
        }}
      >
        <span className="text-sm">{day}</span>
        {hasAnyActivity && (
          <div className="flex gap-0.5 mt-1">
            {activity.hasTask && (
              <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: 'var(--color-burgundy)' }} />
            )}
            {activity.hasHabit && (
              <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: 'var(--color-priority-medium)' }} />
            )}
            {activity.hasJournal && (
              <span className="w-1.5 h-1.5 rounded-full" style={{ backgroundColor: 'var(--color-priority-low)' }} />
            )}
          </div>
        )}
      </div>
    );
  }

  return (
    <div>
      <h1
        className="text-2xl font-normal mb-2"
        style={{ fontFamily: 'var(--font-serif)', color: 'var(--color-text-dark)' }}
      >
        Calendar
      </h1>
      <p className="text-sm mb-8" style={{ color: 'var(--color-text-muted)' }}>
        See your activity across the month.
      </p>

      <div
        className="rounded-[var(--radius-card)] p-6"
        style={{
          border: '1px solid var(--color-beige-dark)',
          backgroundColor: 'var(--color-surface-elevated)',
        }}
      >
        {/* Month navigation */}
        <div className="flex items-center justify-between mb-6">
          <button
            onClick={prevMonth}
            className="p-2 rounded-[var(--radius-sm)] transition-colors cursor-pointer bg-transparent border-none"
            style={{ color: 'var(--color-text-muted)' }}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="15 18 9 12 15 6" />
            </svg>
          </button>
          <h2
            className="text-lg font-medium"
            style={{ fontFamily: 'var(--font-serif)', color: 'var(--color-text-dark)' }}
          >
            {monthName}
          </h2>
          <button
            onClick={nextMonth}
            className="p-2 rounded-[var(--radius-sm)] transition-colors cursor-pointer bg-transparent border-none"
            style={{ color: 'var(--color-text-muted)' }}
          >
            <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <polyline points="9 18 15 12 9 6" />
            </svg>
          </button>
        </div>

        {/* Day headers */}
        <div className="grid grid-cols-7 mb-2">
          {['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'].map((d) => (
            <div
              key={d}
              className="text-center text-[10px] font-semibold tracking-[0.1em] uppercase py-2"
              style={{ color: 'var(--color-text-muted)' }}
            >
              {d}
            </div>
          ))}
        </div>

        {/* Calendar grid */}
        <div className="grid grid-cols-7">
          {days}
        </div>

        {/* Legend */}
        <hr className="divider-dotted my-4" />
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full" style={{ backgroundColor: 'var(--color-burgundy)' }} />
            <span className="text-[10px]" style={{ color: 'var(--color-text-muted)' }}>Tasks</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full" style={{ backgroundColor: 'var(--color-priority-medium)' }} />
            <span className="text-[10px]" style={{ color: 'var(--color-text-muted)' }}>Habits</span>
          </div>
          <div className="flex items-center gap-1.5">
            <span className="w-2 h-2 rounded-full" style={{ backgroundColor: 'var(--color-priority-low)' }} />
            <span className="text-[10px]" style={{ color: 'var(--color-text-muted)' }}>Journal</span>
          </div>
        </div>
      </div>
    </div>
  );
}
