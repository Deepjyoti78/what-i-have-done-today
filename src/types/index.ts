export type Category = 'DSA' | 'BUILD' | 'BODY' | 'PEOPLE' | 'READING' | 'PLANNER';

export type Priority = 'High' | 'Medium' | 'Low';

export type HabitCategory = 'DSA' | 'BUILD' | 'BODY' | 'PEOPLE';

export interface Task {
  id: string;
  name: string;
  category: Category;
  priority: Priority;
  duration?: string;
  completed: boolean;
  date: string; // ISO date string YYYY-MM-DD
}

export interface HabitEntry {
  id: string;
  category: HabitCategory;
  value: number;
  unit: string;
  description: string;
  date: string;
}

export interface JournalEntry {
  id: string;
  date: string;
  content: string;
  mood?: string;
  createdAt: string;
}

export interface NoteEntry {
  id: string;
  title: string;
  content: string;
  createdAt: string;
  updatedAt: string;
}

export type DSAUserProgress = {
  problemId: string;
  status: "not_started" | "in_progress" | "completed";
  lastWorkedAt?: string; 
  totalTime?: number; 
  attempts?: number;
  bruteForce?: string;
  optimal?: string;
  code?: string;
  mistakes?: string;
  notes?: string;
  revisionDate?: string;
};

export interface DayData {
  date: string;
  tasks: Task[];
  habits: HabitEntry[];
  journal?: JournalEntry;
}

export interface HabitStreak {
  category: HabitCategory;
  currentStreak: number;
  weekDots: boolean[]; // last 7 days
}

export const HABIT_CATEGORIES: {
  key: HabitCategory;
  label: string;
  number: string;
  defaultUnit: string;
  icon: string;
}[] = [
  { key: 'DSA', label: 'DSA', number: '01', defaultUnit: 'problems', icon: 'code' },
  { key: 'BUILD', label: 'BUILD', number: '02', defaultUnit: 'hrs', icon: 'build' },
  { key: 'BODY', label: 'BODY', number: '03', defaultUnit: 'min', icon: 'body' },
  { key: 'PEOPLE', label: 'PEOPLE', number: '04', defaultUnit: 'conversations', icon: 'people' },
];

export const CATEGORY_COLORS: Record<Category, string> = {
  DSA: '#7A1E1E',
  BUILD: '#7A1E1E',
  BODY: '#7A1E1E',
  PEOPLE: '#7A1E1E',
  READING: '#5C1518',
  PLANNER: '#5C1518',
};
