import type { UnitContent } from './types';

const STARTER = `// 顺序表用数组模拟：删除所有值为 x 的元素，保持其余元素的相对顺序。
// 要求用双指针原地思路（空间 O(1)），最后返回有效元素组成的新数组。
function solve(arr, x) {
  let k = 0;
  for (let i = 0; i < arr.length; i += 1) {
    // TODO: 若 arr[i] !== x，则写入 arr[k] 并让 k 加 1
  }
  return arr;
}
`;

export const removeAllXUnit: UnitContent = {
  id: 'ds-remove-all-x',
  title: '顺序表原地删除所有值为 x 的元素',
  course: '数据结构',
  chapter: '线性表',
  level: 'advanced',
  summary:
    '这是 408 算法设计题的经典模型：删除顺序表中所有值为 x 的元素并保持其余元素相对顺序，要求时间 O(n)、空间 O(1)，用双指针扫描实现。',
  syllabus: [
    {
      syllabusId: 'C-DS-02-15',
      text: '线性表综合算法设计（408 真题风格）：双指针、就地操作、空间 O(1)',
    },
  ],
  explain: {
    paragraphs: [
      '顺序表删除所有值为 x 的元素，若每删除一个就整体前移，最坏会退化到 O(n²)。408 真题要求用一趟扫描的“双指针”就地完成。',
      '设置 k 表示“保留区（有效区）”的当前长度，同时它也是下一个待写入位置的下标。遍历指针 i 从左向右扫描：若 arr[i] 不等于 x，就把它写到 arr[k] 并让 k 加 1；等于 x 则跳过。',
      '遍历结束后，前 k 个元素就是保留下来的有效元素，逻辑表长变为 k；arr[k..n-1] 中的残留数据不再属于顺序表，无需清零。整个算法时间 O(n)、辅助空间 O(1)，且稳定保持相对顺序。',
    ],
    points: [
      '双指针：i 负责扫描，k 负责记录有效区长度与写入位置。',
      'arr[i] !== x 时写入 arr[k]，然后 k++；相等则跳过。',
      '结束后逻辑表长为 k，arr[k..n-1] 不再属于顺序表。',
      '时间 O(n)、空间 O(1)，并保持其余元素的相对顺序。',
    ],
  },
  viz: 'array',
  vizData: {
    cells: [3, 1, 3, 2, 3],
    steps: [
      { text: '初始 [3,1,3,2,3]，x=3，k=0，i=0。', cells: [3, 1, 3, 2, 3], highlight: [0] },
      { text: 'i=0 的值 3 等于 x，跳过；i 右移。', cells: [3, 1, 3, 2, 3], highlight: [0] },
      { text: 'i=1 的值 1 不等于 x，写入 arr[0]，k 变为 1。', cells: [1, 1, 3, 2, 3], highlight: [0, 1] },
      { text: 'i=2 的值 3 等于 x，跳过；i=3 的值 2 不等于 x，写入 arr[1]。', cells: [1, 2, 3, 2, 3], highlight: [1] },
      { text: 'i=4 的值 3 等于 x，跳过。遍历结束，k=2。', cells: [1, 2, 3, 2, 3], highlight: [0, 1] },
      { text: '有效元素为前 k 个：[1,2]。', cells: [1, 2], highlight: [] },
    ],
  },
  exercise: {
    kind: 'function',
    id: 'ds-remove-all-x-01',
    title: '删除所有值为 x 的元素',
    statement:
      '给定顺序表 arr 和值 x，删除所有值为 x 的元素并保持其余元素的相对顺序。请用双指针一趟扫描的原地思路实现，返回删除后的有效元素组成的新数组。',
    entry: 'solve',
    starter: STARTER,
    language: 'js',
    tests: [
      { name: '删除多个 x', args: [[3, 1, 3, 2, 3], 3], expected: [1, 2] },
      { name: '不存在 x', args: [[1, 2, 3], 5], expected: [1, 2, 3] },
      { name: '全部删除', args: [[1, 1, 1], 1], expected: [] },
      { name: '空表', args: [[], 7], expected: [] },
      { name: '含 0 值', args: [[0, 0, 1, 0, 2], 0], expected: [1, 2] },
    ],
    hints: [
      '用 k 记录保留元素个数，初值 0。',
      '遍历 i：若 arr[i] !== x，执行 arr[k] = arr[i] 后 k++。',
      '最后返回 arr.slice(0, k) 即可得到有效元素。',
    ],
  },
  quiz: [
    {
      id: 'q1',
      stem: '删除顺序表中所有值为 x 的元素（保持相对顺序），最优的时间与辅助空间复杂度是？',
      options: ['O(n)、O(1)', 'O(n²)、O(1)', 'O(n)、O(n)', 'O(log n)、O(1)'],
      answer: 0,
      explain: '双指针一趟扫描即可完成，时间 O(n)，只用到常数个辅助变量。',
      syllabusId: 'C-DS-02-15',
    },
    {
      id: 'q2',
      stem: '双指针算法中，k 的含义是？',
      options: ['已删除元素的个数', '保留元素个数，也是下一个写入位置', '数组总长度', 'x 出现的次数'],
      answer: 1,
      explain: 'k 既表示当前保留区的长度，也是下一个非 x 元素应写入的下标。',
      syllabusId: 'C-DS-02-15',
    },
    {
      id: 'q3',
      stem: '一趟扫描结束后，arr[k..n-1] 中的残留元素应如何理解？',
      options: ['仍属于顺序表', '不属于顺序表，逻辑上已删除', '必须清零', '需要第二次扫描确认'],
      answer: 1,
      explain: '逻辑表长已变为 k，下标 k 及之后的残留数据不再属于顺序表。',
      syllabusId: 'C-DS-02-15',
    },
  ],
};