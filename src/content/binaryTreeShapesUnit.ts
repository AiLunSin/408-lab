import type { UnitContent } from './types';

const STARTER = `// 返回 n 个结点的不同二叉树形态数。
// 提示：f(0)=1，f(n)=Σ f(i)·f(n-1-i)。
function solve(n) {
  // TODO: 用一维 DP 计算卡特兰数
  return 1;
}
`;

export const binaryTreeShapesUnit: UnitContent = {
  id: 'ds-binary-tree-shapes',
  title: '二叉树的定义与形态计数',
  course: '数据结构',
  chapter: '树与二叉树',
  level: 'basic',
  summary:
    '二叉树每个结点至多有两棵子树，且左右子树严格有序，可以为空。n 个结点的不同二叉树形态数满足卡特兰数递推 f(0)=1、f(n)=Σ f(i)·f(n-1-i)，前几项为 1、1、2、5、14、42。',
  syllabus: [
    {
      syllabusId: 'C-DS-05-03',
      text: '二叉树的定义与五种基本形态：空、仅根、只有左、只有右、左右俱全',
    },
  ],
  explain: {
    paragraphs: [
      '二叉树是 n 个结点的有限集合，它或者为空集，或者由一个根结点和两棵互不相交的、分别称为左子树和右子树的二叉树组成。每个结点最多有两棵子树，且左右子树严格有序：交换左右子树会得到另一棵不同的二叉树。',
      '二叉树有五种基本形态：空二叉树；仅有根结点；根结点只有左子树；根结点只有右子树；根结点左右子树都存在。注意“只有左子树”和“只有右子树”是两种不同形态，这正体现了左右子树的有序性。',
      '二叉树与普通树有两点重要区别：普通树至少有一个结点，不能为空，而二叉树可以为空；普通树中结点的子树没有左右之分，二叉树则严格区分左右。因此同样数量的结点，二叉树能表示出更多不同的形态。',
      '计数时抓住根结点：n 个结点的二叉树，根占用 1 个结点，设左子树有 i 个结点，则右子树有 n-1-i 个结点，i 可以取 0 到 n-1。左右子树互相独立，因此形态数为 f(i) × f(n-1-i)，对所有 i 求和得到递推式 f(n) = Σ f(i)·f(n-1-i)，边界 f(0)=1。',
      '这个递推得到的是卡特兰数：f(0)=1，f(1)=1，f(2)=2，f(3)=5，f(4)=14，f(5)=42，f(6)=132……也可以写成通项 f(n) = C(2n,n)/(n+1)。计算时可用一维 DP 从小到大递推，避免重复计算；n ≤ 20 时结果仍在 JavaScript 安全整数范围内。',
    ],
    points: [
      '二叉树每个结点至多两棵子树，左右子树严格有序。',
      '二叉树可以为空，普通树不能为空且子树不分左右。',
      '五种基本形态：空、仅根、只有左、只有右、左右俱全。',
      '形态数递推：f(0)=1，f(n)=Σ f(i)·f(n-1-i)。',
      '前几项为 1、1、2、5、14、42，即卡特兰数。',
    ],
  },
  viz: 'array',
  vizData: {
    cells: [1, 1, 2, 5, 14, 42],
    steps: [
      {
        text: 'n = 0：空树只有 1 种形态，f(0) = 1。',
        cells: [1, 0, 0, 0, 0, 0],
        highlight: [0],
      },
      {
        text: 'n = 1：只有根结点，f(1) = f(0)·f(0) = 1。',
        cells: [1, 1, 0, 0, 0, 0],
        highlight: [1],
      },
      {
        text: 'n = 2：f(2) = f(0)f(1) + f(1)f(0) = 1 + 1 = 2。',
        cells: [1, 1, 2, 0, 0, 0],
        highlight: [2],
      },
      {
        text: 'n = 3：f(3) = f(0)f(2) + f(1)f(1) + f(2)f(0) = 2 + 1 + 2 = 5。',
        cells: [1, 1, 2, 5, 0, 0],
        highlight: [3],
      },
      {
        text: 'n = 4：f(4) = 5 + 2 + 2 + 5 = 14。',
        cells: [1, 1, 2, 5, 14, 0],
        highlight: [4],
      },
      {
        text: 'n = 5：f(5) = 14 + 5 + 4 + 5 + 14 = 42。',
        cells: [1, 1, 2, 5, 14, 42],
        highlight: [5],
      },
    ],
  },
  exercise: {
    kind: 'function',
    id: 'ds-binary-tree-shapes-01',
    title: '计算 n 个结点的不同二叉树形态数',
    statement:
      '实现 solve(n)，返回 n 个结点的不同二叉树形态数（n ≥ 0）。使用递推 f(0)=1，f(n)=Σ f(i)·f(n-1-i)（i 从 0 到 n-1）。当 n ≤ 20 时结果不超过 JavaScript 的安全整数范围。要求返回一个数字。',
    entry: 'solve',
    starter: STARTER,
    language: 'js',
    tests: [
      { name: '0 个结点的空树', args: [0], expected: 1 },
      { name: '1 个结点', args: [1], expected: 1 },
      { name: '2 个结点左右两种形态', args: [2], expected: 2 },
      { name: '3 个结点的五种形态', args: [3], expected: 5 },
      { name: '4 个结点', args: [4], expected: 14 },
      { name: '5 个结点', args: [5], expected: 42 },
      { name: '8 个结点', args: [8], expected: 1430 },
      { name: '10 个结点', args: [10], expected: 16796 },
    ],
    hints: [
      '用长度为 n+1 的数组 dp 保存 f(0) 到 f(n)，dp[0] = 1。',
      '计算 dp[i] 时枚举左子树结点数 j，右子树为 i-1-j。',
      '内层循环累加 dp[j] * dp[i-1-j]，最后返回 dp[n]。',
    ],
  },
  quiz: [
    {
      id: 'ds-binary-tree-shapes-q1',
      stem: '二叉树与普通树的关键区别之一是？',
      options: [
        '二叉树每个结点可以有任意多棵子树',
        '二叉树的左右子树严格有序且可以为空',
        '普通树必须区分左右子树',
        '二叉树至少有一个结点',
      ],
      answer: 1,
      explain: '二叉树左右子树严格有序，交换后是不同形态，并且二叉树可以为空；普通树子树不分左右且不能为空。',
      syllabusId: 'C-DS-05-03',
    },
    {
      id: 'ds-binary-tree-shapes-q2',
      stem: '3 个结点的不同二叉树形态数是多少？',
      options: ['3', '4', '5', '6'],
      answer: 2,
      explain: 'f(3)=f(0)f(2)+f(1)f(1)+f(2)f(0)=2+1+2=5。',
      syllabusId: 'C-DS-05-03',
    },
    {
      id: 'ds-binary-tree-shapes-q3',
      stem: 'n 个结点不同二叉树形态数的递推关系是？',
      options: [
        'f(n)=f(n-1)+1',
        'f(n)=2·f(n-1)',
        'f(n)=Σ f(i)·f(n-1-i)，i 从 0 到 n-1',
        'f(n)=n·f(n-1)',
      ],
      answer: 2,
      explain: '按根结点划分，左子树 i 个结点、右子树 n-1-i 个结点，累加所有组合得到卡特兰数递推。',
      syllabusId: 'C-DS-05-03',
    },
  ],
};