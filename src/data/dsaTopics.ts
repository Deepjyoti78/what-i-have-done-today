export type TopicStatus = 'Done' | 'In progress' | 'Not started';

export interface DsaTopic {
  id: string;
  title: string;
  status: TopicStatus;
  subtopics: string[];
  completedCount: number;
  imageUrl?: string;
}

export const dsaTopics: DsaTopic[] = [
  {
    id: '1',
    title: 'Introduction to Programming & Flowcharts',
    status: 'Done',
    subtopics: ['Introduction to Data Structure & Algorithms', 'Intro to Time Complexity'],
    completedCount: 2,
  },
  {
    id: '2',
    title: 'Arrays',
    status: 'In progress',
    subtopics: ['Basics of Arrays', 'Array Problem Solving'],
    completedCount: 1,
  },
  {
    id: '3',
    title: 'Number System',
    status: 'Not started',
    subtopics: ['Binary and Decimal Conversion'],
    completedCount: 0,
  },
  {
    id: '4',
    title: 'Binary Search',
    status: 'Not started',
    subtopics: ['Binary Search Advanced'],
    completedCount: 0,
  },
  {
    id: '5',
    title: 'Sorting Algorithms',
    status: 'Not started',
    subtopics: ['Quick Sort and Merge Sort Theory'],
    completedCount: 0,
  },
  {
    id: '6',
    title: 'Pointers and Memory Management',
    status: 'Not started',
    subtopics: [],
    completedCount: 0,
  },
  {
    id: '7',
    title: 'Recursion',
    status: 'Not started',
    subtopics: [],
    completedCount: 0,
  },
  {
    id: '8',
    title: 'Object-Oriented Programming (OOPs)',
    status: 'Not started',
    subtopics: [],
    completedCount: 0,
  },
  {
    id: '9',
    title: 'Linked List',
    status: 'Not started',
    subtopics: [],
    completedCount: 0,
  },
  {
    id: '10',
    title: 'Stacks and Queues',
    status: 'Not started',
    subtopics: [],
    completedCount: 0,
  },
  {
    id: '11',
    title: 'Trees: Binary Trees & BSTs',
    status: 'Not started',
    subtopics: [],
    completedCount: 0,
  },
  {
    id: '12',
    title: 'Heaps & Hashmaps',
    status: 'Not started',
    subtopics: [],
    completedCount: 0,
  },
  {
    id: '13',
    title: 'Trie and String Algorithms',
    status: 'Not started',
    subtopics: [],
    completedCount: 0,
  },
  {
    id: '14',
    title: 'Backtracking',
    status: 'Not started',
    subtopics: [],
    completedCount: 0,
  },
  {
    id: '15',
    title: 'Graph & Graph Algorithms',
    status: 'Not started',
    subtopics: [],
    completedCount: 0,
  },
];
