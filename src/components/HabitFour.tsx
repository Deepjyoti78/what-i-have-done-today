import { Link } from 'react-router-dom';
import { useApp, getHabitsForDate, getStreak, getWeekDots } from '../store/useStore';
import { HABIT_CATEGORIES } from '../types';
import type { HabitCategory } from '../types';
import HabitCard from './HabitCard';

const categoryRoutes: Record<HabitCategory, string> = {
  DSA: '/dsa',
  BUILD: '/build',
  BODY: '/body',
  PEOPLE: '/people',
};

export default function HabitFour() {
  const { state, dispatch } = useApp();
  const todayHabits = getHabitsForDate(state, state.currentDate);

  const getHabitValue = (category: HabitCategory): string => {
    const habit = todayHabits.find((h) => h.category === category);
    return habit?.description || '—';
  };

  const handleUpdate = (category: HabitCategory, newValue: string) => {
    const existing = todayHabits.find((h) => h.category === category);
    if (existing) {
      dispatch({
        type: 'UPDATE_HABIT',
        payload: { ...existing, description: newValue },
      });
    } else {
      dispatch({
        type: 'ADD_HABIT',
        payload: {
          category,
          value: 0,
          unit: '',
          description: newValue,
          date: state.currentDate,
        },
      });
    }
  };

  return (
    <section className="animate-fade-in">
      <div className="mb-6">
        <p className="text-[10px] font-bold tracking-[0.12em] uppercase mb-1" style={{ color: 'var(--color-burgundy)' }}>Today</p>
        <h2 className="section-title">The Four</h2>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 items-stretch">
        {HABIT_CATEGORIES.map((cat) => (
          <Link key={cat.key} to={categoryRoutes[cat.key]} className="block outline-none h-full">
            <HabitCard
              number={cat.number}
              category={cat.key}
              value={getHabitValue(cat.key)}
              streak={getStreak(state.habits, cat.key)}
              weekDots={getWeekDots(state.habits, cat.key)}
              onUpdate={(val) => handleUpdate(cat.key, val)}
              disableEdit
            />
          </Link>
        ))}
      </div>
    </section>
  );
}
