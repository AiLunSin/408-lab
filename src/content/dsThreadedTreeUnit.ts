import type { UnitContent } from './types';

const STARTER = `// 中序线索二叉树的后继：level 为层序数组（按完全二叉树下标，null 表示空）。
// 返回 target 在中序序列中的后继值；若无后继返回 -1。结点值均为正整数。
function solve(level, target) {
  // TODO: 利用中序线索的后继规则，或先求中序序列再定位后继
  return 0;
}
`;

export const dsThreadedTreeUnit: UnitContent = {
  id: 'ds-threaded-tree',
  title: '线索二叉树：ltag/rtag 标志与中序后继',
  course: '数据结构',
  chapter: '树与二叉树',
  level: 'advanced',
  summary:
    '线索二叉树复用二叉链表中的空指针域存放遍历序列的前驱/后继：ltag=1 时 lchild 指向前驱，rtag=1 时 rchild 指向后继。中序线索化最常用，线索化后可不用栈或递归完成 O(1) 空间的遍历。',
  syllabus: [
    {
      syllabusId: 'C-DS-05-13',
      text: '线索二叉树：ltag/rtag 标志，前序/中序/后序线索化及线索遍历',
    },
  ],
  explain: {
    paragraphs: [
      'n 个结点的二叉链表共有 2n 个指针域，其中 n-1 个用于连接孩子（树有 n-1 条边），因此空指针域有 2n-(n-1)=n+1 个。线索二叉树正是把这些空指针利用起来，存放某种遍历序列中的前驱或后继信息，从而把二叉树“线索化”为便于线性遍历的结构。',
      '为区分指针到底指向孩子还是线索，每个结点增加两个标志位：ltag=0 表示 lchild 指向左孩子，ltag=1 表示 lchild 指向前驱；rtag=0 表示 rchild 指向右孩子，rtag=1 表示 rchild 指向后继。标志位是线索二叉树的物理结构核心，结点的逻辑树形关系并未改变。',
      '中序线索化在普通中序遍历过程中完成，并借助一个 pre 指针记录刚访问过的前驱结点。访问当前结点时，若其左指针为空就把 ltag 置 1 并让 lchild 指向 pre；若 pre 的右指针为空就把 pre 的 rtag 置 1 并让 pre 的 rchild 指向当前结点。pre 初始为 NULL，结束后 pre 指向中序最后一个结点。',
      '在线索二叉树中找中序后继有两种情况：若当前结点 rtag=1，则 rchild 直接就是后继；若 rtag=0，则后继是右子树中“最左下”的结点（从右孩子出发一直走左指针直到 ltag=1）。找中序前驱对称：ltag=1 时 lchild 即前驱，否则是左子树中最右下的结点。',
      '408 常考：n 个结点有多少个空指针（n+1）、ltag/rtag 的含义、给定二叉树求某结点的中序前驱/后继、线索化后遍历为何只需 O(1) 额外空间。前序线索找后继较复杂，需要借助父指针；中序线索最常用，也是选择题重点。',
    ],
    points: [
      'n 个结点的二叉链表有 n+1 个空指针域，可建立同样数量的线索。',
      'ltag=1 表示 lchild 指向前驱，rtag=1 表示 rchild 指向后继。',
      '中序线索化在中序遍历中完成，用 pre 指针记录前驱。',
      '中序后继：rtag=1 取 rchild；否则取右子树最左下结点。',
      '线索化后遍历无需递归栈，额外空间为 O(1)。',
    ],
  },
  viz: 'array',
  vizData: {
    cells: [1, 2, 3, 4, 5, 6],
    steps: [
      {
        text: '二叉树层序为 [1,2,3,4,null,5,6]：1 的左孩子 2、右孩子 3；2 的左孩子 4；3 的左孩子 5、右孩子 6。',
        cells: [1, 2, 3, 4, 5, 6],
        highlight: [0],
      },
      {
        text: '中序遍历顺序为 4 → 2 → 1 → 5 → 3 → 6。线索化时按这个顺序串联前驱与后继。',
        cells: [4, 2, 1, 5, 3, 6],
        highlight: [0, 1],
      },
      {
        text: '结点 4 无左孩子，ltag=1，lchild 指向前驱（空）；其 rtag=1，rchild 指向后继 2。',
        cells: [4, 2, 1, 5, 3, 6],
        highlight: [0, 1],
      },
      {
        text: '结点 1 有右孩子，rtag=0，不能直接取线索；其后继是右子树最左下结点，即 3 的左孩子 5。',
        cells: [4, 2, 1, 5, 3, 6],
        highlight: [2, 3],
      },
      {
        text: '结点 6 是中序最后一个结点，rtag=1 且后继为空，故其“中序后继”不存在，本题返回 -1。',
        cells: [4, 2, 1, 5, 3, 6],
        highlight: [5],
      },
    ],
  },
  exercise: {
    kind: 'function',
    id: 'ds-threaded-tree-01',
    title: '求中序线索二叉树中结点的后继',
    statement:
      '实现 solve(level, target)。level 是按完全二叉树下标给出的层序数组，null 表示空结点（空结点的孩子也为空），结点值为互不相同的正整数；target 是某个结点值。' +
      '请返回 target 在中序遍历序列中的后继结点值；若 target 是中序最后一个结点（无后继），返回 -1。判题只比较返回值，你可以直接求中序序列，但建议按线索后继规则思考。',
    entry: 'solve',
    starter: STARTER,
    language: 'js',
    tests: [
      { name: '左子树结点的后继', args: [[1, 2, 3, 4, null, 5, 6], 4], expected: 2 },
      { name: '根结点的后继', args: [[1, 2, 3, 4, null, 5, 6], 1], expected: 5 },
      { name: '中序最后结点无后继', args: [[1, 2, 3, 4, null, 5, 6], 6], expected: -1 },
      { name: '单结点无后继', args: [[1], 1], expected: -1 },
      { name: '只有右孩子', args: [[2, null, 3], 2], expected: 3 },
      { name: '右孩子是最后结点', args: [[2, null, 3], 3], expected: -1 },
      { name: '左斜树', args: [[3, 2, null, 1], 1], expected: 2 },
      { name: '右斜树', args: [[1, null, 2, null, 3], 1], expected: 2 },
    ],
    hints: [
      '可以先把层序数组按下标 2i+1、2i+2 还原成二叉树。',
      '中序遍历的顺序是：左子树 → 根 → 右子树；把序列存下来后定位 target。',
      '若 target 在序列末尾则无后继，返回 -1；否则返回序列中它的下一个值。',
    ],
  },
  quiz: [
    {
      id: 'ds-threaded-tree-q1',
      stem: '含 n 个结点的二叉树采用二叉链表存储，共有多少个空指针域？',
      options: ['n', 'n-1', 'n+1', '2n'],
      answer: 2,
      explain:
        '2n 个指针域中有 n-1 个用于连接孩子，剩余 2n-(n-1)=n+1 个为空，这些空指针域正好可用于建立线索。',
      syllabusId: 'C-DS-05-13',
    },
    {
      id: 'ds-threaded-tree-q2',
      stem: '在线索二叉树中，ltag=1 表示结点的 lchild 指向？',
      options: ['左孩子', '前驱结点', '后继结点', '根结点'],
      answer: 1,
      explain: 'ltag=0 表示 lchild 指向左孩子，ltag=1 表示 lchild 作为线索指向前驱结点。',
      syllabusId: 'C-DS-05-13',
    },
    {
      id: 'ds-threaded-tree-q3',
      stem: '在中序线索二叉树中，若结点 p 的 rtag=0，则 p 的中序后继是？',
      options: [
        'p 的 rchild 直接指向的结点',
        'p 的右子树中最左下的结点',
        'p 的左子树中最右下的结点',
        'p 的父结点',
      ],
      answer: 1,
      explain:
        'rtag=0 说明 rchild 指向右孩子，此时后继是右子树中第一个被中序访问的结点，即右子树最左下结点；rtag=1 时才是 rchild 直接作为后继线索。',
      syllabusId: 'C-DS-05-13',
    },
  ],
};