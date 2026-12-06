import type { UnitContent } from './types';

const STARTER = `// 二叉树用层序数组表示，null 表示空结点，空结点没有孩子。
// 返回非空结点的层次遍历（逐层、从左到右）序列。
function solve(arr) {
  const res = [];
  const queue = [0];
  while (queue.length > 0) {
    const i = queue.shift();
    const v = arr[i];
    // TODO: 越界或 null 跳过；否则输出并按 2i+1、2i+2 入队孩子
  }
  return res;
}
`;

export const treeLevelOrderUnit: UnitContent = {
  id: 'ds-tree-level-order',
  title: '二叉树层次遍历',
  course: '数据结构',
  chapter: '树与二叉树',
  level: 'basic',
  summary:
    '层次遍历从根开始逐层、从左到右访问结点，需要借助队列实现：根入队，出队时访问并把非空孩子按左、右顺序入队。',
  syllabus: [
    { syllabusId: 'C-DS-05-11', text: '二叉树层次遍历：借助队列逐层访问，可求宽度/层数' },
  ],
  explain: {
    paragraphs: [
      '层次遍历（层序遍历）按“从上到下、每层从左到右”的次序访问二叉树结点，与广度优先搜索 BFS 的访问顺序一致。',
      '实现依靠队列：先把根入队；每次队头出队并访问，然后把它的左孩子、右孩子依次入队（空结点不入队）。队列为空时遍历结束。',
      '为了区分层次，可以在每层开始前记录队列当前长度，一次性处理该层全部结点，从而得到层数或每层结点数（树宽）。',
    ],
    points: [
      '层次遍历借助队列实现，属于广度优先遍历。',
      '根先入队；出队访问后，左孩子、右孩子按顺序入队。',
      '空结点（null）跳过，不访问、也不把它的孩子入队。',
      '时间复杂度 O(n)，队列空间最坏 O(n)。',
    ],
  },
  viz: 'array',
  vizData: {
    cells: [1, 2, 3, 4, 5],
    steps: [
      { text: '初始：队列 [1]，从根开始。', cells: [1, 2, 3, 4, 5], highlight: [0] },
      { text: '访问 1，把左孩子 2、右孩子 3 入队。', cells: [1, 2, 3, 4, 5], highlight: [0, 1, 2] },
      { text: '第 2 层：依次访问 2、3，并把 2 的孩子 4、5 入队。', cells: [1, 2, 3, 4, 5], highlight: [1, 2] },
      { text: '第 3 层：访问 4、5，没有孩子入队。', cells: [1, 2, 3, 4, 5], highlight: [3, 4] },
      { text: '队列为空，层序序列为 [1,2,3,4,5]。', cells: [1, 2, 3, 4, 5], highlight: [] },
    ],
  },
  exercise: {
    kind: 'function',
    id: 'ds-tree-level-order-01',
    title: '层次遍历二叉树',
    statement:
      '给定二叉树的层序数组 arr（下标 i 的左孩子 2i+1、右孩子 2i+2，null 表示空结点），返回非空结点的层次遍历序列（逐层、从左到右）。空树返回空数组。',
    entry: 'solve',
    starter: STARTER,
    language: 'js',
    tests: [
      { name: '完全二叉树', args: [[1, 2, 3, 4, 5]], expected: [1, 2, 3, 4, 5] },
      { name: '单结点', args: [[1]], expected: [1] },
      { name: '空树', args: [[]], expected: [] },
      { name: '存在 null 空位', args: [[1, 2, 3, null, 4, null, 5]], expected: [1, 2, 3, 4, 5] },
      { name: '只有右孩子', args: [[1, null, 2]], expected: [1, 2] },
    ],
    hints: [
      '队列初始为 [0]（根的下标），循环条件 queue.length > 0。',
      '出队下标 i 后，若 i 越界或 arr[i] 为 null 则 continue，不输出也不入队孩子。',
      '访问 arr[i] 后，依次入队 2i+1 与 2i+2，即可保证从左到右。',
    ],
  },
  quiz: [
    {
      id: 'q1',
      stem: '二叉树层次遍历通常借助哪种数据结构实现？',
      options: ['栈', '队列', '散列表', '堆'],
      answer: 1,
      explain: '层次遍历是广度优先，需要先进先出的队列。',
      syllabusId: 'C-DS-05-11',
    },
    {
      id: 'q2',
      stem: '层次遍历一棵含 n 个结点的二叉树，时间复杂度是？',
      options: ['O(1)', 'O(log n)', 'O(n)', 'O(n²)'],
      answer: 2,
      explain: '每个结点入队、出队各一次，总代价 O(n)。',
      syllabusId: 'C-DS-05-11',
    },
    {
      id: 'q3',
      stem: '对采用层序数组存储的完全二叉树，层次遍历的输出顺序与数组顺序的关系是？',
      options: ['恰好相同', '恰好相反', '随机不同', '仅叶子结点相同'],
      answer: 0,
      explain: '层序数组本身就是逐层从左到右排列，因此层次遍历输出与数组非空元素顺序一致。',
      syllabusId: 'C-DS-05-11',
    },
  ],
};