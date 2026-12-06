import type { UnitContent } from './types';

const STARTER = `function createStack() {
  const items = [];

  return {
    // 入栈：把 value 放到栈顶
    push(value) {
      // TODO
    },
    // 出栈：移除并返回栈顶元素；栈空时返回 undefined
    pop() {
      // TODO
    },
    // 返回当前元素个数
    size() {
      // TODO
    },
    // 查看栈顶但不删除；栈空时返回 undefined
    peek() {
      // TODO
    },
  };
}
`;

export const stackUnit: UnitContent = {
  id: 'ds-linear-list-stack',
  title: '栈（Stack）',
  course: '数据结构',
  chapter: '线性表',
  level: 'basic',
  summary:
    '栈是一种只允许在同一端（栈顶）进行插入和删除的线性表，遵循“后进先出（LIFO）”。本单元通过动画理解入栈/出栈，再亲手用代码实现一个栈。',
  syllabus: [
    { syllabusId: 'C-DS-03-01', text: '栈的基本概念与后进先出（LIFO）特性' },
    { syllabusId: 'C-DS-03-02', text: '顺序栈的存储结构与基本操作（push/pop）' },
  ],
  explain: {
    paragraphs: [
      '栈（Stack）是操作受限的线性表：只允许在表的一端进行插入和删除，这一端称为“栈顶（top）”，另一端称为“栈底（bottom）”。',
      '由于只能在栈顶操作，最后入栈的元素会最先出栈，这种特性称为“后进先出（Last In First Out，LIFO）”。入栈叫 push，出栈叫 pop。',
      '用数组实现顺序栈时，可以用一个“栈顶指针 top”指向栈顶元素的位置，初始时栈空，top = -1；每入栈一个元素 top 加 1，出栈则减 1。',
    ],
    points: [
      '栈的核心特性：后进先出（LIFO）。',
      'push（入栈）与 pop（出栈）都只发生在栈顶，时间复杂度均为 O(1)。',
      '空栈执行 pop 会产生“下溢（underflow）”；满栈执行 push 会产生“上溢（overflow）”。',
      '常见应用：表达式求值、括号匹配、函数调用栈、递归。',
    ],
  },
  viz: 'stack',
  exercise: {
    kind: 'stack',
    id: 'ds-stack-basic-01',
    title: '实现一个栈',
    statement:
      '请实现函数 createStack()，返回一个对象，包含 push(value)、pop()、size()、peek() 四个方法。约定：空栈 pop() 与 peek() 均返回 undefined。系统会用多组用例自动校验。',
    entry: 'createStack',
    starter: STARTER,
    language: 'js',
    tests: [
      {
        name: '基本 push / pop / size',
        ops: [
          { op: 'push', value: 1 },
          { op: 'size' },
          { op: 'push', value: 2 },
          { op: 'size' },
          { op: 'pop' },
          { op: 'size' },
          { op: 'pop' },
          { op: 'size' },
        ],
        expected: [1, 1, 2, 2, 2, 1, 1, 0],
      },
      {
        name: 'LIFO：后进先出',
        ops: [
          { op: 'push', value: 10 },
          { op: 'push', value: 20 },
          { op: 'push', value: 30 },
          { op: 'pop' },
          { op: 'pop' },
          { op: 'pop' },
        ],
        expected: [1, 2, 3, 30, 20, 10],
      },
      {
        name: '空栈 pop 返回 undefined',
        ops: [{ op: 'pop' }, { op: 'size' }],
        expected: [undefined, 0],
      },
      {
        name: 'peek 不删除栈顶',
        ops: [
          { op: 'push', value: 5 },
          { op: 'peek' },
          { op: 'size' },
          { op: 'pop' },
        ],
        expected: [1, 5, 1, 5],
      },
    ],
    hints: [
      '用一个数组 items 保存元素：push 用 items.push(value)。',
      'pop 用 items.pop()，当 items 为空时它本来就返回 undefined。',
      'size 返回 items.length；peek 返回 items[items.length - 1]。',
    ],
  },
  quiz: [
    {
      id: 'q1',
      stem: '栈的最主要特点是？',
      options: ['先进先出（FIFO）', '后进先出（LIFO）', '可随机访问任意元素', '两端都能插入删除'],
      answer: 1,
      explain: '栈只允许在栈顶插入删除，因此后进先出。',
      syllabusId: 'C-DS-03-01',
    },
    {
      id: 'q2',
      stem: '顺序栈中，若栈顶指针 top 初值为 -1，则入栈操作通常是？',
      options: ['先存元素，top 不变', 'top 先减 1，再存元素', 'top 先加 1，再存元素', '直接覆盖栈底'],
      answer: 2,
      explain: 'top 初始为 -1 表示空栈，入栈时先 top++，再在 top 位置写入元素。',
      syllabusId: 'C-DS-03-02',
    },
    {
      id: 'q3',
      stem: '对一个空栈执行 pop 会发生什么？',
      options: ['返回栈底元素', '返回 undefined（下溢）', '自动扩容', '没有任何影响且返回 0'],
      answer: 1,
      explain: '空栈出栈属于下溢，按本单元约定返回 undefined。',
      syllabusId: 'C-DS-03-02',
    },
    {
      id: 'q4',
      stem: '栈的 push 与 pop 操作的时间复杂度是？',
      options: ['O(1)', 'O(log n)', 'O(n)', 'O(n log n)'],
      answer: 0,
      explain: '只操作栈顶，均为常数时间 O(1)。',
      syllabusId: 'C-DS-03-01',
    },
  ],
};