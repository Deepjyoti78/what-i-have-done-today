export type WorkoutStatus = 'Done' | 'In progress' | 'Not started';

export interface BodyGoal {
  id: string;
  title: string;
  status: WorkoutStatus;
  exercises: string[];
  completedCount: number;
}

export const bodyGoals: BodyGoal[] = [
  {
    id: '1',
    title: 'Morning Cardio Routine',
    status: 'In progress',
    exercises: ['30 min run', 'Jump rope warm-up'],
    completedCount: 1,
  },
  {
    id: '2',
    title: 'Upper Body Strength',
    status: 'In progress',
    exercises: ['Push-ups', 'Pull-ups', 'Shoulder press'],
    completedCount: 2,
  },
  {
    id: '3',
    title: 'Core & Flexibility',
    status: 'Done',
    exercises: ['Plank holds', 'Stretching routine'],
    completedCount: 2,
  },
  {
    id: '4',
    title: 'Lower Body Strength',
    status: 'Not started',
    exercises: ['Squats', 'Lunges', 'Deadlifts'],
    completedCount: 0,
  },
  {
    id: '5',
    title: 'Swimming Sessions',
    status: 'Not started',
    exercises: ['Freestyle laps', 'Breathing technique'],
    completedCount: 0,
  },
  {
    id: '6',
    title: 'Meditation & Breathwork',
    status: 'Not started',
    exercises: ['10 min meditation', 'Box breathing'],
    completedCount: 0,
  },
  {
    id: '7',
    title: 'Nutrition Tracking',
    status: 'Not started',
    exercises: ['Calorie log', 'Protein intake'],
    completedCount: 0,
  },
  {
    id: '8',
    title: 'Sleep Optimization',
    status: 'Not started',
    exercises: ['8hr sleep goal', 'No screens 1hr before'],
    completedCount: 0,
  },
];
