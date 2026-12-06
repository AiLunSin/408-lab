import type { UnitContent } from './types';

const STARTER = `// 实现 solve(ops) 模拟一个队列（FIFO）。
// ops 为操作数组，元素形如 ['enqueue', 3] / ['dequeue'] / ['size']。
// 返回“观测值数组”：enqueue 后返回当前长度；dequeue 返回出队元素（空队返回 undefined）；size 返回长度。
function solve(ops) {
  const q = [];
  const obs = [];
  for (const [op, v] of ops) {
    if (op === 'enqueue') {
      // TODO
    } else if (op === 'dequeue') {
      // TODO
    } else if (op === 'size') {
      // TODO
    }
  }
  return obs;
}
`;

export const queueUnit: UnitContent = {
  id: 'ds-queue-basic',
  title: '队列（Queue）',
  course: '数据结构',
  chapter: '栈、队列和数组',
  level: 'basic',
  summary:
    '队列只允许在一端（队尾）插入、另一端（队头）删除，遵循“先进先出（FIFO）”。本单元用动画理解入队/出队，再亲手用代码实现一个队列。',
  syllabus: [{ syllabusId: 'C-DS-03-06', text: '队列的定义与特性（FIFO，队尾入队、队头出队）' }],
  explain: {
    paragraphs: [
      '队列（Queue）是另一种操作受限的线性表：只允许在表的一端（队尾 rear）插入元素，在另一端（队头 front）删除元素。',
      '先入队的元素必然先出队，这种特性称为“先进先出（First In First Out，FIFO）”。入队叫 enqueue，出队叫 dequeue。',
      '队列常用于需要“按到达顺序处理”的场景：操作系统进程/作业就绪队列、打印机任务缓冲、广度优先搜索（BFS）等。',
    ],
    points: [
      '队列的核心特性：先进先出（FIFO）。',
      '队尾入队、队头出队，enqueue 与 dequeue 时间复杂度均为 O(1)。',
      '顺序队列可能存在“假溢出”，用循环队列（取模）解决空间复用问题。',
      '典型应用：BFS、任务/作业调度、缓冲区。',
    ],
  },
  viz: 'array',
  vizData: {
    cells: [],
    steps: [
      { text: '初始：空队列（队头 = 队尾）。', cells: [], highlight: [] },
      { text: 'enqueue(1)：元素 1 从队尾入队，当前长度 1。', cells: [1], highlight: [0] },
      { text: 'enqueue(2)：元素 2 入队，当前长度 2。', cells: [1, 2], highlight: [1] },
      { text: 'enqueue(3)：元素 3 入队，当前长度 3。', cells: [1, 2, 3], highlight: [2] },
      { text: 'dequeue()：队头元素 1 出队（FIFO），剩余 [2, 3]。', cells: [2, 3], highlight: [] },
      { text: 'size()：当前队列长度 2。', cells: [2, 3], highlight: [] },
    ],
  },
  exercise: {
    kind: 'function',
    id: 'ds-queue-basic-01',
    title: '用数组实现队列',
    statement:
      '实现 solve(ops) 模拟一个队列。ops 是操作数组，元素为 ["enqueue", v] / ["dequeue"] / ["size"]；返回“观测值数组”：enqueue 后返回当前长度，dequeue 返回出队元素（空队返回 undefined），size 返回长度。用数组实现先进先出。',
    entry: 'solve',
    starter: STARTER,
    language: 'js',
    tests: [
      {
        name: '基本 enqueue / size / dequeue',
        args: [
          [
            ['enqueue', 1],
            ['enqueue', 2],
            ['size'],
            ['dequeue'],
            ['size'],
          ],
        ],
        expected: [1, 2, 2, 1, 1],
      },
      {
        name: 'FIFO：先进先出',
        args: [
          [
            ['enqueue', 10],
            ['enqueue', 20],
            ['enqueue', 30],
            ['dequeue'],
            ['dequeue'],
            ['dequeue'],
          ],
        ],
        expected: [1, 2, 3, 10, 20, 30],
      },
      {
        name: '空队 dequeue 返回 undefined',
        args: [
          [
            ['dequeue'],
            ['size'],
          ],
        ],
        expected: [undefined, 0],
      },
    ],
    hints: [
      '入队用 q.push(v)：push 后 q.length 即为当前长度。',
      '出队用 q.shift()：它移除并返回队头元素，空数组时返回 undefined。',
      'size 返回 q.length；观测结果依次 push 进 obs 数组并最终返回。',
    ],
  },
  quiz: [
    {
      id: 'q1',
      stem: '队列的最主要特点是？',
      options: ['后进先出（LIFO）', '先进先出（FIFO）', '可随机访问', '只能在队头插入'],
      answer: 1,
      explain: '队列队尾入队、队头出队，因此先进先出（FIFO）。',
      syllabusId: 'C-DS-03-06',
    },
    {
      id: 'q2',
      stem: '队列的插入和删除分别发生在？',
      options: ['队头插入、队尾删除', '队尾插入、队头删除', '都在队头', '都在队尾'],
      answer: 1,
      explain: '入队在队尾（rear），出队在队头（front）。',
      syllabusId: 'C-DS-03-06',
    },
    {
      id: 'q3',
      stem: '下列哪项最适合用队列实现？',
      options: ['函数调用返回地址', '括号匹配', '图的广度优先搜索（BFS）', '表达式求值'],
      answer: 2,
      explain: 'BFS 需要按层、按到达顺序访问，用队列；括号匹配/表达式求值/函数调用用栈。',
      syllabusId: 'C-DS-03-06',
    },
    {
      id: 'q4',
      stem: '顺序队列可能出现的“假溢出”是指？',
      options: [
        '数组真的存满了',
        '队头前有空位但队尾已到数组末端，无法再入队',
        '出队时越界',
        '队列长度计算错误',
      ],
      answer: 1,
      explain: '顺序队列中元素不断出队后队头前出现空位，但队尾指针到达末尾，导致“假溢出”，用循环队列解决。',
      syllabusId: 'C-DS-03-06',
    },
  ],
};