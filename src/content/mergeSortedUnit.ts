import type { UnitContent } from './types';

const STARTER = `// 归并两个升序数组 a 与 b，返回合并后的升序数组（保留重复元素）。
// TODO: 用 i、j 两个指针分别扫描 a、b，每次取较小者放入结果，最后补上剩余部分。
function solve(a, b) {
  return [];
}
`;

export const mergeSortedUnit: UnitContent = {
  id: 'ds-merge-sorted',
  title: '合并两个有序表',
  course: '数据结构',
  chapter: '线性表',
  level: 'advanced',
  summary:
    '合并两个有序表是线性表的经典算法：用两个指针分别扫描，每次取较小元素放入结果，时间 O(n+m)、空间 O(n+m)。',
  syllabus: [
    { syllabusId: 'C-DS-02-14', text: '线性表典型应用：合并有序表、就地逆置、去重、找中间结点、判环' },
  ],
  explain: {
    paragraphs: [
      '给定两个已按升序排列的线性表 a 与 b，要把它们合并成一个仍有序的表。最直接的做法是申请一个结果表，再用两个指针 i、j 分别指向 a、b 的当前元素。',
      '每轮比较 a[i] 与 b[j]：谁小就把谁放进结果并让对应指针后移；相等时通常先取 a 的元素（保持稳定）。当其中一个表走完后，把另一个表剩余元素依次追加即可。',
      '该算法只扫描每个元素一次，时间复杂度 O(n+m)；结果需要额外空间，空间复杂度 O(n+m)。若改为在原地合并两个有序顺序表，则需要从后向前填充以腾出空间。',
    ],
    points: [
      '两个指针分别扫描两个有序表，每次取较小者。',
      '一个表走完后，直接追加另一个表的剩余元素。',
      '时间复杂度 O(n+m)，额外空间 O(n+m)。',
      '相等时取前者可保持稳定；边界要处理空表。',
    ],
  },
  viz: 'array',
  vizData: {
    cells: [1, 3, 5, 2, 4, 6],
    steps: [
      { text: 'a=[1,3,5]，b=[2,4,6]；i 指向 1，j 指向 2。', cells: [1, 3, 5, 2, 4, 6], highlight: [0, 3] },
      { text: '1 < 2，取 1 放入结果，i 后移；接着 3 > 2，取 2。', cells: [1, 3, 5, 2, 4, 6], highlight: [1, 3] },
      { text: '3 > 2 已取 2；再比较 3 与 4，取 3；比较 5 与 4，取 4。', cells: [1, 3, 5, 2, 4, 6], highlight: [1, 4] },
      { text: '依次取 5、6，结果 [1,2,3,4,5,6]。', cells: [1, 2, 3, 4, 5, 6], highlight: [0, 1, 2, 3, 4, 5] },
    ],
  },
  exercise: {
    kind: 'function',
    id: 'ds-merge-sorted-01',
    title: '实现合并两个有序数组',
    statement:
      '实现 solve(a, b)：a、b 均为升序整数数组，返回合并后的升序数组（保留重复元素）。要求使用双指针线性合并，不要直接拼接后排序。',
    entry: 'solve',
    starter: STARTER,
    language: 'js',
    tests: [
      { name: '交叉合并', args: [[1, 3, 5], [2, 4, 6]], expected: [1, 2, 3, 4, 5, 6] },
      { name: 'a 为空', args: [[], [1, 2]], expected: [1, 2] },
      { name: '保留重复', args: [[1, 1], [1]], expected: [1, 1, 1] },
      { name: '含负数与相等元素', args: [[-3, 0, 9], [0, 7]], expected: [-3, 0, 0, 7, 9] },
    ],
    hints: [
      '维护 i、j 两个指针，循环条件为 i<a.length && j<b.length。',
      'a[i] <= b[j] 时 push(a[i++])，否则 push(b[j++])。',
      '循环结束后分别把 a、b 剩余元素追加到结果。',
    ],
  },
  quiz: [
    {
      id: 'q1',
      stem: '合并两个长度分别为 n、m 的有序表，双指针算法的时间复杂度是？',
      options: ['O(n·m)', 'O(n+m)', 'O(log(n+m))', 'O(n²)'],
      answer: 1,
      explain: '每个元素最多被访问一次，总时间与两表长度之和成正比。',
      syllabusId: 'C-DS-02-14',
    },
    {
      id: 'q2',
      stem: '双指针合并时，若 a[i] <= b[j]，下一步应？',
      options: ['取 b[j] 放入结果，j 后移', '取 a[i] 放入结果，i 后移', '丢弃 a[i]', '交换 a[i] 与 b[j]'],
      answer: 1,
      explain: '为保证结果升序，应取较小者 a[i]，并让 i 后移。',
      syllabusId: 'C-DS-02-14',
    },
    {
      id: 'q3',
      stem: '两个有序表长度分别为 n、m，合并后结果表的长度是？',
      options: ['n+m-1', 'n+m', 'n', 'm'],
      answer: 1,
      explain: '合并保留全部元素（含重复），长度为 n+m。',
      syllabusId: 'C-DS-02-14',
    },
  ],
};