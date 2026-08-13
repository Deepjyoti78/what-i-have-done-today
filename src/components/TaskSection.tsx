import { useState } from 'react';
import { useApp, getTasksForDate } from '../store/useStore';
import type { Category, Priority } from '../types';
import TaskRow from './TaskRow';

export default function TaskSection() {
  const { state, dispatch } = useApp();
  const tasks = getTasksForDate(state, state.currentDate);
  const [showAddForm, setShowAddForm] = useState(false);
  const [newTaskName, setNewTaskName] = useState('');
  const [newTaskCategory, setNewTaskCategory] = useState<Category>('DSA');
  const [newTaskPriority, setNewTaskPriority] = useState<Priority>('Medium');

  const handleToggle = (id: string) => {
    dispatch({ type: 'TOGGLE_TASK', payload: id });
  };

  const handleDelete = (id: string) => {
    dispatch({ type: 'DELETE_TASK', payload: id });
  };

  const handleAddTask = () => {
    if (!newTaskName.trim()) return;
    dispatch({
      type: 'ADD_TASK',
      payload: {
        name: newTaskName.trim(),
        category: newTaskCategory,
        priority: newTaskPriority,
        completed: false,
        date: state.currentDate,
      },
    });
    setNewTaskName('');
    setShowAddForm(false);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') handleAddTask();
    if (e.key === 'Escape') {
      setShowAddForm(false);
      setNewTaskName('');
    }
  };

  return (
    <section className="animate-fade-in h-full">
      <div className="flex items-end justify-between mb-5">
        <div>
          <p className="text-[10px] font-bold tracking-[0.12em] uppercase mb-1" style={{ color: 'var(--color-burgundy)' }}>Today</p>
          <h2 className="section-title mb-0">Tasks</h2>
        </div>
        {/* Fixed-width right column — same width as task row right column */}
        <div className="w-44 flex justify-end">
          {!showAddForm && (
            <button
              onClick={() => setShowAddForm(true)}
              className="flex items-center gap-1.5 transition-all duration-200 cursor-pointer"
              style={{
                backgroundColor: 'var(--color-burgundy)',
                color: 'var(--color-cream)',
                border: 'none',
                borderRadius: '999px',
                padding: '6px 14px',
                fontSize: '11px',
                fontWeight: 600,
                letterSpacing: '0.06em',
                fontFamily: 'var(--font-sans)',
              }}
              onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = 'var(--color-burgundy-dark)')}
              onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = 'var(--color-burgundy)')}
            >
              <svg width="10" height="10" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                <line x1="12" y1="5" x2="12" y2="19" />
                <line x1="5" y1="12" x2="19" y2="12" />
              </svg>
              Add Task
            </button>
          )}
        </div>
      </div>

      {/* Task List */}
      <div>
        {tasks.map((task) => (
          <TaskRow
            key={task.id}
            task={task}
            onToggle={handleToggle}
            onDelete={handleDelete}
          />
        ))}
      </div>

      {/* Add Task Form */}
      {showAddForm && (
        <div
          className="py-4 animate-slide-down"
        >
          <div className="flex flex-col xl:flex-row gap-3">
            <input
              type="text"
              value={newTaskName}
              onChange={(e) => setNewTaskName(e.target.value)}
              onKeyDown={handleKeyDown}
              placeholder="What needs to be done?"
              autoFocus
              className="flex-1 px-3 py-2 text-sm rounded-[var(--radius-sm)] outline-none"
              style={{
                border: '1px solid var(--color-beige-dark)',
                backgroundColor: 'var(--color-cream)',
                color: 'var(--color-text-dark)',
                fontFamily: 'var(--font-sans)',
              }}
            />
            <div className="flex gap-2">
              <select
                value={newTaskCategory}
                onChange={(e) => setNewTaskCategory(e.target.value as Category)}
                className="px-2 py-2 text-xs rounded-[var(--radius-sm)] cursor-pointer outline-none"
                style={{
                  border: '1px solid var(--color-beige-dark)',
                  backgroundColor: 'var(--color-cream)',
                  color: 'var(--color-text-dark)',
                  fontFamily: 'var(--font-sans)',
                }}
              >
                <option value="DSA">DSA</option>
                <option value="BUILD">BUILD</option>
                <option value="BODY">BODY</option>
                <option value="PEOPLE">PEOPLE</option>
                <option value="READING">READING</option>
                <option value="PLANNER">PLANNER</option>
              </select>
              <select
                value={newTaskPriority}
                onChange={(e) => setNewTaskPriority(e.target.value as Priority)}
                className="px-2 py-2 text-xs rounded-[var(--radius-sm)] cursor-pointer outline-none"
                style={{
                  border: '1px solid var(--color-beige-dark)',
                  backgroundColor: 'var(--color-cream)',
                  color: 'var(--color-text-dark)',
                  fontFamily: 'var(--font-sans)',
                }}
              >
                <option value="High">High</option>
                <option value="Medium">Medium</option>
                <option value="Low">Low</option>
              </select>
              <button
                onClick={handleAddTask}
                className="px-4 py-2 text-xs font-medium rounded-[var(--radius-sm)] transition-colors duration-200 cursor-pointer"
                style={{
                  backgroundColor: 'var(--color-burgundy)',
                  color: 'var(--color-cream)',
                  border: 'none',
                }}
              >
                Add
              </button>
              <button
                onClick={() => {
                  setShowAddForm(false);
                  setNewTaskName('');
                }}
                className="px-3 py-2 text-xs rounded-[var(--radius-sm)] transition-colors duration-200 cursor-pointer"
                style={{
                  color: 'var(--color-text-muted)',
                  border: '1px solid var(--color-beige-dark)',
                  backgroundColor: 'transparent',
                }}
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}
