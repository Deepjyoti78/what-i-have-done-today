export type ProjectStatus = 'Done' | 'In progress' | 'Not started';

export interface BuildProject {
  id: string;
  title: string;
  status: ProjectStatus;
  stack: string[];
  completedCount: number;
}

export const buildProjects: BuildProject[] = [
  {
    id: '1',
    title: 'Personal Portfolio Website',
    status: 'In progress',
    stack: ['React', 'Tailwind', 'Vite'],
    completedCount: 2,
  },
  {
    id: '2',
    title: 'Daily Productivity Tracker',
    status: 'In progress',
    stack: ['React', 'TypeScript', 'Zustand'],
    completedCount: 3,
  },
  {
    id: '3',
    title: 'CLI Todo App',
    status: 'Done',
    stack: ['Node.js', 'Commander.js'],
    completedCount: 2,
  },
  {
    id: '4',
    title: 'REST API with Auth',
    status: 'Not started',
    stack: ['Express', 'JWT', 'MongoDB'],
    completedCount: 0,
  },
  {
    id: '5',
    title: 'Browser Extension',
    status: 'Not started',
    stack: ['Vanilla JS', 'Manifest V3'],
    completedCount: 0,
  },
  {
    id: '6',
    title: 'Real-time Chat App',
    status: 'Not started',
    stack: ['Socket.io', 'React', 'Node.js'],
    completedCount: 0,
  },
  {
    id: '7',
    title: 'Open Source Contribution',
    status: 'Not started',
    stack: ['GitHub', 'OSS'],
    completedCount: 0,
  },
  {
    id: '8',
    title: 'Mobile App (React Native)',
    status: 'Not started',
    stack: ['React Native', 'Expo'],
    completedCount: 0,
  },
];
