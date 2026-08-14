import { bodyGoals } from '../data/bodyGoals';
import type { WorkoutStatus } from '../data/bodyGoals';
import type { ReactNode } from 'react';

const statusColors: Record<WorkoutStatus, { bg: string; text: string; border: string }> = {
  'Done': { bg: 'rgba(122, 30, 30, 0.08)', text: 'var(--color-burgundy)', border: 'rgba(122, 30, 30, 0.2)' },
  'In progress': { bg: 'rgba(184, 134, 11, 0.08)', text: 'var(--color-priority-medium)', border: 'rgba(184, 134, 11, 0.2)' },
  'Not started': { bg: 'rgba(138, 119, 112, 0.08)', text: 'var(--color-text-muted)', border: 'rgba(138, 119, 112, 0.2)' },
};

const statusIcons: Record<WorkoutStatus, ReactNode> = {
  'Done': (
    <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
      <polyline points="20 6 9 17 4 12"></polyline>
    </svg>
  ),
  'In progress': (
    <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10"></circle>
      <polyline points="12 6 12 12 16 14"></polyline>
    </svg>
  ),
  'Not started': (
    <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
      <circle cx="12" cy="12" r="10"></circle>
      <line x1="12" y1="8" x2="12" y2="16"></line>
      <line x1="8" y1="12" x2="16" y2="12"></line>
    </svg>
  ),
};

export default function Body() {
  return (
    <div className="animate-fade-in pb-12">
      <div className="mb-8 border-b border-dashed border-[var(--color-divider)] pb-6 flex items-center justify-between">
        <h1 className="font-editorial text-4xl" style={{ color: 'var(--color-text-dark)' }}>
          Body & Fitness Goals
        </h1>
        <div className="text-sm font-medium" style={{ color: 'var(--color-text-muted)' }}>
          {bodyGoals.filter(g => g.status === 'Done').length} / {bodyGoals.length} completed
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {bodyGoals.map((goal) => (
          <div
            key={goal.id}
            className="p-5 rounded-[var(--radius-card)] flex flex-col justify-between transition-shadow duration-200"
            style={{
              backgroundColor: 'var(--color-surface-elevated)',
              border: '1px solid var(--color-border)',
              boxShadow: 'var(--shadow-card)',
            }}
            onMouseEnter={(e) => (e.currentTarget.style.boxShadow = 'var(--shadow-card-hover)')}
            onMouseLeave={(e) => (e.currentTarget.style.boxShadow = 'var(--shadow-card)')}
          >
            <div>
              {/* Header */}
              <div className="flex items-start gap-2 mb-3">
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="var(--color-burgundy)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="mt-1 flex-shrink-0">
                  <path d="M18 8h1a4 4 0 010 8h-1" />
                  <path d="M2 8h16v9a4 4 0 01-4 4H6a4 4 0 01-4-4V8z" />
                  <line x1="6" y1="1" x2="6" y2="4" />
                  <line x1="10" y1="1" x2="10" y2="4" />
                  <line x1="14" y1="1" x2="14" y2="4" />
                </svg>
                <h3 className="font-medium text-lg leading-tight" style={{ color: 'var(--color-text-dark)', fontFamily: 'var(--font-serif)' }}>
                  {goal.title}
                </h3>
              </div>

              {/* Status Pill */}
              <div
                className="inline-flex items-center gap-1.5 px-2 py-0.5 rounded-full text-xs font-semibold mb-4"
                style={{
                  backgroundColor: statusColors[goal.status].bg,
                  color: statusColors[goal.status].text,
                  border: `1px solid ${statusColors[goal.status].border}`,
                }}
              >
                {statusIcons[goal.status]}
                {goal.status}
              </div>

              {/* Exercises */}
              {goal.exercises.length > 0 && (
                <div className="flex flex-wrap gap-x-3 gap-y-1 mb-4">
                  {goal.exercises.map((ex, idx) => (
                    <div key={idx} className="flex items-center gap-1 text-[13px]" style={{ color: 'var(--color-text-dark)' }}>
                      <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="var(--color-text-muted)" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                        <path d="M13 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V9z"></path>
                        <polyline points="13 2 13 9 20 9"></polyline>
                      </svg>
                      <span className="truncate max-w-[200px]">{ex}</span>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* Bottom Progress */}
            <div>
              <hr className="divider-dashed my-3" />
              <div className="text-[11px] font-bold tracking-[0.05em] uppercase" style={{ color: 'var(--color-text-muted)' }}>
                {goal.completedCount} / {Math.max(goal.exercises.length, 1)} activities done
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
