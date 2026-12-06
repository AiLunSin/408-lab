import type { UnitContent } from './types';

const STARTER = `// 归并排序：返回升序排序的新数组（分治 + 合并两个有序子数组）。
function solve(arr) {
  const a = arr.slice();
  // TODO: 分治，递归排序左右半，再合并
  return a;
}
`;

export const mergeSortUnit: UnitContent = {
  id: 'ds-merge-sort',
  title: '归并排序',
  course: '数据结构',
  chapter: '排序',
  level: 'basic',
  summary:
    '归并排序采用分治：把序列不断二分，直到长度 1，再两两合并有序子序列。稳定，时间 O(n log n)，需 O(n) 辅助空间。',
  syllabus: [{ syllabusId: 'C-DS-08-09', text: '归并排序：二路归并分治、O(n log n)、空间 O(n)、稳定' }],
  explain: {
    paragraphs: [
      '归并排序把数组二分到只剩一个元素（天然有序），再自底向上两两合并：每次合并两个有序子数组，得到一个更大的有序数组。',
      '合并时用双指针比较两段的首元素，较小者先放入辅助数组，保证整体有序且稳定。',
      '时间复杂度 O(n log n)，空间 O(n)（辅助数组），稳定。归并趟数约 ⌈log2 n⌉，也常用于链表排序与外部排序。',
    ],
    points: [
      '分治：二分到单元素，再两两合并。',
      '合并两个有序段用双指针。',
      '时间 O(n log n)，空间 O(n)，稳定。',
      '适合链表与外部排序。',
    ],
  },
  viz: 'array',
  vizData: {
    cells: [3, 1, 4, 2],
    steps: [
      { text: '初始 [3,1,4,2]，二分 → [3,1] 与 [4,2]。', cells: [3, 1, 4, 2], highlight: [] },
      { text: '[3,1] 合并为 [1,3]；[4,2] 合并为 [2,4]。', cells: [1, 3, 2, 4], highlight: [0, 1] },
      { text: '合并 [1,3] 与 [2,4] → [1,2,3,4]。', cells: [1, 2, 3, 4], highlight: [0, 1, 2, 3] },
    ],
  },
  exercise: {
    kind: 'function',
    id: 'ds-merge-sort-01',
    title: '实现归并排序',
    statement: '实现 solve(arr)：返回将 arr 升序排序后的新数组。请用归并排序（分治 + 合并）实现，不要直接调用内置 sort。',
    entry: 'solve',
    starter: STARTER,
    language: 'js',
    tests: [
      { name: '基本', args: [[3, 1, 4, 2]], expected: [1, 2, 3, 4] },
      { name: '多元素', args: [[5, 2, 9, 1]], expected: [1, 2, 5, 9] },
      { name: '空数组', args: [[]], expected: [] },
      { name: '含重复', args: [[2, 2, 1]], expected: [1, 2, 2] },
    ],
    hints: [
      'mergeSort(a)：长度<=1 直接返回；否则取 mid，递归排序左右两半。',
      'merge(left,right)：双指针依次比较首元素，较小者先入结果。',
      '相等时取左边元素可保持稳定。',
    ],
  },
  quiz: [
    {
      id: 'q1',
      stem: '归并排序的额外空间复杂度是？',
      options: ['O(1)', 'O(log n)', 'O(n)', 'O(n²)'],
      answer: 2,
      explain: '合并时需要 O(n) 辅助数组。',
      syllabusId: 'C-DS-08-09',
    },
    {
      id: 'q2',
      stem: '归并排序是稳定排序吗？',
      options: ['稳定', '不稳定', '取决于实现', '只对链表稳定'],
      answer: 0,
      explain: '合并时相等元素取左侧，可保持相对次序，因此稳定。',
      syllabusId: 'C-DS-08-09',
    },
  ],
};