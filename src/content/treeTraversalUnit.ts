import type { UnitContent } from './types';

const STARTER = `// 完全二叉树用数组存储：下标 i 的左孩子 2i+1、右孩子 2i+2。
// 返回该二叉树的先序遍历（根-左-右）序列。
function solve(arr) {
  const res = [];
  function dfs(i) {
    // TODO: 越界判断、访问根、递归左、递归右
  }
  dfs(0);
  return res;
}
`;

export const treeTraversalUnit: UnitContent = {
  id: 'ds-tree-preorder',
  title: '二叉树先序遍历',
  course: '数据结构',
  chapter: '树与二叉树',
  level: 'basic',
  summary:
    '先序遍历按“根 → 左子树 → 右子树”的次序访问每个结点。本单元以完全二叉树的数组存储为例，用递归实现先序遍历。',
  syllabus: [{ syllabusId: 'C-DS-05-08', text: '二叉树先序遍历（根-左-右）：递归与非递归（栈）实现' }],
  explain: {
    paragraphs: [
      '二叉树遍历是按某种次序访问每个结点一次。先序遍历的次序是：先访问根，再递归先序遍历左子树，最后递归先序遍历右子树。',
      '完全二叉树可以用数组顺序存储：下标 i 的结点，其左孩子在下标 2i+1、右孩子在下标 2i+2（0 为根）。',
      '按此下标递归即可实现先序遍历；非递归版本则借助栈（入栈顺序先右后左）实现。',
    ],
    points: [
      '先序：根 → 左 → 右。',
      '完全二叉树数组：左孩子 2i+1、右孩子 2i+2。',
      '递归实现最直观；非递归先序入栈顺序为先右后左。',
      '时间复杂度 O(n)。',
    ],
  },
  viz: 'wip',
  exercise: {
    kind: 'function',
    id: 'ds-tree-preorder-01',
    title: '先序遍历完全二叉树',
    statement:
      '给定完全二叉树的顺序存储数组 arr（下标 i 的左孩子 2i+1、右孩子 2i+2，0 为根），返回其先序遍历（根-左-右）的结点值序列。',
    entry: 'solve',
    starter: STARTER,
    language: 'js',
    tests: [
      { name: '五结点', args: [[1, 2, 3, 4, 5]], expected: [1, 2, 4, 5, 3] },
      { name: '单结点', args: [[1]], expected: [1] },
      { name: '空树', args: [[]], expected: [] },
      { name: '三结点', args: [[1, 2, 3]], expected: [1, 2, 3] },
    ],
    hints: [
      'dfs(i)：若 i >= arr.length 返回；先 res.push(arr[i])，再 dfs(2i+1)，再 dfs(2i+2)。',
      '从 dfs(0) 开始。',
      '先序是“根-左-右”，注意 push 根的时机在最前。',
    ],
  },
  quiz: [
    {
      id: 'q1',
      stem: '先序遍历的访问次序是？',
      options: ['左-根-右', '根-左-右', '左-右-根', '根-右-左'],
      answer: 1,
      explain: '先序：根 → 左子树 → 右子树。',
      syllabusId: 'C-DS-05-08',
    },
    {
      id: 'q2',
      stem: '顺序存储的完全二叉树中，下标 i 的右孩子下标是？',
      options: ['2i', '2i+1', '2i+2', 'i+1'],
      answer: 2,
      explain: '0 为根时，左孩子 2i+1、右孩子 2i+2。',
      syllabusId: 'C-DS-05-08',
    },
  ],
};