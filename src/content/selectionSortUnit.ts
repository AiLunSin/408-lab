import type { UnitContent } from './types';

const STARTER = `// 简单选择排序：返回升序新数组（每趟从未排序区选最小元素放到当前位）。不要用内置 sort。
function solve(arr) {
  const a = arr.slice();
  // TODO
  return a;
}
`;

export const selectionSortUnit: UnitContent = {
  id: 'ds-selection-sort',
  title: '简单选择排序',
  course: '数据结构',
  chapter: '排序',
  level: 'basic',
  summary:
    '简单选择排序每趟从未排序区选出最小元素，与未排序区首位交换。比较次数固定 n(n-1)/2，移动次数少；O(n²)，不稳定。',
  syllabus: [{ syllabusId: 'C-DS-08-07', text: '简单选择排序：每趟选最小、O(n²)、不稳定、移动次数少' }],
  explain: {
    paragraphs: [
      '简单选择排序把序列分成“已排序区”和“未排序区”，每趟在未排序区中找到最小元素，与未排序区的第一个元素交换。',
      '无论数据如何，比较次数都是 n(n-1)/2，因此时间 O(n²) 恒定；但交换（移动）次数较少，最多 n-1 次。',
      '简单选择排序不稳定：交换时可能把相等元素跨越打乱相对次序。',
    ],
    points: [
      '每趟选最小放到未排序区首位。',
      '比较次数固定 n(n-1)/2，O(n²)。',
      '移动次数少，不稳定。',
    ],
  },
  viz: 'array',
  vizData: {
    cells: [3, 1, 2],
    steps: [
      { text: '初始 [3,1,2]，第 1 趟在全部中选最小 1，与首位 3 交换 → [1,3,2]。', cells: [1, 3, 2], highlight: [0] },
      { text: '第 2 趟在 [3,2] 中选最小 2，与 3 交换 → [1,2,3]。', cells: [1, 2, 3], highlight: [1, 2] },
      { text: '完成，升序 [1,2,3]。', cells: [1, 2, 3], highlight: [0, 1, 2] },
    ],
  },
  exercise: {
    kind: 'function',
    id: 'ds-selection-sort-01',
    title: '实现简单选择排序',
    statement: '实现 solve(arr)：返回将 arr 升序排序后的新数组。请用简单选择排序实现，不要直接调用内置 sort。',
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
      '外层 i 从 0 到 n-2，记录最小元素下标 minIdx。',
      '内层 j 从 i+1 到 n-1 找更小者更新 minIdx。',
      '若 minIdx !== i 则交换 a[i] 与 a[minIdx]。',
    ],
  },
  quiz: [
    {
      id: 'q1',
      stem: '简单选择排序的比较次数是？',
      options: ['取决于数据是否有序', '固定 n(n-1)/2', '固定 n-1', '固定 n log n'],
      answer: 1,
      explain: '无论数据如何都要两两比较，比较次数固定为 n(n-1)/2。',
      syllabusId: 'C-DS-08-07',
    },
    {
      id: 'q2',
      stem: '简单选择排序是稳定排序吗？',
      options: ['稳定', '不稳定', '取决于数据', '只对整数稳定'],
      answer: 1,
      explain: '交换可能跨越相等元素，打乱相对次序，故不稳定。',
      syllabusId: 'C-DS-08-07',
    },
  ],
};