import type { UnitContent } from './types';

const STARTER = `// 快速排序：返回升序排序的新数组（分治 + 枢轴划分实现，不要用内置 sort）。
function solve(arr) {
  const a = arr.slice();
  // TODO: 选枢轴、划分、递归排序左右子区间
  return a;
}
`;

export const quickSortUnit: UnitContent = {
  id: 'ds-quick-sort',
  title: '快速排序',
  course: '数据结构',
  chapter: '排序',
  level: 'basic',
  summary:
    '快速排序采用分治：选一个枢轴，把序列划分为“小于枢轴 / 大于枢轴”两部分，再递归排序。平均 O(n log n)，最坏 O(n²)，不稳定。',
  syllabus: [{ syllabusId: 'C-DS-08-06', text: '快速排序：分治+枢轴划分、平均 O(n log n)、最坏 O(n²)、不稳定' }],
  explain: {
    paragraphs: [
      '快速排序每一趟选一个枢轴（pivot），通过划分（partition）把比它小的放到左边、比它大的放到右边，枢轴归位到最终位置。',
      '然后对枢轴左右两个子区间递归执行同样过程，直到子区间长度为 0 或 1。',
      '平均时间复杂度 O(n log n)；若每次枢轴都取到最值（如基本有序且取端点为枢轴），会退化为 O(n²)。快速排序不稳定，递归栈空间平均 O(log n)。',
    ],
    points: [
      '分治：划分 + 递归左右子区间。',
      '划分后枢轴落到最终位置。',
      '平均 O(n log n)，最坏 O(n²)（基本有序时）。',
      '不稳定；空间 O(log n)~O(n)。',
    ],
  },
  viz: 'array',
  vizData: {
    cells: [3, 1, 4, 2],
    steps: [
      { text: '初始 [3,1,4,2]，选枢轴 pivot=3。', cells: [3, 1, 4, 2], highlight: [0] },
      { text: '划分：小于 3 的到左边，大于 3 的到右边 → [2,1,3,4]，3 归位。', cells: [2, 1, 3, 4], highlight: [2] },
      { text: '递归排序左区间 [2,1] → [1,2]；右区间 [4] 已有序。', cells: [1, 2, 3, 4], highlight: [0, 1] },
      { text: '完成，得到升序 [1,2,3,4]。', cells: [1, 2, 3, 4], highlight: [0, 1, 2, 3] },
    ],
  },
  exercise: {
    kind: 'function',
    id: 'ds-quick-sort-01',
    title: '实现快速排序',
    statement:
      '实现 solve(arr)：返回将 arr 升序排序后的新数组。请用快速排序（选枢轴 + 划分 + 递归）实现，不要直接调用内置 sort。',
    entry: 'solve',
    starter: STARTER,
    language: 'js',
    tests: [
      { name: '含重复与逆序', args: [[3, 1, 4, 2]], expected: [1, 2, 3, 4] },
      { name: '多元素', args: [[5, 2, 9, 1]], expected: [1, 2, 5, 9] },
      { name: '空数组', args: [[]], expected: [] },
      { name: '单元素', args: [[1]], expected: [1] },
    ],
    hints: [
      '递归：长度为 0/1 直接返回。',
      '选一个 pivot，把小于它的放左数组、大于等于它的放右数组，再拼接：quick(left)+[pivot]+quick(right)。',
      '也可原地 partition（双指针）以减少空间。',
    ],
  },
  quiz: [
    {
      id: 'q1',
      stem: '快速排序的平均时间复杂度是？',
      options: ['O(n)', 'O(n log n)', 'O(n²)', 'O(log n)'],
      answer: 1,
      explain: '平均 O(n log n)；最坏（如基本有序取端点为枢轴）为 O(n²)。',
      syllabusId: 'C-DS-08-06',
    },
    {
      id: 'q2',
      stem: '快速排序是稳定排序吗？',
      options: ['稳定', '不稳定', '取决于枢轴', '只对整数稳定'],
      answer: 1,
      explain: '快速排序的划分交换会打乱相等元素的相对次序，因此不稳定。',
      syllabusId: 'C-DS-08-06',
    },
  ],
};