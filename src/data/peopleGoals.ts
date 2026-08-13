export type RelationshipStatus = 'Active' | 'Nurturing' | 'Pending';

export interface PeopleGoal {
  id: string;
  title: string;
  status: RelationshipStatus;
  actions: string[];
  completedCount: number;
}

export const peopleGoals: PeopleGoal[] = [
  {
    id: '1',
    title: 'Deep Work Conversations',
    status: 'Active',
    actions: ['Weekly 1:1 with mentor', 'Follow-up emails'],
    completedCount: 1,
  },
  {
    id: '2',
    title: 'Network Building',
    status: 'Active',
    actions: ['LinkedIn outreach', 'Coffee chats'],
    completedCount: 1,
  },
  {
    id: '3',
    title: 'Family Quality Time',
    status: 'Nurturing',
    actions: ['Weekend calls', 'Shared activities'],
    completedCount: 1,
  },
  {
    id: '4',
    title: 'Public Speaking Practice',
    status: 'Pending',
    actions: ['Join Toastmasters', 'Mock presentations'],
    completedCount: 0,
  },
  {
    id: '5',
    title: 'Teach & Share Knowledge',
    status: 'Pending',
    actions: ['Write blog posts', 'Record short videos'],
    completedCount: 0,
  },
  {
    id: '6',
    title: 'Collaborative Projects',
    status: 'Pending',
    actions: ['Find project partners', 'Open source collaboration'],
    completedCount: 0,
  },
  {
    id: '7',
    title: 'Community Involvement',
    status: 'Pending',
    actions: ['Local meetups', 'Online communities'],
    completedCount: 0,
  },
];
