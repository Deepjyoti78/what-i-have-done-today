import { createContext, useContext, useReducer, useEffect, type ReactNode } from 'react';
import type { Task, HabitEntry, JournalEntry, NoteEntry, HabitCategory, DSAUserProgress } from '../types';

// ---- Helpers ----
const getToday = (): string => new Date().toISOString().split('T')[0];

const generateId = (): string => `${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;

// ---- State ----
interface AppState {
  currentDate: string;
  tasks: Task[];
  habits: HabitEntry[];
  journals: JournalEntry[];
  notes: NoteEntry[];
  dsaProgress: Record<string, DSAUserProgress>;
  dsaActiveSession: { problemId: string; startTime: string } | null;
}

const initialState: AppState = {
  currentDate: getToday(),
  tasks: [
    { id: '1', name: 'Solve DSA problems', category: 'DSA', priority: 'High', completed: false, date: getToday() },
    { id: '2', name: 'Work on portfolio project', category: 'BUILD', priority: 'High', completed: false, date: getToday() },
    { id: '3', name: 'Swim / Cardio', category: 'BODY', priority: 'Medium', completed: false, date: getToday() },
    { id: '4', name: 'Practice communication', category: 'PEOPLE', priority: 'Medium', completed: false, date: getToday() },
    { id: '5', name: 'Read 10 pages', category: 'READING', priority: 'Low', completed: false, date: getToday() },
    { id: '6', name: 'Plan tomorrow', category: 'PLANNER', priority: 'Low', completed: false, date: getToday() },
  ],
  habits: [
    { id: 'h1', category: 'DSA', value: 3, unit: 'problems', description: '3 problems', date: getToday() },
    { id: 'h2', category: 'BUILD', value: 2, unit: 'hrs', description: '2 hrs', date: getToday() },
    { id: 'h3', category: 'BODY', value: 45, unit: 'min swim', description: '45 min swim', date: getToday() },
    { id: 'h4', category: 'PEOPLE', value: 1, unit: 'conversation', description: '1 conversation', date: getToday() },
  ],
  journals: [],
  notes: [],
  dsaProgress: {},
  dsaActiveSession: null,
};

// ---- Actions ----
type Action =
  | { type: 'SET_DATE'; payload: string }
  | { type: 'ADD_TASK'; payload: Omit<Task, 'id'> }
  | { type: 'TOGGLE_TASK'; payload: string }
  | { type: 'DELETE_TASK'; payload: string }
  | { type: 'EDIT_TASK'; payload: Task }
  | { type: 'ADD_HABIT'; payload: Omit<HabitEntry, 'id'> }
  | { type: 'UPDATE_HABIT'; payload: HabitEntry }
  | { type: 'DELETE_HABIT'; payload: string }
  | { type: 'ADD_JOURNAL'; payload: Omit<JournalEntry, 'id' | 'createdAt'> }
  | { type: 'UPDATE_JOURNAL'; payload: JournalEntry }
  | { type: 'ADD_NOTE'; payload: Omit<NoteEntry, 'id' | 'createdAt' | 'updatedAt'> }
  | { type: 'UPDATE_NOTE'; payload: NoteEntry }
  | { type: 'DELETE_NOTE'; payload: string }
  | { type: 'LOAD_STATE'; payload: AppState }
  | { type: 'UPDATE_DSA_PROGRESS'; payload: Partial<DSAUserProgress> & { problemId: string } }
  | { type: 'START_DSA_SESSION'; payload: string }
  | { type: 'STOP_DSA_SESSION' };

function reducer(state: AppState, action: Action): AppState {
  switch (action.type) {
    case 'SET_DATE':
      return { ...state, currentDate: action.payload };

    case 'ADD_TASK':
      return { ...state, tasks: [...state.tasks, { ...action.payload, id: generateId() }] };

    case 'TOGGLE_TASK':
      return {
        ...state,
        tasks: state.tasks.map((t) =>
          t.id === action.payload ? { ...t, completed: !t.completed } : t
        ),
      };

    case 'DELETE_TASK':
      return { ...state, tasks: state.tasks.filter((t) => t.id !== action.payload) };

    case 'EDIT_TASK':
      return {
        ...state,
        tasks: state.tasks.map((t) => (t.id === action.payload.id ? action.payload : t)),
      };

    case 'ADD_HABIT':
      return { ...state, habits: [...state.habits, { ...action.payload, id: generateId() }] };

    case 'UPDATE_HABIT':
      return {
        ...state,
        habits: state.habits.map((h) => (h.id === action.payload.id ? action.payload : h)),
      };

    case 'DELETE_HABIT':
      return { ...state, habits: state.habits.filter((h) => h.id !== action.payload) };

    case 'ADD_JOURNAL': {
      const newJournal: JournalEntry = {
        ...action.payload,
        id: generateId(),
        createdAt: new Date().toISOString(),
      };
      return { ...state, journals: [...state.journals, newJournal] };
    }

    case 'UPDATE_JOURNAL':
      return {
        ...state,
        journals: state.journals.map((j) => (j.id === action.payload.id ? action.payload : j)),
      };

    case 'ADD_NOTE': {
      const now = new Date().toISOString();
      const newNote: NoteEntry = {
        ...action.payload,
        id: generateId(),
        createdAt: now,
        updatedAt: now,
      };
      return { ...state, notes: [...state.notes, newNote] };
    }

    case 'UPDATE_NOTE':
      return {
        ...state,
        notes: state.notes.map((n) =>
          n.id === action.payload.id ? { ...action.payload, updatedAt: new Date().toISOString() } : n
        ),
      };

    case 'DELETE_NOTE':
      return { ...state, notes: state.notes.filter((n) => n.id !== action.payload) };

    case 'UPDATE_DSA_PROGRESS': {
      const { problemId, ...updates } = action.payload;
      const current = state.dsaProgress[problemId] || { problemId, status: 'not_started' };
      return {
        ...state,
        dsaProgress: {
          ...state.dsaProgress,
          [problemId]: { ...current, ...updates },
        },
      };
    }

    case 'START_DSA_SESSION':
      return {
        ...state,
        dsaActiveSession: { problemId: action.payload, startTime: new Date().toISOString() },
        dsaProgress: {
          ...state.dsaProgress,
          [action.payload]: {
            ...(state.dsaProgress[action.payload] || { problemId: action.payload, status: 'not_started' }),
            status: 'in_progress',
          },
        },
      };

    case 'STOP_DSA_SESSION': {
      if (!state.dsaActiveSession) return state;
      const { problemId, startTime } = state.dsaActiveSession;
      const endTime = new Date();
      const sessionSeconds = Math.floor((endTime.getTime() - new Date(startTime).getTime()) / 1000);
      
      const current = state.dsaProgress[problemId] || { problemId, status: 'in_progress' };
      return {
        ...state,
        dsaActiveSession: null,
        dsaProgress: {
          ...state.dsaProgress,
          [problemId]: {
            ...current,
            totalTime: (current.totalTime || 0) + sessionSeconds,
            attempts: (current.attempts || 0) + 1,
            lastWorkedAt: endTime.toISOString(),
          },
        },
      };
    }

    case 'LOAD_STATE':
      return {
        ...action.payload,
        dsaTopics: action.payload.dsaTopics ?? initialDsaTopics,
      };

    default:
      return state;
  }
}

// ---- Computed Values ----
export function getTasksForDate(state: AppState, date: string): Task[] {
  return state.tasks.filter((t) => t.date === date);
}

export function getHabitsForDate(state: AppState, date: string): HabitEntry[] {
  return state.habits.filter((h) => h.date === date);
}

export function getJournalForDate(state: AppState, date: string): JournalEntry | undefined {
  return state.journals.find((j) => j.date === date);
}

export function getProgress(tasks: Task[]): number {
  if (tasks.length === 0) return 0;
  return Math.round((tasks.filter((t) => t.completed).length / tasks.length) * 100);
}

export function getStreak(habits: HabitEntry[], category: HabitCategory): number {
  const dates = habits
    .filter((h) => h.category === category)
    .map((h) => h.date)
    .sort()
    .reverse();

  if (dates.length === 0) return 0;

  let streak = 0;
  const today = new Date();

  for (let i = 0; i < 365; i++) {
    const checkDate = new Date(today);
    checkDate.setDate(checkDate.getDate() - i);
    const dateStr = checkDate.toISOString().split('T')[0];

    if (dates.includes(dateStr)) {
      streak++;
    } else if (i > 0) {
      break;
    }
  }

  return streak;
}

export function getWeekDots(habits: HabitEntry[], category: HabitCategory): boolean[] {
  const dots: boolean[] = [];
  const today = new Date();

  for (let i = 6; i >= 0; i--) {
    const checkDate = new Date(today);
    checkDate.setDate(checkDate.getDate() - i);
    const dateStr = checkDate.toISOString().split('T')[0];
    dots.push(habits.some((h) => h.category === category && h.date === dateStr));
  }

  return dots;
}

export function getFocusTime(tasks: Task[]): string {
  let totalMinutes = 0;
  tasks
    .filter((t) => t.completed && t.duration)
    .forEach((t) => {
      const match = t.duration?.match(/(\d+)/);
      if (match) totalMinutes += parseInt(match[1], 10);
    });

  if (totalMinutes === 0) return '0m';
  const hrs = Math.floor(totalMinutes / 60);
  const mins = totalMinutes % 60;
  return hrs > 0 ? `${hrs}h ${mins}m` : `${mins}m`;
}

// ---- Context ----
interface AppContextType {
  state: AppState;
  dispatch: React.Dispatch<Action>;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

const STORAGE_KEY = 'nukelife-state';

function loadFromStorage(): AppState | null {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      return JSON.parse(stored);
    }
  } catch {
    // ignore parse errors
  }
  return null;
}

function saveToStorage(state: AppState): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // ignore storage errors
  }
}

export function AppProvider({ children }: { children: ReactNode }) {
  const savedState = loadFromStorage();
  const mergedState = savedState 
    ? { ...initialState, ...savedState, dsaProgress: savedState.dsaProgress ?? {}, dsaActiveSession: savedState.dsaActiveSession ?? null } 
    : initialState;
  const [state, dispatch] = useReducer(reducer, mergedState);

  useEffect(() => {
    saveToStorage(state);
  }, [state]);

  return (
    <AppContext.Provider value={{ state, dispatch }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (!context) {
    throw new Error('useApp must be used within AppProvider');
  }
  return context;
}

export { getToday, generateId };
