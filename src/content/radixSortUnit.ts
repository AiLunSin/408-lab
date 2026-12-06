import type { UnitContent } from './types';

const STARTER = `// 基数排序（LSD，最低位优先）：返回升序排序后的新数组，arr 为非负整数。
// 每一轮按某一位数字分配到 0~9 号桶，再按桶号顺序收集，位数从个位到最高位。
function solve(arr) {
  // TODO: 按最低位到最高位，逐位分配与收集
  return arr.slice();
}
`;

export const radixSortUnit: UnitContent = {
  id: 'ds-radix-sort',
  title: '基数排序（LSD）',
  course: '数据结构',
  chapter: '排序',
  level: 'advanced',
  summary:
    '基数排序不比较元素大小，而是按位“分配-收集”：从最低位到最高位，每一轮把元素分到 0~9 号桶再顺序收回，最终整体有序。时间 O(d(n+r))，稳定，空间 O(r)。',
  syllabus: [
    {
      syllabusId: 'C-DS-08-10',
      text: '基数排序：最低位优先（LSD）分配-收集、O(d(n+r))、空间 O(r)、稳定',
    },
  ],
  explain: {
    paragraphs: [
      '基数排序（Radix Sort）是一种非比较排序。它把关键字看成由若干位组成的数，从最低位（个位）到最高位逐位处理，每一位执行一次“分配-收集”。',
      '分配：按当前位的数字（0~9）把元素放入对应的 10 个桶；收集：从 0 号桶到 9 号桶，按桶内原有顺序依次取出，拼成新序列。',
      '为什么从低位开始（LSD，Least Significant Digit first）也能正确？因为每一轮收集是稳定的：低位相同的元素保持上一轮确定的相对次序，所以高位处理完后，高位相同者低位仍有序。',
      '设关键字有 d 位、基数为 r（十进制 r=10）、元素 n 个，则时间 O(d(n+r))，空间为 r 个桶（链式实现 O(n+r)），且是稳定排序。相比 O(n log n) 的比较排序，当 d 较小时基数排序更快。',
    ],
    points: [
      'LSD：从最低位开始，逐位“分配-收集”。',
      '每一轮必须稳定，否则高位处理后低位次序会被打乱。',
      '时间 O(d(n+r))，空间 O(r)（数组桶）/ O(n+r)（链式桶）。',
      '稳定排序；适合位数不多、范围较小的整数或字符串。',
    ],
  },
  viz: 'array',
  vizData: {
    cells: [170, 45, 75, 90, 802, 24, 2, 66],
    steps: [
      { text: '初始序列 [170,45,75,90,802,24,2,66]，按个位分配。', cells: [170, 45, 75, 90, 802, 24, 2, 66], highlight: [] },
      { text: '个位分配后收集：0 桶[170,90]、2 桶[802,2]、4 桶[24]、5 桶[45,75]、6 桶[66]。', cells: [170, 90, 802, 2, 24, 45, 75, 66], highlight: [0, 1, 2, 3, 4, 5, 6, 7] },
      { text: '再按十位、百位分配收集，最终得到整体有序序列。', cells: [2, 24, 45, 66, 75, 90, 170, 802], highlight: [0, 1, 2, 3, 4, 5, 6, 7] },
    ],
  },
  exercise: {
    kind: 'function',
    id: 'ds-radix-sort-01',
    title: '实现基数排序（LSD）',
    statement:
      '实现 solve(arr)：返回把 arr 升序排序后的新数组。arr 中的元素均为非负整数。请用基数排序（LSD，从最低位起逐位分配-收集）实现，不要直接调用内置 sort。',
    entry: 'solve',
    starter: STARTER,
    language: 'js',
    tests: [
      {
        name: '三位数混合',
        args: [[170, 45, 75, 90, 802, 24, 2, 66]],
        expected: [2, 24, 45, 66, 75, 90, 170, 802],
      },
      { name: '含重复', args: [[3, 1, 4, 1, 5, 9, 2, 6]], expected: [1, 1, 2, 3, 4, 5, 6, 9] },
      { name: '空数组', args: [[]], expected: [] },
      { name: '含 0', args: [[0, 0, 1]], expected: [0, 0, 1] },
      { name: '位数不同', args: [[1000, 1, 100, 10]], expected: [1, 10, 100, 1000] },
    ],
    hints: [
      '先求数组最大值，确定需要处理到哪一位（位数）。',
      '每一轮按 (x / exp) % 10 的余数把元素放入 0~9 号桶。',
      '按桶号 0→9 依次取回并写回数组，exp 每次乘 10，直到超过最大值。',
    ],
  },
  quiz: [
    {
      id: 'q1',
      stem: '基数排序（LSD）每一轮的处理顺序是？',
      options: ['从最高位到最低位', '从最低位到最高位', '随机选取一位', '只处理个位'],
      answer: 1,
      explain: 'LSD 为最低位优先，从个位开始逐位处理。',
      syllabusId: 'C-DS-08-10',
    },
    {
      id: 'q2',
      stem: '基数排序每一轮的“收集”为什么必须稳定？',
      options: [
        '为了减少比较次数',
        '保证高位相同的元素保留已排好的低位次序',
        '为了节省空间',
        '为了处理负数',
      ],
      answer: 1,
      explain: '收集稳定才能保住上一轮低位的相对次序，使最终结果正确。',
      syllabusId: 'C-DS-08-10',
    },
    {
      id: 'q3',
      stem: '对 n 个 d 位、基数为 r 的关键字，基数排序的时间复杂度是？',
      options: ['O(n log n)', 'O(n²)', 'O(d(n+r))', 'O(log n)'],
      answer: 2,
      explain: '共 d 轮，每轮分配与收集 O(n+r)，总时间 O(d(n+r))。',
      syllabusId: 'C-DS-08-10',
    },
  ],
};