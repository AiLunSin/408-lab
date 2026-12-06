import type { UnitContent } from './types';

const STARTER = `// 用数组模拟双向链表：left[i] 是结点 i 的前驱，right[i] 是后继，
// -1 表示空指针；head 是头结点下标，head = -1 表示空表。
// 删除结点 target（保证 target 在链表中），返回 [left, right, head]：
// 1) 用 p = left[target]、n = right[target] 暂存前驱与后继；
// 2) 若 p 存在，令 right[p] = n，否则 target 是头结点，令 head = n；
// 3) 若 n 存在，令 left[n] = p；
// 4) 被删结点自身的 left[target] 与 right[target] 置为 -1。
function solve(left, right, head, target) {
  // TODO: 按四指针顺序完成删除，注意头结点与尾结点的边界
  return [left.slice(), right.slice(), head];
}
`;

export const doubleLinkedListUnit: UnitContent = {
  id: 'ds-double-linked-list',
  title: '双链表的四指针删除操作',
  course: '数据结构',
  chapter: '线性表',
  level: 'advanced',
  summary:
    '双链表每个结点含 prior 与 next 两个指针，可 O(1) 找到前驱和后继，但插入删除要维护四个指针、顺序不能错。删除结点 p 时先暂存 p 的前驱 q 与后继 r，再令 q->next = r、r->prior = q（并处理头/尾边界），最后清空 p 的两个指针；漏改任一侧都会断链。',
  syllabus: [
    {
      syllabusId: 'C-DS-02-10',
      text: '双链表：prior/next 双指针，插入删除的四指针操作',
    },
  ],
  explain: {
    paragraphs: [
      '双链表在单链表的基础上给每个结点增加了一个指向前驱的指针 prior，因此每个结点有两个指针域：prior 指向前驱，next 指向后继。这样既能从头向后遍历，也能从尾向前遍历，并且已知某结点时可以在 O(1) 时间内找到它的前驱。',
      '双链表的代价是每个结点多一个指针域，空间开销更大；同时插入和删除时要同时维护前后两个方向的指针，操作顺序必须正确。以删除结点 p 为例，涉及四条指针：p->prior->next、p->next->prior、p->prior、p->next。',
      '删除的正确顺序是：先用 q = p->prior、r = p->next 暂存前驱和后继，避免修改后丢失；然后令 q->next = r（若 q 存在），r->prior = q（若 r 存在）；如果 p 是头结点，还要把头指针指向 r；最后把 p->prior 和 p->next 置空（或置为 -1）。',
      '边界情况是重点：删除头结点时没有前驱，必须更新头指针；删除尾结点时没有后继，只需把前驱的 next 置空；删除唯一结点时头指针要变为空。若先清空 p 的指针再去取 p->prior / p->next，就会丢失前驱后继而断链。',
      '本单元用数组模拟双链表：left[i] 存结点 i 的前驱下标，right[i] 存后继下标，-1 表示空指针，head 为头结点下标（-1 表示空表）。这种表示把指针操作变成下标操作，便于逐步验证四指针的修改顺序。',
    ],
    points: [
      '双链表结点含 prior 与 next 两个指针，可双向遍历。',
      '删除 p 要改四条指针：前驱的 next、后继的 prior、p 的两个指针。',
      '先暂存 q = p->prior、r = p->next，再改指针，防止断链。',
      '删除头结点要更新 head；删除尾结点只需处理前驱。',
      '删除唯一结点后 head = -1（用 -1 表示空指针）。',
    ],
  },
  viz: 'array',
  vizData: {
    cells: [0, 1, 2],
    steps: [
      {
        text: '双向链表 0⇄1⇄2，用下标序列表示结点；准备删除中间结点 1。',
        cells: [0, 1, 2],
        highlight: [1],
      },
      {
        text: '暂存 p = left[1] = 0、n = right[1] = 2。',
        cells: [0, 1, 2],
        highlight: [0, 2],
      },
      {
        text: '令 right[0] = 2、left[2] = 0，跨越被删结点重新连接。',
        cells: [0, -1, 2],
        highlight: [0, 2],
      },
      {
        text: '被删结点 1 的 left/right 置 -1；链表变为 0⇄2，head 仍为 0。',
        cells: [0, -1, 2],
        highlight: [],
      },
    ],
  },
  exercise: {
    kind: 'function',
    id: 'ds-double-linked-list-01',
    title: '数组模拟双链表的删除',
    statement:
      '实现 solve(left, right, head, target)。left[i]/right[i] 是结点 i 的前驱/后继下标，-1 表示空；head 是头结点下标（-1 表示空表）。删除结点 target（保证它在链表中），返回 [left, right, head]。要求：前驱存在时令 right[前驱] = 后继；后继存在时令 left[后继] = 前驱；若 target 是头结点则更新 head；被删结点自身的 left[target] 与 right[target] 置为 -1。',
    entry: 'solve',
    starter: STARTER,
    language: 'js',
    tests: [
      {
        name: '删除中间结点',
        args: [[-1, 0, 1], [1, 2, -1], 0, 1],
        expected: [[-1, -1, 0], [2, -1, -1], 0],
      },
      {
        name: '删除头结点',
        args: [[-1, 0, 1], [1, 2, -1], 0, 0],
        expected: [[-1, -1, 1], [-1, 2, -1], 1],
      },
      {
        name: '删除尾结点',
        args: [[-1, 0, 1], [1, 2, -1], 0, 2],
        expected: [[-1, 0, -1], [1, -1, -1], 0],
      },
      {
        name: '删除唯一结点后表为空',
        args: [[-1], [-1], 0, 0],
        expected: [[-1], [-1], -1],
      },
      {
        name: '两结点链表删除头结点',
        args: [[-1, 0], [1, -1], 0, 0],
        expected: [[-1, -1], [-1, -1], 1],
      },
      {
        name: '四结点链表删除尾结点',
        args: [[-1, 0, 1, 2], [1, 2, 3, -1], 0, 3],
        expected: [[-1, 0, 1, -1], [1, 2, -1, -1], 0],
      },
    ],
    hints: [
      '先取 p = left[target]、n = right[target]，再动手改指针。',
      'p !== -1 时令 right[p] = n；否则 target 是头结点，令 head = n。',
      'n !== -1 时令 left[n] = p。',
      '最后 left[target] = -1、right[target] = -1。',
    ],
  },
  quiz: [
    {
      id: 'ds-double-linked-list-q1',
      stem: '在双链表中删除结点 p（p 的前驱为 q、后继为 r），需要修改几组指针？',
      options: ['1 组', '2 组', '3 组', '4 组'],
      answer: 3,
      explain: '需要修改 q->next、r->prior 以及 p 的 prior、next 共四处，即四指针操作。',
      syllabusId: 'C-DS-02-10',
    },
    {
      id: 'ds-double-linked-list-q2',
      stem: '双链表相比单链表最直接的优势是？',
      options: [
        '节省指针空间',
        '已知结点时可 O(1) 找到前驱，支持双向遍历',
        '插入删除永远不需要改指针',
        '可以随机存取第 i 个元素',
      ],
      answer: 1,
      explain: '双链表多一个 prior 指针，可 O(1) 找到前驱、双向遍历；代价是空间更大、指针操作更复杂。',
      syllabusId: 'C-DS-02-10',
    },
    {
      id: 'ds-double-linked-list-q3',
      stem: '删除双链表的头结点时，除修改后继的 prior 外还必须做什么？',
      options: [
        '把头指针指向原头结点的后继',
        '把尾结点的 next 置空',
        '把原头结点的 prior 指向尾结点',
        '不需要其他操作',
      ],
      answer: 0,
      explain: '头结点没有前驱，删除后必须让头指针指向其后继；若链表只有一个结点，则头指针变为空。',
      syllabusId: 'C-DS-02-10',
    },
  ],
};