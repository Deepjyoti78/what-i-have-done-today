import type { Priority } from '../types';

const priorityColors: Record<Priority, string> = {
  High: 'var(--color-priority-high)',
  Medium: 'var(--color-priority-medium)',
  Low: 'var(--color-priority-low)',
};

interface PriorityIndicatorProps {
  priority: Priority;
}

export default function PriorityIndicator({ priority }: PriorityIndicatorProps) {
  return (
    <span className="inline-flex items-center gap-2 text-xs whitespace-nowrap">
      <span style={{ color: 'var(--color-text-muted)' }}>{priority}</span>
      <span
        className="w-2.5 h-2.5 rounded-full flex-shrink-0"
        style={{ backgroundColor: priorityColors[priority] }}
      />
    </span>
  );
}
