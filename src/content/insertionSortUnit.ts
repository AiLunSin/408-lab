import type { UnitContent } from './types';

const STARTER = `// 直接插入排序：返回升序排序的新数组。把每个元素插入到前面“已排序部分”的正确位置。
function solve(arr) {
  const a = arr.slice();
  // TODO
  return a;
}
`;

export const insertionSortUnit: UnitContent = {
  id: 'ds-insertion-sort',
  title: '直接插入排序',
  course: '数据结构',
  chapter: '排序',
  level: 'basic',
  summary:
    '直接插入排序把序列分为“已排序区”和“未排序区”，每次从未排序区取一个元素，插入到已排序区的正确位置。稳定，最好 O(n)、最坏 O(n²)。',
  syllabus: [{ syllabusId: 'C-DS-08-02', text: '直接插入排序：有序区扩展、O(n²)、最好 O(n)、稳定、适合基本有序' }],
  explain: {
    paragraphs: [
      '直接插入排序维护一个“已排序区”（初始只有第一个元素）。每次取未排序区的第一个元素，在已排序区从后向前比较，找到位置并插入。',
      '若数据已基本有序，每个元素只需少量比较和移动，最好情况 O(n)；逆序时最坏 O(n²)。',
      '插入排序稳定（相等元素不改变相对次序），空间 O(1)，适合小规模或基本有序的数据。',
    ],
    points: [
      '已排序区逐步扩展，每次插入一个元素。',
      '从后向前比较，边比较边后移腾出位置。',
      '最好 O(n)、平均/最坏 O(n²)，空间 O(1)。',
      '稳定排序，适合基本有序的小数据。',
    ],
  },
  viz: 'array',
  vizData: {
    cells: [3, 1, 2],
    steps: [
      { text: '初始已排序区 [3]，未排序 [1,2]。', cells: [3, 1, 2], highlight: [0] },
      { text: '取 1 插入：[1,3] 已排序，未排序 [2]。', cells: [1, 3, 2], highlight: [0, 1] },
      { text: '取 2 插入：[1,2,3] 全部有序。', cells: [1, 2, 3], highlight: [0, 1, 2] },
    ],
  },
  exercise: {
    kind: 'function',
    id: 'ds-insertion-sort-01',
    title: '实现直接插入排序',
    statement: '实现 solve(arr)：返回将 arr 升序排序后的新数组。请用直接插入排序实现，不要直接调用内置 sort。',
    entry: 'solve',
    starter: STARTER,
    language: 'js',
    tests: [
      { name: '基本', args: [[3, 1, 2]], expected: [1, 2, 3] },
      { name: '多元素', args: [[5, 2, 9, 1]], expected: [1, 2, 5, 9] },
      { name: '空数组', args: [[]], expected: [] },
      { name: '含重复', args: [[2, 2, 1]], expected: [1, 2, 2] },
    ],
    hints: [
      '从 i=1 开始，把 a[i] 插入到 a[0..i-1] 的正确位置。',
      '用内层循环从 j=i-1 向前，遇到比 key 大的就后移一格，直到找到位置。',
      '相等元素不后移，保证稳定性。',
    ],
  },
  quiz: [
    {
      id: 'q1',
      stem: '直接插入排序是稳定排序吗？',
      options: ['稳定', '不稳定', '取决于数据', '只对整数稳定'],
      answer: 0,
      explain: '相等元素不后移、不改变相对次序，因此稳定。',
      syllabusId: 'C-DS-08-02',
    },
    {
      id: 'q2',
      stem: '直接插入排序最好情况（已基本有序）的时间复杂度是？',
      options: ['O(1)', 'O(n)', 'O(n log n)', 'O(n²)'],
      answer: 1,
      explain: '已有序时每个元素只需比较一次，整体 O(n)。',
      syllabusId: 'C-DS-08-02',
    },
  ],
};