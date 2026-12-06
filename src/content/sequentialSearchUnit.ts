import type { UnitContent } from './types';

const STARTER = `// 在数组 arr 中从左到右顺序查找 key（不得排序，也不得使用内置查找函数）。
// 参数：arr 为待查数组；key 为待查关键字。
// 返回 [index, comparisons]：
//   index 为 key 首次出现的下标（从 0 开始），未找到为 -1；
//   comparisons 为实际比较过的元素次数，未找到时等于 arr.length。
function solve(arr, key) {
  // TODO: 从下标 0 开始逐个比较，命中立即返回
  return [0, 0];
}
`;

export const sequentialSearchUnit: UnitContent = {
  id: 'ds-sequential-search',
  title: '顺序查找与平均查找长度 ASL',
  course: '数据结构',
  chapter: '查找',
  level: 'basic',
  summary:
    '顺序查找从一端逐个比较，对存储结构无特殊要求。等概率成功时平均查找长度 ASL成功=(n+1)/2；带哨兵时失败比较 n+1 次，无哨兵时为 n 次。',
  syllabus: [
    {
      syllabusId: 'C-DS-07-02',
      text: '顺序查找：无序/有序表均可，ASL 成功 (n+1)/2，失败 n+1',
    },
  ],
  explain: {
    paragraphs: [
      '顺序查找（线性查找）从表的一端开始，逐个把关键字与目标值比较，命中则返回位置，遍历结束仍未命中则查找失败。它对表是否有序没有要求，顺序存储和链式存储都能使用。',
      '查找长度指比较关键字的次数。等概率情况下，成功查找第 i 个元素的概率为 1/n，比较次数为 i，因此 ASL成功 = (1+2+…+n)/n = (n+1)/2。查找失败时，无哨兵需要比较 n 次，带哨兵还要与哨兵比较一次，共 n+1 次。',
      '“哨兵”是放在查找方向端点的一个额外元素，其关键字等于目标值，用于省去循环中“是否越界”的判断。带哨兵查找失败时一定会与哨兵比较一次，所以比较次数为 n+1；这是 408 选择题的常见考点。',
      '顺序查找的优点是实现简单、适用面广，插入删除不需要移动元素（链表）；缺点是平均查找长度随 n 线性增长，时间复杂度 O(n)，不适合大规模静态查找表。有序表虽然也可以用顺序查找，但折半查找能达到 O(log n)。',
      '易错点：把成功 ASL 写成 n/2（应为 (n+1)/2）；把失败比较次数与成功比较次数混用；在返回下标时把 1-based 与 0-based 混淆。编程实现时应明确题目要求的编号起点。',
    ],
    points: [
      '顺序查找对有序/无序、顺序/链式存储均适用。',
      '等概率成功 ASL=(n+1)/2，时间复杂度 O(n)。',
      '无哨兵失败比较 n 次；带哨兵失败比较 n+1 次。',
      '下标编号从 0 还是 1 开始，必须按题目要求处理。',
    ],
  },
  viz: 'array',
  vizData: {
    cells: [5, 3, 9, 0, 0],
    steps: [
      { text: '在 [5,3,9] 中查找 9，从下标 0 开始。', cells: [5, 3, 9, 0, 1], highlight: [0] },
      { text: '比较 5≠9，继续；比较 3≠9，继续，已比较 2 次。', cells: [5, 3, 9, 0, 2], highlight: [0, 1] },
      { text: '比较 9=9，命中下标 2，共比较 3 次。', cells: [5, 3, 9, 2, 3], highlight: [2] },
      { text: '若查找 7，则比较完 3 个元素仍未命中，返回下标 -1、比较 3 次。', cells: [5, 3, 9, -1, 3], highlight: [0, 1, 2] },
    ],
  },
  exercise: {
    kind: 'function',
    id: 'ds-sequential-search-01',
    title: '实现顺序查找并统计比较次数',
    statement:
      '实现 solve(arr, key)：从左到右顺序查找 key，返回 [index, comparisons]。index 为首次出现的下标（从 0 开始），未找到为 -1；comparisons 为实际比较次数，未找到时等于 arr.length。',
    entry: 'solve',
    starter: STARTER,
    language: 'js',
    tests: [
      { name: '首元素命中', args: [[5, 3, 9], 5], expected: [0, 1] },
      { name: '末元素命中', args: [[5, 3, 9], 9], expected: [2, 3] },
      { name: '未找到时比较全部元素', args: [[5, 3, 9], 7], expected: [-1, 3] },
      { name: '空表直接失败', args: [[], 1], expected: [-1, 0] },
      { name: '重复元素返回首次出现', args: [[2, 2, 2], 2], expected: [0, 1] },
      { name: '命中第二个元素', args: [[4, 1, 6, 1], 1], expected: [1, 2] },
    ],
    hints: [
      '用 for 循环从下标 0 遍历到 arr.length-1。',
      '每比较一次就把计数器加 1，命中时立即返回 [i, count]。',
      '循环结束后仍无命中，返回 [-1, arr.length]。',
      '不要使用 indexOf/includes 等内置查找函数。',
    ],
  },
  quiz: [
    {
      id: 'q1',
      stem: '长度为 n 的线性表采用顺序查找，等概率成功时的平均查找长度是？',
      options: ['n/2', '(n+1)/2', 'n', '(n-1)/2'],
      answer: 1,
      explain: '成功查找第 i 个元素需比较 i 次，ASL=(1+2+…+n)/n=(n+1)/2。',
      syllabusId: 'C-DS-07-02',
    },
    {
      id: 'q2',
      stem: '带哨兵的顺序查找在长度为 n 的表上查找失败时，共比较多少次？',
      options: ['n-1', 'n', 'n+1', '2n'],
      answer: 2,
      explain: '除比较 n 个元素外，还要与哨兵比较一次，共 n+1 次。',
      syllabusId: 'C-DS-07-02',
    },
    {
      id: 'q3',
      stem: '关于顺序查找，下列说法正确的是？',
      options: [
        '只适用于有序表',
        '只适用于顺序存储',
        '对有序表、无序表以及顺序/链式存储均可使用',
        '平均时间复杂度为 O(log n)',
      ],
      answer: 2,
      explain: '顺序查找逐个比较，不要求有序，也不要求连续存储，时间复杂度为 O(n)。',
      syllabusId: 'C-DS-07-02',
    },
  ],
};