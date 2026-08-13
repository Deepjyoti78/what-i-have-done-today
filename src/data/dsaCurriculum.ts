export type DSADifficulty = "easy" | "medium" | "hard";

export type DSAProblem = {
  id: string;
  title: string;
  slug: string;
  difficulty: DSADifficulty;
  topicId: string;

  question?: string;
  examples?: string[];
  constraints?: string[];

  platform?: string;
  externalUrl?: string;
};

export type DSATopic = {
  id: string;
  name: string;
  slug: string;
  description?: string;
  problems: DSAProblem[];
};

export const dsaCurriculum: DSATopic[] = [
  {
    id: 'topic-arrays',
    name: 'Arrays',
    slug: 'arrays',
    description: 'Fundamental data structure for contiguous memory storage.',
    problems: [
      {
        id: 'prob-two-sum',
        title: 'Two Sum',
        slug: 'two-sum',
        difficulty: 'easy',
        topicId: 'topic-arrays',
        question: 'Given an array of integers nums and an integer target, return indices of the two numbers such that they add up to target.',
        constraints: ['2 <= nums.length <= 10^4', '-10^9 <= nums[i] <= 10^9', '-10^9 <= target <= 10^9']
      },
      {
        id: 'prob-best-time-stock',
        title: 'Best Time to Buy and Sell Stock',
        slug: 'best-time-to-buy-and-sell-stock',
        difficulty: 'easy',
        topicId: 'topic-arrays'
      },
      {
        id: 'prob-3sum',
        title: '3Sum',
        slug: '3sum',
        difficulty: 'medium',
        topicId: 'topic-arrays'
      },
      {
        id: 'prob-container-most-water',
        title: 'Container With Most Water',
        slug: 'container-with-most-water',
        difficulty: 'medium',
        topicId: 'topic-arrays'
      },
      {
        id: 'prob-trapping-rain-water',
        title: 'Trapping Rain Water',
        slug: 'trapping-rain-water',
        difficulty: 'hard',
        topicId: 'topic-arrays'
      },
      {
        id: 'prob-reverse-pairs',
        title: 'Reverse Pairs',
        slug: 'reverse-pairs',
        difficulty: 'hard',
        topicId: 'topic-arrays',
        question: 'Given an integer array nums, return the number of reverse pairs in the array.\nA reverse pair is a pair (i, j) where: 0 <= i < j < nums.length and nums[i] > 2 * nums[j].'
      },
      {
        id: 'prob-first-missing-positive',
        title: 'First Missing Positive',
        slug: 'first-missing-positive',
        difficulty: 'hard',
        topicId: 'topic-arrays'
      }
    ]
  },
  {
    id: 'topic-binary-search',
    name: 'Binary Search',
    slug: 'binary-search',
    problems: []
  },
  {
    id: 'topic-strings',
    name: 'Strings',
    slug: 'strings',
    problems: [
      {
        id: 'prob-valid-palindrome',
        title: 'Valid Palindrome',
        slug: 'valid-palindrome',
        difficulty: 'easy',
        topicId: 'topic-strings'
      },
      {
        id: 'prob-longest-substring',
        title: 'Longest Substring Without Repeating Characters',
        slug: 'longest-substring-without-repeating-characters',
        difficulty: 'medium',
        topicId: 'topic-strings'
      }
    ]
  },
  {
    id: 'topic-linked-list',
    name: 'Linked List',
    slug: 'linked-list',
    problems: [
      {
        id: 'prob-reverse-linked-list',
        title: 'Reverse Linked List',
        slug: 'reverse-linked-list',
        difficulty: 'easy',
        topicId: 'topic-linked-list'
      },
      {
        id: 'prob-merge-two-sorted-lists',
        title: 'Merge Two Sorted Lists',
        slug: 'merge-two-sorted-lists',
        difficulty: 'easy',
        topicId: 'topic-linked-list'
      },
      {
        id: 'prob-lru-cache',
        title: 'LRU Cache',
        slug: 'lru-cache',
        difficulty: 'medium',
        topicId: 'topic-linked-list'
      },
      {
        id: 'prob-reverse-nodes-k-group',
        title: 'Reverse Nodes in k-Group',
        slug: 'reverse-nodes-in-k-group',
        difficulty: 'hard',
        topicId: 'topic-linked-list'
      }
    ]
  },
  {
    id: 'topic-recursion',
    name: 'Recursion',
    slug: 'recursion',
    problems: []
  },
  {
    id: 'topic-bit-manipulation',
    name: 'Bit Manipulation',
    slug: 'bit-manipulation',
    problems: []
  },
  {
    id: 'topic-stack-and-queues',
    name: 'Stack and Queues',
    slug: 'stack-and-queues',
    problems: []
  },
  {
    id: 'topic-sliding-windows-2-pointer',
    name: 'Sliding Windows and 2 Pointer',
    slug: 'sliding-windows-2-pointer',
    problems: []
  },
  {
    id: 'topic-heap',
    name: 'Heap',
    slug: 'heap',
    problems: []
  },
  {
    id: 'topic-greedy-algorithm',
    name: 'Greedy Algorithm',
    slug: 'greedy-algorithm',
    problems: []
  },
  {
    id: 'topic-binary-tree',
    name: 'Binary Tree',
    slug: 'binary-tree',
    problems: [
      {
        id: 'prob-max-depth-binary-tree',
        title: 'Maximum Depth of Binary Tree',
        slug: 'maximum-depth-of-binary-tree',
        difficulty: 'easy',
        topicId: 'topic-binary-tree'
      },
      {
        id: 'prob-binary-tree-level-order',
        title: 'Binary Tree Level Order Traversal',
        slug: 'binary-tree-level-order-traversal',
        difficulty: 'medium',
        topicId: 'topic-binary-tree'
      },
      {
        id: 'prob-serialize-deserialize-binary-tree',
        title: 'Serialize and Deserialize Binary Tree',
        slug: 'serialize-and-deserialize-binary-tree',
        difficulty: 'hard',
        topicId: 'topic-binary-tree'
      }
    ]
  },
  {
    id: 'topic-binary-search-tree',
    name: 'Binary Search Tree',
    slug: 'binary-search-tree',
    problems: []
  },
  {
    id: 'topic-graph',
    name: 'Graph',
    slug: 'graph',
    problems: []
  },
  {
    id: 'topic-dynamic-programming',
    name: 'Dynamic Programming',
    slug: 'dynamic-programming',
    problems: []
  }
];

// Helper functions for easy lookup
export const getTopicBySlug = (slug: string): DSATopic | undefined => {
  return dsaCurriculum.find((t) => t.slug === slug);
};

export const getProblemBySlug = (topicSlug: string, problemSlug: string): DSAProblem | undefined => {
  const topic = getTopicBySlug(topicSlug);
  if (!topic) return undefined;
  return topic.problems.find((p) => p.slug === problemSlug);
};
