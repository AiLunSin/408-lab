import type { UnitContent } from './types';

const STARTER = `// values 按单链表从表头到表尾的顺序给出各结点数据（下标 0 是第 1 个结点）。
// index 为按序号查找的位序（从 1 开始），target 为按值查找的目标。
// 返回 [按序号查找结果, 按值查找位序]：
//   按序号：第 index 个结点的值；index 越界（<1 或 >values.length）返回 null。
//   按值：第一个值等于 target 的结点位序（从 1 开始）；找不到返回 0。
// 单链表不支持随机存取，按序号查找必须从头结点开始逐个前进。
function solve(values, index, target) {
  // TODO: 用变量模拟指针从头遍历，分别完成按序号与按值查找
  return [null, 0];
}
`;

export const linkedListSearchUnit: UnitContent = {
  id: 'ds-linked-list-search',
  title: '单链表的按序号查找与按值查找',
  course: '数据结构',
  chapter: '线性表',
  level: 'basic',
  summary:
    '单链表由数据域和指针域组成，结点在内存中不必连续，因此不能像顺序表那样用下标直接随机存取。按序号查找第 i 个结点必须从头指针出发沿 next 走 i 步，时间复杂度 O(n)；按值查找同样要遍历，平均比较次数约为 (n+1)/2，时间复杂度 O(n)。',
  syllabus: [
    {
      syllabusId: 'C-DS-02-07',
      text: '单链表按序号查找与按值查找，时间复杂度 O(n)',
    },
  ],
  explain: {
    paragraphs: [
      '单链表用一组任意存储单元存放线性表元素，每个结点分为数据域 data 和指针域 next，next 指向直接后继，最后一个结点的 next 为 NULL。头指针 head 指向链表的第一个结点；若带附加头结点，则 head 指向头结点，头结点的 next 才指向第一个数据结点。',
      '顺序表元素地址连续，可用公式直接算出第 i 个元素的地址，做到 O(1) 随机存取。单链表结点地址不连续，只知道当前结点才能顺着 next 找到后继，因此按序号查找必须从头开始：令指针 p 指向第一个结点，计数器 j 从 1 开始，每前进一步 j 加 1，直到 j==i 或 p 为空。',
      '按序号查找的时间复杂度为 O(n)。最好情况查第 1 个结点，只需 1 次；最坏查最后一个结点，需要 n 次；等概率下平均查找次数为 (n+1)/2。',
      '按值查找（LocateElem）同样从头遍历，逐个比较 p->data 与目标值，找到就返回位序，遍历完仍未找到返回 0（或 NULL）。平均比较次数也是 (n+1)/2，时间复杂度 O(n)。',
      '本单元用数组 values 模拟单链表结点的数据顺序：values[0] 是第 1 个结点，values[i-1] 是第 i 个结点。按序号查找返回第 index 个结点的值，越界返回 null；按值查找返回第一个等于 target 的位序，找不到返回 0。',
    ],
    points: [
      '单链表结点 = 数据域 data + 指针域 next；逻辑相邻、物理不必相邻。',
      '单链表不支持随机存取，按序号查找要沿 next 走，时间复杂度 O(n)。',
      '按值查找从头逐个比较，平均比较次数 (n+1)/2，时间复杂度 O(n)。',
      '位序从 1 开始，越界（<1 或 >n）时必须处理而不是访问空指针。',
      '头结点不存数据，可使插入删除等操作统一，避免对表头特判。',
    ],
  },
  viz: 'array',
  vizData: {
    cells: [10, 20, 30, 40],
    steps: [
      { text: '单链表：head → 10 → 20 → 30 → 40 → NULL，用下标 0~3 表示结点顺序。', cells: [10, 20, 30, 40], highlight: [] },
      { text: '按序号查找第 1 个结点：指针 p 指向 10，计数器 j=1，命中，值为 10。', cells: [10, 20, 30, 40], highlight: [0] },
      { text: '按序号查找第 3 个结点：沿 next 前进两次，j=3 时 p 指向 30，值为 30。', cells: [10, 20, 30, 40], highlight: [0, 1, 2] },
      { text: '按值查找 40：从头比较 10、20、30、40，在 j=4 命中，返回位序 4。', cells: [10, 20, 30, 40], highlight: [3] },
      { text: '若按序号查找第 5 个结点，走到 NULL 仍未到达，应返回 null。', cells: [10, 20, 30, 40], highlight: [] },
    ],
  },
  exercise: {
    kind: 'function',
    id: 'ds-linked-list-search-01',
    title: '用数组模拟单链表完成两种查找',
    statement:
      '实现 solve(values, index, target)。values 按单链表从表头到表尾的顺序给出各结点数据，下标 0 对应第 1 个结点。返回 [按序号查找结果, 按值查找位序]：按序号查找第 index 个结点的值，index < 1 或 index > values.length 时返回 null；按值查找第一个等于 target 的结点位序（从 1 开始），不存在时返回 0。values 中可能有重复值，按值查找返回第一个命中的位序。',
    entry: 'solve',
    starter: STARTER,
    language: 'js',
    tests: [
      { name: '常规按序号与按值命中', args: [[10, 20, 30], 2, 20], expected: [20, 2] },
      { name: '按序号越界、按值命中末尾', args: [[10, 20, 30], 4, 30], expected: [null, 3] },
      { name: '空表', args: [[], 1, 5], expected: [null, 0] },
      { name: '重复值返回第一个位序', args: [[5, 5, 5], 3, 5], expected: [5, 1] },
      { name: '按序号取下界、按值找最后一个', args: [[7, 8, 9], 1, 9], expected: [7, 3] },
      { name: '位序下越界但按值仍可查', args: [[7, 8, 9], 0, 8], expected: [null, 2] },
      { name: '含负数的数据', args: [[-3, 0, 4], 2, -3], expected: [0, 1] },
    ],
    hints: [
      '按序号：先判断 index < 1 或 index > values.length，越界直接给 null。',
      '按序号合法时，第 index 个结点的值就是 values[index-1]；但说明中用「沿 next 走 index 次」理解其线性开销。',
      '按值：用循环从 0 到 values.length-1，命中时返回 i+1。',
      '循环结束仍未命中，按值查找返回 0。',
    ],
  },
  quiz: [
    {
      id: 'ds-linked-list-search-q1',
      stem: '单链表按序号查找第 i 个结点的时间复杂度是？',
      options: ['O(1)', 'O(log n)', 'O(n)', 'O(n²)'],
      answer: 2,
      explain: '单链表不支持随机存取，必须从头沿 next 逐个前进到第 i 个结点，最坏要走 n 步，故为 O(n)。',
      syllabusId: 'C-DS-02-07',
    },
    {
      id: 'ds-linked-list-search-q2',
      stem: '关于带头结点的单链表，下列说法正确的是？',
      options: [
        '头结点存放线性表的第一个数据元素',
        '头结点的数据域必须存链表长度',
        '头结点不存数据，可使插入删除等操作统一处理',
        '头指针直接指向最后一个结点',
      ],
      answer: 2,
      explain: '头结点是为操作方便附加的结点，其数据域通常不存有效数据，next 指向第一个数据结点，从而避免对表头操作特判。',
      syllabusId: 'C-DS-02-07',
    },
    {
      id: 'ds-linked-list-search-q3',
      stem: '在长度为 n 的单链表中按值查找，若每个元素查找概率相等，成功查找的平均比较次数约为？',
      options: ['n', '(n+1)/2', 'log₂n', 'n²/2'],
      answer: 1,
      explain: '等概率下比较次数为 1+2+…+n 的平均值，即 (n+1)/2，时间复杂度仍为 O(n)。',
      syllabusId: 'C-DS-02-07',
    },
  ],
};