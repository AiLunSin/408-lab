import type { UnitContent } from './types';

const STARTER = `// 排序算法综合比较：给定算法名，返回 [时间复杂度量级, 额外空间量级, 是否稳定]。
// 时间量级：'n2' 表示 O(n²)，'nlogn' 表示 O(n log n)；
// 空间量级：'1' 表示 O(1)，'logn' 表示 O(log n)，'n' 表示 O(n)；
// 稳定性：true 为稳定，false 为不稳定。
// 未收录的算法返回 ['none', 'none', false]。
function solve(name) {
  // TODO: 查表返回该排序算法的 [时间量级, 空间量级, 稳定性]
  return ['none', 'none', false];
}
`;

export const sortComparisonUnit: UnitContent = {
  id: 'ds-sort-comparison',
  title: '排序算法综合比较',
  course: '数据结构',
  chapter: '排序',
  level: 'advanced',
  summary:
    '常用内部排序可按平均时间复杂度分为 O(n²)（冒泡、插入、选择）与 O(n log n)（归并、快速、堆）两类。稳定性上，冒泡、插入、归并稳定，选择、快速、堆不稳定；额外空间上，归并需 O(n)，快速需 O(log n) 递归栈，其余为 O(1)。掌握“时间—空间—稳定性”三维对照是排序选择题与场景选型的核心。',
  syllabus: [
    {
      syllabusId: 'C-DS-08-12',
      text: '排序算法综合比较：时间复杂度、空间复杂度、稳定性、适用场景',
    },
  ],
  explain: {
    paragraphs: [
      '排序算法的综合比较通常关注三个维度：时间复杂度（最好/最坏/平均）、空间复杂度（额外辅助空间）以及稳定性。所谓稳定，是指排序前后相等元素的相对次序保持不变；当需要按多个关键字排序或保留原始顺序时，稳定性很关键。',
      '按平均时间复杂度划分：冒泡、插入、选择排序都是 O(n²) 级；归并、快速、堆排序都是 O(n log n) 级。虽然同为 O(n²)，插入排序在数据基本有序时接近 O(n)，而选择排序的比较次数固定、交换次数少，这是它们的适用差异。',
      '空间复杂度方面：冒泡、插入、选择、堆排序都只需常数级辅助空间 O(1)，属于原地排序；归并排序需要与原数组同规模的辅助数组，空间为 O(n)；快速排序递归调用需要栈空间，平均 O(log n)，最坏 O(n)。',
      '稳定性方面：冒泡排序与插入排序在实现得当时是稳定的；归并排序在合并时优先取左侧元素也可保持稳定；选择排序在交换时会打乱相等元素相对次序，不稳定；快速排序的分区交换和堆排序的堆调整都会破坏相对次序，二者都不稳定。',
      '场景选型：数据量小或基本有序用插入排序；要求稳定且能接受额外空间用归并排序；追求平均性能、可接受不稳定用快速排序；要求最坏也稳定在 O(n log n) 且空间受限可用堆排序。本单元把上述结论整理成可查询的对照表。',
    ],
    points: [
      'O(n²)：冒泡、插入、选择；O(n log n)：归并、快速、堆。',
      '稳定性：冒泡、插入、归并稳定；选择、快速、堆不稳定。',
      '额外空间：归并 O(n)；快速 O(log n)；其余 O(1)。',
      '选择排序不稳定而插入排序稳定，二者常被混淆。',
    ],
  },
  viz: 'array',
  vizData: {
    cells: [0, 0, 0, 0, 0, 0],
    steps: [
      {
        text: '按【冒泡, 插入, 选择, 归并, 快速, 堆】记录稳定性：1 稳定、0 不稳定。',
        cells: [0, 0, 0, 0, 0, 0],
        highlight: [],
      },
      {
        text: '冒泡排序：稳定，平均 O(n²)。',
        cells: [1, 0, 0, 0, 0, 0],
        highlight: [0],
      },
      {
        text: '插入排序：稳定，平均 O(n²)。',
        cells: [1, 1, 0, 0, 0, 0],
        highlight: [1],
      },
      {
        text: '选择排序：不稳定，平均 O(n²)。',
        cells: [1, 1, 0, 0, 0, 0],
        highlight: [2],
      },
      {
        text: '归并排序：稳定，平均 O(n log n)，需 O(n) 辅助空间。',
        cells: [1, 1, 0, 1, 0, 0],
        highlight: [3],
      },
      {
        text: '快速排序：不稳定，平均 O(n log n)，递归栈 O(log n)。',
        cells: [1, 1, 0, 1, 0, 0],
        highlight: [4],
      },
      {
        text: '堆排序：不稳定，平均 O(n log n)，原地 O(1)。',
        cells: [1, 1, 0, 1, 0, 0],
        highlight: [5],
      },
    ],
  },
  exercise: {
    kind: 'function',
    id: 'ds-sort-comparison-01',
    title: '查询常见排序算法的时间、空间与稳定性',
    statement:
      "实现 solve(name)，返回 [timeOrder, spaceOrder, stable]。timeOrder 用 'n2'（O(n²)）或 'nlogn'（O(n log n)）；spaceOrder 用 '1'（O(1)）、'logn'（O(log n)）或 'n'（O(n)）；stable 为布尔。支持：冒泡排序→['n2','1',true]、插入排序→['n2','1',true]、选择排序→['n2','1',false]、归并排序→['nlogn','n',true]、快速排序→['nlogn','logn',false]、堆排序→['nlogn','1',false]。未收录的算法返回 ['none','none',false]。",
    entry: 'solve',
    starter: STARTER,
    language: 'js',
    tests: [
      { name: '冒泡排序', args: ['冒泡排序'], expected: ['n2', '1', true] },
      { name: '插入排序', args: ['插入排序'], expected: ['n2', '1', true] },
      { name: '选择排序', args: ['选择排序'], expected: ['n2', '1', false] },
      { name: '归并排序', args: ['归并排序'], expected: ['nlogn', 'n', true] },
      { name: '快速排序', args: ['快速排序'], expected: ['nlogn', 'logn', false] },
      { name: '堆排序', args: ['堆排序'], expected: ['nlogn', '1', false] },
      { name: '未收录算法', args: ['希尔排序'], expected: ['none', 'none', false] },
    ],
    hints: [
      '用对象建立算法名到 [时间量级, 空间量级, 稳定性] 的映射表。',
      '归并排序额外空间为 O(n)，快速排序为 O(log n)，其余为 O(1)。',
      '选择、快速、堆不稳定；冒泡、插入、归并稳定。',
      '未收录算法返回 [\\"none\\", \\"none\\", false]。',
    ],
  },
  quiz: [
    {
      id: 'ds-sort-comparison-q1',
      stem: '下列排序算法中，平均时间复杂度为 O(n log n) 且属于稳定排序的是？',
      options: ['快速排序', '归并排序', '堆排序', '选择排序'],
      answer: 1,
      explain: '归并排序平均 O(n log n) 且稳定；快速排序、堆排序、选择排序都不稳定。',
      syllabusId: 'C-DS-08-12',
    },
    {
      id: 'ds-sort-comparison-q2',
      stem: '冒泡排序、插入排序、选择排序三者中，属于不稳定排序的是？',
      options: ['冒泡排序', '插入排序', '选择排序', '三者都稳定'],
      answer: 2,
      explain: '冒泡与插入排序稳定，选择排序在交换元素时会打乱相等元素的相对次序，不稳定。',
      syllabusId: 'C-DS-08-12',
    },
    {
      id: 'ds-sort-comparison-q3',
      stem: '堆排序的额外空间复杂度是？',
      options: ['O(1)', 'O(n)', 'O(log n)', 'O(n log n)'],
      answer: 0,
      explain: '堆排序在原数组上原地建堆与调整，额外空间为 O(1)；归并排序才是 O(n)。',
      syllabusId: 'C-DS-08-12',
    },
  ],
};