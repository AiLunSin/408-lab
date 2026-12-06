import type { UnitContent } from './types';

const STARTER = `// 二叉树的二叉链表存储：left[i]/right[i] 是结点 i 的左/右孩子下标，
// -1 表示空指针。空树（left.length === 0）约定返回 0。
// 返回整棵二叉链表中空指针域的总个数（左、右孩子指针为 -1 的都要计入）。
function solve(left, right) {
  // TODO: 遍历所有结点，统计左、右指针为 -1 的个数
  return -1;
}
`;

export const binaryLinkedStorageUnit: UnitContent = {
  id: 'ds-binary-linked-storage',
  title: '二叉树链式存储与空指针域',
  course: '数据结构',
  chapter: '树与二叉树',
  level: 'basic',
  summary:
    '二叉树常用二叉链表存储：每个结点含 lchild、data、rchild 三个域。n 个结点的二叉链表共有 2n 个孩子指针，其中有 n-1 个指向非空孩子，其余 n+1 个为空指针域。这个结论既可用于验证建树是否正确，也是线索二叉树“利用空指针域存放前驱/后继线索”的出发点。',
  syllabus: [
    {
      syllabusId: 'C-DS-05-07',
      text: '二叉树的链式存储：二叉链表（lchild/data/rchild）与三叉链表（加 parent）',
    },
  ],
  explain: {
    paragraphs: [
      '二叉树的链式存储最常用二叉链表。每个结点包含三个域：lchild 指向左孩子，data 存放元素，rchild 指向右孩子。没有孩子时对应指针为空（NULL 或约定用 -1 表示）。与顺序存储相比，链式存储不会因为二叉树不是完全二叉树而浪费大量数组空间，适合形态任意、频繁插入删除的二叉树。',
      'n 个结点的二叉链表一共有 2n 个孩子指针。除根结点外，其余 n-1 个结点各被一个指针指向，因此非空孩子指针共有 n-1 个，空指针域共有 2n-(n-1)=n+1 个。这个 n+1 的结论非常重要：线索二叉树正是把这 n+1 个空指针域利用起来，存放某种遍历次序下的前驱或后继线索。',
      '有时还需要快速找到父结点，这时可用三叉链表：在二叉链表基础上增加 parent 指针。三叉链表的结点有四个域 lchild、data、rchild、parent，找父结点为 O(1)，代价是每个结点多一个指针域。选择二叉链表还是三叉链表，要看应用是否频繁访问父结点。',
      '统计空指针域时，既可以直接遍历所有结点，统计 lchild 与 rchild 为空的个数；也可以利用公式 n+1 直接计算。本单元要求写遍历版本，这样能顺便检查建树是否完整、是否有结点不可达。特别注意空树的约定：本单元规定空树（结点数为 0）返回 0，而不是套用 n+1 得到 1。',
      '本单元用数组表示二叉链表：left[i] 与 right[i] 分别是结点 i 的左、右孩子下标，-1 表示空。数组长度就是结点数 n。只需逐结点检查两个指针是否为 -1，累加即为答案；也可以先取 n 再返回 n+1（空树除外），两种做法结果一致。',
    ],
    points: [
      '二叉链表结点 = lchild + data + rchild。',
      'n 个结点的二叉链表有 2n 个孩子指针。',
      '非空孩子指针 n-1 个，空指针域 n+1 个。',
      '三叉链表多一个 parent 指针，便于 O(1) 找父结点。',
      '线索二叉树利用 n+1 个空指针域存放前驱/后继线索。',
    ],
  },
  viz: 'array',
  vizData: {
    cells: [0, 1, 2, -1, -1, -1, -1],
    steps: [
      {
        text: '三个结点：0 的左孩子是 1，1 的右孩子是 2，其余孩子指针为空。',
        cells: [0, 1, 2],
        highlight: [0],
      },
      {
        text: '结点 0：右孩子为空，贡献 1 个空指针域。',
        cells: [0, 1, 2, -1],
        highlight: [3],
      },
      {
        text: '结点 1：左孩子为空，贡献 1 个空指针域。',
        cells: [0, 1, 2, -1, -1],
        highlight: [4],
      },
      {
        text: '结点 2：左右孩子都为空，贡献 2 个空指针域。',
        cells: [0, 1, 2, -1, -1, -1, -1],
        highlight: [5, 6],
      },
      {
        text: '合计 1+1+2 = 4 个，等于 n+1 = 3+1 = 4。',
        cells: [0, 1, 2, -1, -1, -1, -1],
        highlight: [],
      },
    ],
  },
  exercise: {
    kind: 'function',
    id: 'ds-binary-linked-storage-01',
    title: '统计二叉链表的空指针域个数',
    statement:
      '实现 solve(left, right)。left[i]、right[i] 是结点 i 的左、右孩子下标，-1 表示空指针，数组长度即结点数 n。返回整棵二叉链表中空指针域的总个数（即 lchild 与 rchild 为 -1 的位置总数）。约定空树（left.length === 0）返回 0；非空时答案应等于 n+1。',
    entry: 'solve',
    starter: STARTER,
    language: 'js',
    tests: [
      { name: '单结点树', args: [[-1], [-1]], expected: 2 },
      {
        name: '三结点链（0 左 1，1 右 2）',
        args: [[1, -1, -1], [-1, 2, -1]],
        expected: 4,
      },
      {
        name: '三结点右斜树',
        args: [[-1, -1, -1], [1, 2, -1]],
        expected: 4,
      },
      {
        name: '七结点满二叉树',
        args: [[1, 3, 5, -1, -1, -1, -1], [2, 4, 6, -1, -1, -1, -1]],
        expected: 8,
      },
      { name: '空树约定返回 0', args: [[], []], expected: 0 },
      {
        name: '五结点任意二叉树',
        args: [[1, 3, -1, -1, -1], [2, -1, 4, -1, -1]],
        expected: 6,
      },
    ],
    hints: [
      '逐个结点检查 left[i] 与 right[i] 是否为 -1。',
      '先单独处理空树：left.length === 0 时返回 0。',
      '非空时也可以直接返回 n+1 验证结论。',
    ],
  },
  quiz: [
    {
      id: 'ds-binary-linked-storage-q1',
      stem: '含 n 个结点的二叉链表，空指针域的个数是？',
      options: ['n-1', 'n', 'n+1', '2n'],
      answer: 2,
      explain:
        '2n 个孩子指针中有 n-1 个指向非空孩子（除根外每个结点被指一次），故空指针域为 2n-(n-1)=n+1。',
      syllabusId: 'C-DS-05-07',
    },
    {
      id: 'ds-binary-linked-storage-q2',
      stem: '三叉链表相比二叉链表增加的 parent 指针主要作用是？',
      options: [
        '加快先序遍历速度',
        '使每个结点能 O(1) 找到父结点',
        '减少空指针域的个数',
        '使二叉树支持随机存取',
      ],
      answer: 1,
      explain:
        '三叉链表在 lchild、data、rchild 之外增加 parent 指针，因此可 O(1) 找到父结点；遍历效率并不会因此变成 O(1)。',
      syllabusId: 'C-DS-05-07',
    },
    {
      id: 'ds-binary-linked-storage-q3',
      stem: '线索二叉树利用空指针域存放的是什么信息？',
      options: [
        '结点的层号',
        '结点的度',
        '某遍历次序下的前驱或后继',
        '结点的子树大小',
      ],
      answer: 2,
      explain:
        '线索化把二叉链表中的 n+1 个空指针域改为存放遍历次序下的前驱或后继线索，从而无需栈即可沿线索遍历。',
      syllabusId: 'C-DS-05-07',
    },
  ],
};