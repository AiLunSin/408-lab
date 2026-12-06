import type { UnitContent } from './types';

const STARTER = `// 希尔排序：返回升序新数组（按增量 gap 分组做插入排序，增量逐步缩小到 1）。不要用内置 sort。
function solve(arr) {
  const a = arr.slice();
  // TODO: 取增量 gap=⌊n/2⌋，每次减半，对每组做插入排序
  return a;
}
`;

export const shellSortUnit: UnitContent = {
  id: 'ds-shell-sort',
  title: '希尔排序',
  course: '数据结构',
  chapter: '排序',
  level: 'basic',
  summary:
    '希尔排序是插入排序的改进：按增量 gap 把序列分成若干子序列分别做插入排序，再逐步缩小 gap 直至 1。可让元素大步移动、快速接近有序，平均约 O(n^1.3)，是不稳定排序。',
  syllabus: [{ syllabusId: 'C-DS-08-04', text: '希尔排序：增量序列分组插入、O(n^1.3) 左右、不稳定、增量最后为 1' }],
  explain: {
    paragraphs: [
      '希尔排序又称缩小增量排序。先取一个增量 gap（如 n/2），把所有相隔 gap 的元素看作一组，在每组内做直接插入排序；然后缩小 gap（通常减半），重复分组插入，直到 gap=1 时对整体做最后一次插入排序。',
      '由于开始时 gap 大，元素可以一次移动很远，能快速消除大量逆序；随着 gap 减小，序列已基本有序，最后 gap=1 的插入排序只需少量移动，整体效率优于纯插入排序。',
      '希尔排序的时间复杂度与增量序列的选取有关，平均约 O(n^1.3)，最坏可达 O(n²)；它是不稳定排序（相等元素可能因分组跨越而改变相对次序）。',
    ],
    points: [
      '按增量 gap 分组做插入排序，gap 逐步缩小，最后必须为 1。',
      '大 gap 让元素大步移动，整体更快接近有序。',
      '平均约 O(n^1.3)，不稳定排序。',
      '增量序列影响性能，增量最后为 1 才能保证结果有序。',
    ],
  },
  viz: 'array',
  vizData: {
    cells: [5, 2, 9, 1],
    steps: [
      {
        text: '初始 [5,2,9,1]，取增量 gap=2，按位置 0,2 与 1,3 分组做插入排序。',
        cells: [5, 2, 9, 1],
        highlight: [0, 1, 2, 3],
      },
      {
        text: 'gap=2：组 (5,9) 已有序；组 (2,1) 插入后变 (1,2) → [5,1,9,2]。',
        cells: [5, 1, 9, 2],
        highlight: [1, 3],
      },
      {
        text: 'gap=1：对整体做最后一次直接插入排序 → [1,2,5,9]。',
        cells: [1, 2, 5, 9],
        highlight: [0, 1, 2, 3],
      },
      {
        text: '完成，升序 [1,2,5,9]。',
        cells: [1, 2, 5, 9],
        highlight: [0, 1, 2, 3],
      },
    ],
  },
  exercise: {
    kind: 'function',
    id: 'ds-shell-sort-01',
    title: '实现希尔排序',
    statement:
      '实现 solve(arr)：返回将 arr 升序排序后的新数组。请用希尔排序实现（按增量 gap 分组做插入排序，增量逐步减半到 1），不要直接调用内置 sort。',
    entry: 'solve',
    starter: STARTER,
    language: 'js',
    tests: [
      { name: '基本', args: [[5, 2, 9, 1]], expected: [1, 2, 5, 9] },
      { name: '含重复', args: [[3, 3, 1, 2, 1]], expected: [1, 1, 2, 3, 3] },
      { name: '逆序', args: [[9, 8, 7, 6, 5]], expected: [5, 6, 7, 8, 9] },
      { name: '空数组', args: [[]], expected: [] },
      { name: '单元素', args: [[7]], expected: [7] },
    ],
    hints: [
      '外层：for (let gap = Math.floor(n/2); gap > 0; gap = Math.floor(gap/2))。',
      '中层 i 从 gap 到 n-1，记录 temp=a[i]，用间隔 gap 向前找插入位置。',
      '内层 while (j>=0 && a[j]>temp)：a[j+gap]=a[j]; j-=gap；最后 a[j+gap]=temp。',
    ],
  },
  quiz: [
    {
      id: 'q1',
      stem: '希尔排序的基本做法是？',
      options: [
        '按增量 gap 分组做插入排序，增量逐步缩小到 1',
        '每次相邻元素比较交换',
        '每趟从未排序区选最小元素',
        '递归地把序列一分为二',
      ],
      answer: 0,
      explain: '希尔排序按增量分组做插入排序，增量逐步减半，最后 gap=1。',
      syllabusId: 'C-DS-08-04',
    },
    {
      id: 'q2',
      stem: '希尔排序是稳定排序吗？',
      options: ['稳定', '不稳定', '取决于增量序列', '只对整数稳定'],
      answer: 1,
      explain: '分组跨越可能打乱相等元素的相对次序，希尔排序不稳定。',
      syllabusId: 'C-DS-08-04',
    },
    {
      id: 'q3',
      stem: '希尔排序增量序列的最后一次增量必须为？',
      options: ['0', '1', '2', 'n'],
      answer: 1,
      explain: '最后一次必须取 gap=1，做一次普通插入排序，才能保证整体有序。',
      syllabusId: 'C-DS-08-04',
    },
  ],
};