import type { UnitContent } from './types';

const STARTER = `// 二叉树结点数性质：
// 对任何非空二叉树，叶子结点数 n0 与度为 2 的结点数 n2 满足 n0 = n2 + 1。
// 参数：n0 为叶子结点数，n1 为度为 1 的结点数。
// 返回 [n2, total]：n2 为度为 2 的结点数，total 为结点总数 n0 + n1 + n2。
function solve(n0, n1) {
  // TODO: 先由 n0 = n2 + 1 求出 n2，再求总结点数
  return [n0 + 1, n0 + n1];
}
`;

export const binaryTreePropsUnit: UnitContent = {
  id: 'ds-binary-tree-props',
  title: '二叉树的结点数性质（n0 = n2 + 1）',
  course: '数据结构',
  chapter: '树与二叉树',
  level: 'basic',
  summary:
    '二叉树中每个结点最多有两个孩子。把结点按孩子个数分为度 0（叶子 n0）、度 1（n1）、度 2（n2）三类，则非空二叉树恒有 n0 = n2 + 1，总结点 n = n0 + n1 + n2。这条性质是二叉树计数的核心公式。',
  syllabus: [
    {
      syllabusId: 'C-DS-05-04',
      text: '二叉树性质：n0 = n2 + 1；第 i 层最多 2^(i-1) 个结点；高度 h 最多 2^h - 1 个结点',
    },
  ],
  explain: {
    paragraphs: [
      '二叉树是每个结点至多有两个孩子、且左右孩子有序的树。按孩子个数（即结点的度）可把结点分为三类：没有孩子的叶子（度为 0，记 n0）、只有一个孩子的结点（度为 1，记 n1）、有两个孩子的结点（度为 2，记 n2）。',
      '二叉树最重要的计数性质是：任何非空二叉树都满足 n0 = n2 + 1，即叶子结点数总比度为 2 的结点数多一个。这一结论与树的具体形状无关，只要是非空二叉树就成立。',
      '推导方法：设结点总数为 n = n0 + n1 + n2。除根结点外，每个结点都恰好有一条来自父结点的边，所以树的边数 = n − 1。另一方面，从“发出孩子”的角度数边：度为 1 的结点发出 1 条边，度为 2 的结点发出 2 条边，叶子发出 0 条边，故边数 = n1 + 2n2。两式相等得 n0 + n1 + n2 − 1 = n1 + 2n2，化简即 n0 = n2 + 1。',
      '由此还能得到总结点与分支结点的换算式：已知 n0 和 n1，可先算 n2 = n0 − 1，再算 n = n0 + n1 + n2 = 2n0 + n1 − 1。这也是考研中“给叶子数求结点总数”类题目的常用套路。',
      '其它常考性质：二叉树第 i 层最多有 2^(i−1) 个结点；高度为 h 的二叉树最多有 2^h − 1 个结点；n 个结点的完全二叉树高度为 ⌊log₂n⌋ + 1。注意 n0 = n2 + 1 只对二叉树成立，一般度为 m 的树没有这个结论。',
    ],
    points: [
      '非空二叉树恒有 n0 = n2 + 1（叶子数 = 度为 2 的结点数 + 1）。',
      '总结点 n = n0 + n1 + n2，边数 = n − 1 = n1 + 2n2。',
      '已知 n0、n1 时：n2 = n0 − 1，n = 2n0 + n1 − 1。',
      '第 i 层最多 2^(i−1) 个结点；高度 h 的二叉树最多 2^h − 1 个结点。',
      '该性质只适用于二叉树，不能套用到普通树。',
    ],
  },
  viz: 'array',
  vizData: {
    cells: [5, 0, 4, 9],
    steps: [
      {
        text: '已知叶子 n0 = 5，度为 1 的结点 n1 = 0。',
        cells: [5, 0, 0, 0],
        highlight: [0, 1],
      },
      {
        text: '由 n0 = n2 + 1 得度为 2 的结点 n2 = 5 − 1 = 4。',
        cells: [5, 0, 4, 0],
        highlight: [0, 2],
      },
      {
        text: '总结点 n = n0 + n1 + n2 = 5 + 0 + 4 = 9。',
        cells: [5, 0, 4, 9],
        highlight: [3],
      },
      {
        text: '另一种算法：n = 2n0 + n1 − 1 = 2×5 + 0 − 1 = 9。',
        cells: [5, 0, 4, 9],
        highlight: [0, 1],
      },
    ],
  },
  exercise: {
    kind: 'function',
    id: 'ds-binary-tree-props-01',
    title: '由叶子数求度为 2 结点数与结点总数',
    statement:
      '实现 solve(n0, n1)：n0 为二叉树叶子结点数，n1 为度为 1 的结点数。返回 [n2, total]，其中 n2 为度为 2 的结点数（由 n0 = n2 + 1 得 n2 = n0 − 1），total 为结点总数 n0 + n1 + n2。',
    entry: 'solve',
    starter: STARTER,
    language: 'js',
    tests: [
      { name: 'n0=5, n1=0', args: [5, 0], expected: [4, 9] },
      { name: 'n0=1, n1=0（只有一个根）', args: [1, 0], expected: [0, 1] },
      { name: 'n0=10, n1=3', args: [10, 3], expected: [9, 22] },
      { name: 'n0=3, n1=2', args: [3, 2], expected: [2, 7] },
      { name: 'n0=100, n1=0', args: [100, 0], expected: [99, 199] },
      { name: 'n0=7, n1=4', args: [7, 4], expected: [6, 17] },
    ],
    hints: [
      '度为 2 的结点数 n2 = n0 − 1。',
      '结点总数 = n0 + n1 + n2。',
      '也可直接用 n = 2n0 + n1 − 1 校验结果。',
      '返回一个数组 [n2, total]。',
    ],
  },
  quiz: [
    {
      id: 'ds-binary-tree-props-q1',
      stem: '一棵二叉树有 8 个叶子结点，则度为 2 的结点有多少个？',
      options: ['8 个', '7 个', '9 个', '6 个'],
      answer: 1,
      explain: '由 n0 = n2 + 1，度为 2 的结点数 n2 = n0 − 1 = 8 − 1 = 7。',
      syllabusId: 'C-DS-05-04',
    },
    {
      id: 'ds-binary-tree-props-q2',
      stem: '高度为 4 的二叉树最多有多少个结点？',
      options: ['8', '15', '16', '31'],
      answer: 1,
      explain: '高度为 h 的二叉树最多 2^h − 1 个结点，h=4 时 2^4 − 1 = 15。',
      syllabusId: 'C-DS-05-04',
    },
    {
      id: 'ds-binary-tree-props-q3',
      stem: '关于非空二叉树的结点数关系，下列恒成立的是？',
      options: ['n0 = n1 + 1', 'n0 = n2 + 1', 'n2 = n0 + 1', 'n1 = n2 + 1'],
      answer: 1,
      explain: '非空二叉树恒有 n0 = n2 + 1，即叶子数比度为 2 的结点数多 1。',
      syllabusId: 'C-DS-05-04',
    },
  ],
};