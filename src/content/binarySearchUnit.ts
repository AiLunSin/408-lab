import type { UnitContent } from './types';

const STARTER = `// 折半查找（二分）：在升序数组 arr 中查找 target，返回下标，找不到返回 -1。
// TODO: 维护 left/right 指针，循环取 mid 与 target 比较并收缩区间。
function solve(arr, target) {
  return -1;
}
`;

export const binarySearchUnit: UnitContent = {
  id: 'ds-binary-search',
  title: '折半查找（二分查找）',
  course: '数据结构',
  chapter: '查找',
  level: 'basic',
  summary:
    '折半查找要求表有序且顺序存储；每次取中间元素比较，将查找区间缩小一半，时间复杂度 O(log n)。',
  syllabus: [{ syllabusId: 'C-DS-07-03', text: '折半查找（二分）：有序顺序存储、判定树、ASL≈log2(n+1)-1' }],
  explain: {
    paragraphs: [
      '折半查找（二分查找）适用于有序的顺序存储表。每次比较中间元素 arr[mid]：相等则命中；目标更小则在左半区继续，更大则在右半区继续。',
      '由于每次把搜索区间缩小一半，最多比较 ⌈log2(n+1)⌉ 次，时间复杂度 O(log n)。',
      '折半查找的关键前提是“有序 + 顺序存储”（链表无法随机访问，不适合折半）。',
    ],
    points: [
      '前提：有序顺序表，支持随机访问。',
      '循环条件 left <= right；mid = floor((left+right)/2)。',
      "arr[mid]==target 命中；arr[mid]<target 则 left=mid+1；否则 right=mid-1。",
      '时间复杂度 O(log n)，平均查找长度 ASL≈log2(n+1)-1。',
    ],
  },
  viz: 'array',
  vizData: {
    cells: [1, 3, 5, 7, 9],
    steps: [
      { text: '有序数组 [1,3,5,7,9]，查找 target=5；left=0, right=4。', cells: [1, 3, 5, 7, 9], highlight: [] },
      { text: 'mid=2，arr[2]=5 恰好等于 target，命中，返回下标 2。', cells: [1, 3, 5, 7, 9], highlight: [2] },
      { text: '若查找 target=7：mid=2 得 5<7，收缩到右半区 left=3,right=4。', cells: [1, 3, 5, 7, 9], highlight: [3, 4] },
      { text: 'mid=3，arr[3]=7 命中，返回下标 3。', cells: [1, 3, 5, 7, 9], highlight: [3] },
    ],
  },
  exercise: {
    kind: 'function',
    id: 'ds-binary-search-01',
    title: '实现折半查找',
    statement:
      '实现 solve(arr, target)：arr 为升序整数数组，返回 target 的下标；找不到返回 -1。请用折半查找（二分）实现。',
    entry: 'solve',
    starter: STARTER,
    language: 'js',
    tests: [
      { name: '命中中间', args: [[1, 3, 5, 7, 9], 5], expected: 2 },
      { name: '命中左端', args: [[1, 3, 5, 7, 9], 1], expected: 0 },
      { name: '不存在', args: [[1, 3, 5, 7, 9], 4], expected: -1 },
      { name: '空数组', args: [[], 3], expected: -1 },
      { name: '命中右端', args: [[2, 4], 4], expected: 1 },
    ],
    hints: [
      '维护 left、right 两个指针，循环 while(left<=right)。',
      'mid = Math.floor((left+right)/2)。',
      'arr[mid]===target 返回 mid；arr[mid]<target 则 left=mid+1；否则 right=mid-1。',
    ],
  },
  quiz: [
    {
      id: 'q1',
      stem: '折半查找的适用前提是？',
      options: ['任意顺序存储表', '有序的顺序存储表', '有序链表', '无序链表'],
      answer: 1,
      explain: '需有序且顺序存储（可随机访问），链表不适合折半。',
      syllabusId: 'C-DS-07-03',
    },
    {
      id: 'q2',
      stem: '折半查找的时间复杂度是？',
      options: ['O(1)', 'O(log n)', 'O(n)', 'O(n log n)'],
      answer: 1,
      explain: '每次区间减半，比较次数 O(log n)。',
      syllabusId: 'C-DS-07-03',
    },
  ],
};