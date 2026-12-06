import type { UnitContent } from './types';

const STARTER = `// 完全二叉树用数组存储：下标 i 的左孩子 2i+1、右孩子 2i+2。
// 返回该二叉树的后序遍历（左-右-根）序列。
function solve(arr) {
  const res = [];
  function dfs(i) {
    // TODO: 越界判断、递归左、递归右、最后访问根
  }
  dfs(0);
  return res;
}
`;

export const treePostorderUnit: UnitContent = {
  id: 'ds-tree-postorder',
  title: '二叉树后序遍历',
  course: '数据结构',
  chapter: '树与二叉树',
  level: 'basic',
  summary:
    '后序遍历按“左子树 → 右子树 → 根”的次序访问每个结点。本单元以完全二叉树的数组存储为例，用递归实现后序遍历。',
  syllabus: [
    { syllabusId: 'C-DS-05-10', text: '二叉树后序遍历（左-右-根）：递归与非递归实现' },
  ],
  explain: {
    paragraphs: [
      '二叉树遍历是按某种次序访问每个结点一次。后序遍历的次序是：先递归后序遍历左子树，再递归后序遍历右子树，最后访问根结点。',
      '完全二叉树可以用数组顺序存储：下标 i 的结点，其左孩子在下标 2i+1、右孩子在下标 2i+2（0 为根）。',
      '用此下标关系递归即可：dfs(i) 先 dfs(2i+1)，再 dfs(2i+2)，最后把 arr[i] 加入结果。后序是唯一“根最后访问”的深度优先遍历。',
    ],
    points: [
      '后序：左 → 右 → 根，根结点最后被访问。',
      '完全二叉树数组：左孩子 2i+1、右孩子 2i+2。',
      '递归实现最直观；非递归可借助栈（或双栈）实现。',
      '时间复杂度 O(n)，递归栈空间最坏 O(n)。',
    ],
  },
  viz: 'array',
  vizData: {
    cells: [1, 2, 3, 4, 5],
    steps: [
      { text: '数组 [1,2,3,4,5] 的完全二叉树：根 1，左孩子 2，右孩子 3。', cells: [1, 2, 3, 4, 5], highlight: [0] },
      { text: '先进入左子树：结点 2 的左孩子是 4，无孩子，输出 4。', cells: [1, 2, 3, 4, 5], highlight: [3] },
      { text: '回到 2，再访问右孩子 5，输出 5。', cells: [1, 2, 3, 4, 5], highlight: [4] },
      { text: '左、右子树都完成，输出根 2。', cells: [1, 2, 3, 4, 5], highlight: [1] },
      { text: '进入右子树：结点 3 无孩子，输出 3。', cells: [1, 2, 3, 4, 5], highlight: [2] },
      { text: '最后输出整棵树的根 1，后序序列为 [4,5,2,3,1]。', cells: [1, 2, 3, 4, 5], highlight: [0] },
    ],
  },
  exercise: {
    kind: 'function',
    id: 'ds-tree-postorder-01',
    title: '后序遍历完全二叉树',
    statement:
      '给定完全二叉树的顺序存储数组 arr（下标 i 的左孩子 2i+1、右孩子 2i+2，0 为根），返回其后序遍历（左-右-根）的结点值序列。空树返回空数组。',
    entry: 'solve',
    starter: STARTER,
    language: 'js',
    tests: [
      { name: '五结点', args: [[1, 2, 3, 4, 5]], expected: [4, 5, 2, 3, 1] },
      { name: '单结点', args: [[1]], expected: [1] },
      { name: '空树', args: [[]], expected: [] },
      { name: '三结点', args: [[1, 2, 3]], expected: [2, 3, 1] },
      { name: '两结点', args: [[1, 2]], expected: [2, 1] },
    ],
    hints: [
      'dfs(i)：若 i >= arr.length 直接返回，作为递归出口。',
      '按“左、右、根”的顺序：先 dfs(2i+1)，再 dfs(2i+2)，最后 res.push(arr[i])。',
      '注意根最后才加入结果，不要一开始就 push。',
    ],
  },
  quiz: [
    {
      id: 'q1',
      stem: '后序遍历的访问次序是？',
      options: ['根-左-右', '左-根-右', '左-右-根', '右-左-根'],
      answer: 2,
      explain: '后序：先左子树，再右子树，最后根结点。',
      syllabusId: 'C-DS-05-10',
    },
    {
      id: 'q2',
      stem: '数组顺序存储的完全二叉树中（0 为根），下标 i 的左孩子下标是？',
      options: ['2i', '2i+1', '2i+2', 'i+1'],
      answer: 1,
      explain: '0 为根时，左孩子 2i+1、右孩子 2i+2。',
      syllabusId: 'C-DS-05-10',
    },
    {
      id: 'q3',
      stem: '后序遍历一棵含 n 个结点的二叉树，时间复杂度是？',
      options: ['O(1)', 'O(log n)', 'O(n)', 'O(n²)'],
      answer: 2,
      explain: '每个结点恰好被访问一次，时间复杂度 O(n)。',
      syllabusId: 'C-DS-05-10',
    },
  ],
};