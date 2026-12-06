import type { UnitContent } from './types';

const STARTER = `// 冒泡排序：返回升序排序的新数组（用相邻比较交换实现，不要用内置 sort）。
function solve(arr) {
  const a = arr.slice();
  // TODO: 双重循环，相邻逆序则交换；可加 flag 优化已有序情况
  return a;
}
`;

export const bubbleSortUnit: UnitContent = {
  id: 'ds-bubble-sort',
  title: '冒泡排序',
  course: '数据结构',
  chapter: '排序',
  level: 'basic',
  summary:
    '冒泡排序反复比较相邻元素、逆序则交换，每一趟把当前无序区的最值“冒”到一端。稳定，最好 O(n)、最坏 O(n²)。',
  syllabus: [{ syllabusId: 'C-DS-08-05', text: '冒泡排序：相邻交换、每趟确定最值、最好 O(n)、稳定' }],
  explain: {
    paragraphs: [
      '冒泡排序从前往后比较相邻的两个元素，若逆序（前>后）就交换。每一趟结束后，无序区中的最大值会“冒”到末尾。',
      '若某一趟没有发生任何交换，说明序列已经有序，可以提前结束（加 flag 优化），此时最好情况为 O(n)。',
      '冒泡排序稳定（相等元素不交换），最坏与平均时间复杂度 O(n²)，空间 O(1)。',
    ],
    points: [
      '相邻比较、逆序交换，每趟确定一个最值到末尾。',
      '加 flag：某趟无交换即可提前结束，最好 O(n)。',
      '稳定排序；时间 O(n²)，空间 O(1)。',
      '每趟可缩小无序区右边界。',
    ],
  },
  viz: 'array',
  vizData: {
    cells: [3, 1, 2],
    steps: [
      { text: '初始 [3,1,2]，开始第 1 趟。', cells: [3, 1, 2], highlight: [] },
      { text: '比较 3 与 1：逆序，交换 → [1,3,2]。', cells: [1, 3, 2], highlight: [0, 1] },
      { text: '比较 3 与 2：逆序，交换 → [1,2,3]。', cells: [1, 2, 3], highlight: [1, 2] },
      { text: '第 1 趟结束，最大值 3 冒到末尾；序列已有序 [1,2,3]。', cells: [1, 2, 3], highlight: [2] },
    ],
  },
  exercise: {
    kind: 'function',
    id: 'ds-bubble-sort-01',
    title: '实现冒泡排序',
    statement:
      '实现 solve(arr)：返回将 arr 升序排序后的新数组。请用冒泡排序（相邻比较交换）实现，不要直接调用内置 sort。',
    entry: 'solve',
    starter: STARTER,
    language: 'js',
    tests: [
      { name: '含逆序对', args: [[3, 1, 2]], expected: [1, 2, 3] },
      { name: '多元素', args: [[5, 2, 9, 1]], expected: [1, 2, 5, 9] },
      { name: '空数组', args: [[]], expected: [] },
      { name: '单元素', args: [[7]], expected: [7] },
      { name: '已有序', args: [[1, 2, 3]], expected: [1, 2, 3] },
    ],
    hints: [
      '外层控制趟数，内层比较相邻元素 a[j] 与 a[j+1]。',
      '若 a[j] > a[j+1] 则交换。',
      '可加 swapped 标记：某趟无交换则提前 break（最好 O(n)）。',
    ],
  },
  quiz: [
    {
      id: 'q1',
      stem: '冒泡排序是稳定排序吗？',
      options: ['稳定', '不稳定', '取决于数据', '只对整数稳定'],
      answer: 0,
      explain: '相邻比较仅在逆序时交换，相等元素不交换，因此稳定。',
      syllabusId: 'C-DS-08-05',
    },
    {
      id: 'q2',
      stem: '加 flag 优化的冒泡排序，最好情况的时间复杂度是？',
      options: ['O(1)', 'O(n)', 'O(n log n)', 'O(n²)'],
      answer: 1,
      explain: '当序列原本有序时，第一趟无交换即结束，只需 O(n)。',
      syllabusId: 'C-DS-08-05',
    },
  ],
};