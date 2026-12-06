import type { UnitContent } from './types';

const STARTER = `// 堆排序：返回升序新数组（大根堆 + 反复把堆顶换到末尾）。不要用内置 sort。
function solve(arr) {
  const a = arr.slice();
  // TODO: 建大根堆，然后每次交换堆顶与末尾并向下调整
  return a;
}
`;

export const heapSortUnit: UnitContent = {
  id: 'ds-heap-sort',
  title: '堆排序',
  course: '数据结构',
  chapter: '排序',
  level: 'basic',
  summary:
    '堆排序利用大根堆（升序）反复取出最大值：先自底向上建堆 O(n)，再每次把堆顶与末尾交换并向下调整 O(log n)，整体 O(n log n)，不稳定。',
  syllabus: [{ syllabusId: 'C-DS-08-08', text: '堆排序：建堆 O(n)、调整 O(log n)、O(n log n)、不稳定' }],
  explain: {
    paragraphs: [
      '大根堆是每个结点都不小于其孩子的完全二叉树。堆排序先自底向上把数组调整成大根堆（建堆 O(n)）。',
      '排序阶段：反复把堆顶（最大值）与当前末尾交换，堆规模减一，再对新的堆顶向下调整恢复堆性质；重复直到有序。',
      '每次向下调整 O(log n)，共 n 次，故排序 O(n log n)；升序用大根堆，降序用小根堆。堆排序不稳定。',
    ],
    points: [
      '建堆：从最后一个非叶结点 ⌊n/2⌋-1 开始向前向下调整，O(n)。',
      '排序：交换堆顶与末尾，堆规模减一，再向下调整。',
      '时间 O(n log n)，空间 O(1)，不稳定。',
      '升序用大根堆。',
    ],
  },
  viz: 'array',
  vizData: {
    cells: [3, 1, 4, 2],
    steps: [
      { text: '初始 [3,1,4,2]，先建大根堆。', cells: [3, 1, 4, 2], highlight: [] },
      { text: '调整后的大根堆：[4,2,3,1]（堆顶 4 最大）。', cells: [4, 2, 3, 1], highlight: [0] },
      { text: '交换堆顶 4 与末尾 1，4 归位：[1,2,3,4]。', cells: [1, 2, 3, 4], highlight: [3] },
      { text: '对剩余堆继续调整，最终得到升序 [1,2,3,4]。', cells: [1, 2, 3, 4], highlight: [0, 1, 2, 3] },
    ],
  },
  exercise: {
    kind: 'function',
    id: 'ds-heap-sort-01',
    title: '实现堆排序',
    statement: '实现 solve(arr)：返回将 arr 升序排序后的新数组。请用堆排序（建大根堆 + 向下调整）实现，不要直接调用内置 sort。',
    entry: 'solve',
    starter: STARTER,
    language: 'js',
    tests: [
      { name: '基本', args: [[3, 1, 4, 2]], expected: [1, 2, 3, 4] },
      { name: '多元素', args: [[5, 2, 9, 1]], expected: [1, 2, 5, 9] },
      { name: '空数组', args: [[]], expected: [] },
    ],
    hints: [
      '写一个 down(i, size) 向下调整函数：比较左右孩子，与较大者交换。',
      '建堆：从 Math.floor(n/2)-1 到 0 依次 down。',
      '排序：i 从 n-1 到 1，交换 a[0] 与 a[i]，再 down(0, i)。',
    ],
  },
  quiz: [
    {
      id: 'q1',
      stem: '堆排序的时间复杂度是？',
      options: ['O(n)', 'O(n log n)', 'O(n²)', 'O(log n)'],
      answer: 1,
      explain: '建堆 O(n)，每次调整 O(log n)，共 O(n log n)。',
      syllabusId: 'C-DS-08-08',
    },
    {
      id: 'q2',
      stem: '若要升序排序，应建哪种堆？',
      options: ['大根堆', '小根堆', '都可以', '不需要堆'],
      answer: 0,
      explain: '升序排序建大根堆，每次把最大值换到末尾。',
      syllabusId: 'C-DS-08-08',
    },
  ],
};