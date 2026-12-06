import type { UnitContent } from './types';

const STARTER = `// 数组模拟带头结点的单链表：next[i] 是结点 i 的后继下标，-1 表示空指针。
// head 是头结点下标（head !== -1），头结点不存放数据，数据结点从 next[head] 开始。
// k 从 1 开始计数；返回第 k 个数据结点的下标，不存在（越界或 k < 1）返回 -1。
function solve(next, head, k) {
  // TODO: 先跳过头结点，再沿 next 走 k-1 步
  return -1;
}
`;

export const linkedListHeadUnit: UnitContent = {
  id: 'ds-linked-list-head',
  title: '单链表的结点结构与头结点',
  course: '数据结构',
  chapter: '线性表',
  level: 'basic',
  summary:
    '单链表由若干结点组成，每个结点含数据域 data 与指针域 next。头指针指向链表第一个结点；带头结点时，头指针指向不存数据的头结点，真正的首元素在头结点的 next 中。头结点让空表与非空表、首位置插入删除的操作统一，避免大量边界特判；代价是多占一个结点空间。',
  syllabus: [
    {
      syllabusId: 'C-DS-02-06',
      text: '单链表的结点结构与定义：数据域 + 指针域，头指针与头结点的作用',
    },
  ],
  explain: {
    paragraphs: [
      '单链表是最基本的链式存储结构。每个结点由两个域组成：数据域 data 存放元素，指针域 next 存放后继结点的地址。逻辑上相邻的元素在物理上不必相邻，结点通过指针串成一条链，因此插入、删除只要修改指针，不需要像顺序表那样整体移动元素。',
      '链表的入口是头指针。若采用带头结点的实现，头指针指向一个不存放数据的头结点，头结点的 next 才指向第一个数据结点。空表的判定是 head->next == NULL，也就是头结点存在但没有后继；这使得空表与非空表的插入、删除代码可以统一处理。',
      '头结点的作用主要有三点：第一，统一空表与非空表的操作，删除第一个元素时不必修改头指针；第二，在表头插入或删除时，前驱位置总是确定存在的，不需要对“首位置”单独特判；第三，头结点可以存放表长等附加信息（视实现而定）。需要注意：头结点不是第一个数据结点，统计元素个数和按序号查找时应从 head->next 开始。',
      '单链表不支持随机存取。要访问第 k 个元素，必须从头结点出发，沿 next 指针走 k 次，时间复杂度 O(n)。这与顺序表按下标 O(1) 访问形成鲜明对比。单链表的优点是存储密度灵活、插入删除不需移动元素；缺点是不能随机访问、指针域有额外空间开销、缓存局部性较差。',
      '本单元用数组模拟带头结点的单链表：next[i] 表示结点 i 的后继下标，-1 表示空指针，head 为头结点下标。由于下标直接表示指针，跳过头结点就是一次性访问 next[head]，再沿 next 走 k-1 步即可到达第 k 个数据结点。',
    ],
    points: [
      '单链表结点 = 数据域 data + 指针域 next。',
      '带头结点：头结点不存数据，首元素在 head->next。',
      '带头链表判空：head->next == NULL。',
      '头结点统一空表与非空表、表头插入删除的操作。',
      '单链表按序号访问 O(n)，不支持随机存取。',
    ],
  },
  viz: 'array',
  vizData: {
    cells: [0, 1, 2, 3],
    steps: [
      {
        text: '0 号是头结点（不存数据），1→2→3 是三个数据结点，链尾 next = -1。',
        cells: [0, 1, 2, 3],
        highlight: [0],
      },
      {
        text: '要取第 1 个数据结点：跳过头结点，从 next[0] = 1 开始。',
        cells: [0, 1, 2, 3],
        highlight: [1],
      },
      {
        text: '要取第 2 个数据结点：从 1 再沿 next 走一步，得到 2。',
        cells: [0, 1, 2, 3],
        highlight: [2],
      },
      {
        text: '要取第 4 个数据结点：走到链尾后 next = -1，越界返回 -1。',
        cells: [0, 1, 2, 3],
        highlight: [],
      },
    ],
  },
  exercise: {
    kind: 'function',
    id: 'ds-linked-list-head-01',
    title: '带头结点单链表的按序号查找',
    statement:
      '实现 solve(next, head, k)。next[i] 是结点 i 的后继下标，-1 表示空指针；head 是头结点下标（head !== -1），头结点不存放数据，数据结点从 next[head] 开始。k 从 1 开始计数，返回第 k 个数据结点的下标；若 k < 1、k 超过数据结点个数或链表为空，返回 -1。要求全程跳过头结点，只沿数据结点的 next 指针移动。',
    entry: 'solve',
    starter: STARTER,
    language: 'js',
    tests: [
      {
        name: '三结点链表取第 1 个',
        args: [[1, 2, 3, -1], 0, 1],
        expected: 1,
      },
      {
        name: '三结点链表取第 3 个',
        args: [[1, 2, 3, -1], 0, 3],
        expected: 3,
      },
      {
        name: '三结点链表取第 4 个（越界）',
        args: [[1, 2, 3, -1], 0, 4],
        expected: -1,
      },
      {
        name: '带头结点的空表',
        args: [[-1], 0, 1],
        expected: -1,
      },
      {
        name: '两结点链表取第 2 个',
        args: [[1, 2, -1], 0, 2],
        expected: 2,
      },
      {
        name: 'k 非法（k = 0）',
        args: [[1, 2, -1], 0, 0],
        expected: -1,
      },
    ],
    hints: [
      '头结点不存放数据，第一步就令 p = next[head]。',
      'k 从 1 开始，所以取第 k 个需要再沿 next 走 k-1 步。',
      '用计数变量控制步数；p 变为 -1 时立即返回 -1。',
      'k < 1 属于非法序号，直接返回 -1。',
    ],
  },
  quiz: [
    {
      id: 'ds-linked-list-head-q1',
      stem: '带头结点的单链表，判断表空的正确条件是？',
      options: [
        'head == NULL',
        'head->next == NULL',
        'head->data == 0',
        'head->next == head',
      ],
      answer: 1,
      explain:
        '头指针始终指向头结点，空表时头结点的后继为空，即 head->next == NULL；head == NULL 表示连头结点都没有。',
      syllabusId: 'C-DS-02-06',
    },
    {
      id: 'ds-linked-list-head-q2',
      stem: '单链表中设置头结点的主要作用是？',
      options: [
        '加快按值查找的速度',
        '统一空表与非空表、表头插入删除的操作，减少边界特判',
        '使链表支持随机存取',
        '节省一个结点的存储空间',
      ],
      answer: 1,
      explain:
        '头结点让表头位置也有确定的前驱，空表与非空表的插入删除代码得以统一；它不能让链表支持随机存取，反而多占一个结点。',
      syllabusId: 'C-DS-02-06',
    },
    {
      id: 'ds-linked-list-head-q3',
      stem: '在含 n 个数据结点的单链表中查找第 k 个元素，平均时间复杂度是？',
      options: ['O(1)', 'O(log n)', 'O(n)', 'O(n²)'],
      answer: 2,
      explain:
        '单链表不支持随机存取，必须从头结点沿 next 指针逐个数，平均约 n/2 次，时间复杂度 O(n)。',
      syllabusId: 'C-DS-02-06',
    },
  ],
};