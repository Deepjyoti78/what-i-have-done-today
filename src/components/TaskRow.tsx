import type { Task } from '../types';
import CategoryTag from './CategoryTag';
import PriorityIndicator from './PriorityIndicator';

interface TaskRowProps {
  task: Task;
  onToggle: (id: string) => void;
  onDelete: (id: string) => void;
}

export default function TaskRow({ task, onToggle, onDelete }: TaskRowProps) {
  return (
    <div
      className="flex items-center gap-4 py-4 px-1 group relative"
      style={{ borderBottom: '1.5px dashed var(--color-divider)' }}
    >
      {/* Checkbox */}
      <button
        onClick={() => onToggle(task.id)}
        className={`task-checkbox flex-shrink-0 ${task.completed ? 'checked' : ''}`}
        aria-label={`Mark "${task.name}" as ${task.completed ? 'incomplete' : 'complete'}`}
      >
        {task.completed && (
          <svg width="12" height="12" viewBox="0 0 24 24" fill="none" stroke="var(--color-cream)" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="20 6 9 17 4 12" />
          </svg>
        )}
      </button>

      {/* Task name */}
      <span
        className={`flex-1 text-sm transition-all duration-200 ${task.completed ? 'line-through opacity-40' : ''}`}
        style={{ color: task.completed ? 'var(--color-text-muted)' : 'var(--color-text-dark)' }}
      >
        {task.name}
      </span>

      {/* Fixed-width right column — matches header's Add Task button column */}
      <div className="w-44 flex items-center justify-end gap-3 flex-shrink-0">
        <div className="hidden sm:block">
          <CategoryTag category={task.category} />
        </div>
        <PriorityIndicator priority={task.priority} />
      </div>

      {/* Delete on hover — absolute so it doesn't affect layout */}
      <button
        onClick={() => onDelete(task.id)}
        className="opacity-0 group-hover:opacity-100 transition-opacity duration-200 p-1 absolute right-0 top-1/2 -translate-y-1/2"
        style={{ color: 'var(--color-text-light)' }}
        aria-label={`Delete "${task.name}"`}
      >
        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <line x1="18" y1="6" x2="6" y2="18" />
          <line x1="6" y1="6" x2="18" y2="18" />
        </svg>
      </button>
    </div>
  );
}
