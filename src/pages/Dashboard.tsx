import DailyHero from '../components/DailyHero';
import TaskSection from '../components/TaskSection';
import ProgressSection from '../components/ProgressSection';
import HabitFour from '../components/HabitFour';

export default function Dashboard() {
  return (
    <div>
      {/* Hero */}
      <DailyHero />

      {/* Divider */}
      <hr className="full-width-divider my-10" />

      {/* Unified Card for Tasks and Progress */}
      <div className="bg-[var(--color-surface-elevated)] border border-[var(--color-border)] rounded-[var(--radius-card)] shadow-[var(--shadow-card)] overflow-hidden">
        <div className="flex flex-col lg:flex-row">
          {/* Tasks (Left) */}
          <div className="flex-[1.3] p-6 lg:p-8 lg:pr-6">
            <TaskSection />
          </div>

          {/* Vertical Divider */}
          <div className="hidden lg:block w-px border-l border-dashed border-[var(--color-divider)] my-8" />
          {/* Horizontal Divider for mobile */}
          <div className="lg:hidden h-px border-t border-dashed border-[var(--color-divider)] mx-6" />

          {/* Progress (Right) */}
          <div className="flex-[1] p-6 lg:p-8 lg:pl-10">
            <ProgressSection />
          </div>
        </div>
      </div>

      {/* Divider */}
      <hr className="full-width-divider my-10" />

      {/* The Four */}
      <HabitFour />
    </div>
  );
}
