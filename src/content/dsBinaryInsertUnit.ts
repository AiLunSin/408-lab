import type { UnitContent } from './types';

const STARTER = `// 折半插入排序：在已升序排列的数组 sorted 中，为待插入元素 x 找到插入位置。
// 采用折半查找缩小范围，返回第一个大于 x 的下标（相等元素之后插入，保证稳定）。
function solve(sorted, x) {
  // TODO: 维护 low/high，折半缩小范围，最后返回 low
  return 0;
}
`;

export const dsBinaryInsertUnit: UnitContent = {
  id: 'ds-binary-insert',
  title: '折半插入排序：插入位置的折半定位',
  course: '数据结构',
  chapter: '排序',
  level: 'advanced',
  summary:
    '折半插入排序在直接插入排序的基础上，用折半查找确定待插入元素的插入位置，把比较次数从 O(n²) 降为 O(n log n)，但元素移动次数仍为 O(n²)，算法稳定，时间复杂度仍为 O(n²)。',
  syllabus: [
    {
      syllabusId: 'C-DS-08-03',
      text: '折半插入排序：折半找插入位置，比较 O(n log n)、移动 O(n²)、稳定',
    },
  ],
  explain: {
    paragraphs: [
      '折半插入排序（Binary Insertion Sort）的框架与直接插入排序相同：把序列分为已排序的前缀和待插入的后缀，依次把后缀中的元素插入到有序前缀的正确位置。区别只在于找插入位置的方式——直接插入排序从后向前逐个比较，折半插入排序则用折半查找在有序前缀中定位。',
      '设有序前缀为 sorted[0..i-1]，待插入元素为 x。用 low=0、high=i-1 维护候选区间，每轮取 mid=(low+high)/2 向下取整：若 sorted[mid] ≤ x，说明 x 应插在 mid 之后，令 low=mid+1；否则 x 应插在 mid 之前，令 high=mid-1。当 low>high 时，low 就是插入位置。',
      '把条件写成 sorted[mid] ≤ x 而不是 <，可以让相等元素保持原有先后次序，因此折半插入排序是稳定的。若写成 sorted[mid] < x，相等元素会被插到前面，破坏稳定性。',
      '折半插入排序每趟折半查找的比较次数约为 ⌈log₂(i+1)⌉，n 趟合计 O(n log n)；但插入后仍要整体后移元素，移动次数与直接插入排序相同，最坏为 O(n²)。所以它的总时间复杂度仍是 O(n²)，空间复杂度 O(1)，属于原地排序。',
      '408 选择题常考三点：比较次数降为 O(n log n)、移动次数仍为 O(n²)、算法稳定。还要注意折半查找只适用于顺序存储的有序表，链表无法随机访问，不能直接套用折半定位。',
    ],
    points: [
      '折半插入排序 = 直接插入排序的框架 + 折半查找定位插入点。',
      '循环条件 low ≤ high，mid 向下取整；sorted[mid] ≤ x 时 low=mid+1，否则 high=mid−1。',
      '结束时 low 即插入位置，相等元素之后插入保证稳定。',
      '比较次数 O(n log n)，移动次数 O(n²)，总时间复杂度 O(n²)，空间 O(1)。',
      '只适合顺序存储的有序表，链表不能随机访问。',
    ],
  },
  viz: 'array',
  vizData: {
    cells: [1, 3, 5, 7],
    steps: [
      {
        text: '有序前缀 [1,3,5,7]，待插入 x=4。low=0，high=3，mid=1，sorted[1]=3 ≤ 4，令 low=2。',
        cells: [1, 3, 5, 7],
        highlight: [1],
      },
      {
        text: 'low=2，high=3，mid=2，sorted[2]=5 > 4，令 high=1。',
        cells: [1, 3, 5, 7],
        highlight: [2],
      },
      {
        text: '此时 low=2 > high=1，折半结束，插入位置为 low=2。',
        cells: [1, 3, 5, 7],
        highlight: [0, 1],
      },
      {
        text: '把下标 2 及之后的元素整体后移一位，在位置 2 写入 4，得到 [1,3,4,5,7]。',
        cells: [1, 3, 4, 5, 7],
        highlight: [2],
      },
      {
        text: '相等元素取 sorted[mid] ≤ x，插在相等元素之后，保持稳定。',
        cells: [1, 3, 3, 5],
        highlight: [2],
      },
    ],
  },
  exercise: {
    kind: 'function',
    id: 'ds-binary-insert-01',
    title: '折半定位插入位置',
    statement:
      '实现 solve(sorted, x)。sorted 为升序排列的数组，x 为待插入元素。按折半插入排序的方式折半查找插入位置，返回第一个大于 x 的下标（即相等元素之后插入，保证稳定）。数组为空返回 0；x 大于全部元素时返回数组长度。要求结果与逐一右移后的插入位置一致。',
    entry: 'solve',
    starter: STARTER,
    language: 'js',
    tests: [
      { name: '插入中间', args: [[1, 3, 5, 7], 4], expected: 2 },
      { name: '小于全部元素', args: [[1, 3, 5, 7], 0], expected: 0 },
      { name: '大于全部元素', args: [[1, 3, 5, 7], 8], expected: 4 },
      { name: '相等元素之后插入（稳定）', args: [[1, 3, 3, 5], 3], expected: 3 },
      { name: '空数组', args: [[], 5], expected: 0 },
      { name: '单元素且相等', args: [[2], 2], expected: 1 },
      { name: '单元素且更小', args: [[2], 1], expected: 0 },
      { name: '负数与重复值', args: [[-5, -1, -1, 0, 2], -1], expected: 3 },
    ],
    hints: [
      'low 初值 0，high 初值 sorted.length - 1。',
      '若 sorted[mid] ≤ x 则 low = mid + 1，否则 high = mid - 1。',
      '循环结束条件为 low > high，此时 low 就是插入位置。',
    ],
  },
  quiz: [
    {
      id: 'ds-binary-insert-q1',
      stem: '与直接插入排序相比，折半插入排序的改进在于？',
      options: [
        '减少了元素移动次数',
        '减少了关键字比较次数',
        '把时间复杂度降为 O(n log n)',
        '使算法变为不稳定',
      ],
      answer: 1,
      explain:
        '折半插入排序只用折半查找定位插入位置，比较次数降为 O(n log n)，但元素移动次数仍为 O(n²)，总时间复杂度仍为 O(n²)。',
      syllabusId: 'C-DS-08-03',
    },
    {
      id: 'ds-binary-insert-q2',
      stem: '折半插入排序中，为保证稳定性，折半查找的比较条件应写成？',
      options: [
        'sorted[mid] < x 时 low = mid + 1',
        'sorted[mid] ≤ x 时 low = mid + 1',
        'sorted[mid] ≥ x 时 high = mid - 1',
        'sorted[mid] = x 时立即返回 mid',
      ],
      answer: 1,
      explain:
        '取 sorted[mid] ≤ x 时令 low=mid+1，相等元素会插在其后，从而保持原有的相对次序，算法稳定。',
      syllabusId: 'C-DS-08-03',
    },
    {
      id: 'ds-binary-insert-q3',
      stem: '折半插入排序的空间复杂度和适用存储结构是？',
      options: [
        'O(n)，适用于链表',
        'O(1)，适用于顺序表',
        'O(log n)，适用于链表',
        'O(n log n)，适用于顺序表',
      ],
      answer: 1,
      explain:
        '折半插入排序是原地排序，辅助空间 O(1)；折半查找需要随机访问，只适合顺序存储的有序表，链表不能直接使用。',
      syllabusId: 'C-DS-08-03',
    },
  ],
};