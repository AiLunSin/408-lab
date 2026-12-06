import type { UnitContent } from './types';

const STARTER = `// 双端队列：ops 为操作数组，每个元素形如 [操作名, 值]。
// 操作名取 'pushFront' / 'pushBack' / 'popFront' / 'popBack'。
// 返回全部操作结束后队列中的元素（前端到后端）；对空队列执行 pop 时直接忽略。
function solve(ops) {
  // TODO: 用数组两端实现双端队列的插入与删除
  return [];
}
`;

export const dsDequeUnit: UnitContent = {
  id: 'ds-deque',
  title: '双端队列：两端插入与删除的合法性',
  course: '数据结构',
  chapter: '栈、队列和数组',
  level: 'basic',
  summary:
    '双端队列（Deque）允许在队列的两端分别进行插入和删除，因此它同时具备栈与队列的能力。若限定只允许一端插入，称为输入受限双端队列；若限定只允许一端删除，称为输出受限双端队列。',
  syllabus: [
    {
      syllabusId: 'C-DS-03-09',
      text: '双端队列：两端均可插入删除，输入/输出受限队列的合法性判定',
    },
  ],
  explain: {
    paragraphs: [
      '双端队列（Double-ended Queue，简称 Deque）是队列的推广：普通队列只允许队尾插入、队头删除，而双端队列在队头和队尾都可以插入和删除。若把插入和删除都限制在同一端，它就退化为栈；若两端分别固定为插入端和删除端，它就退化为普通队列。',
      '双端队列的操作有四种：队头插入（pushFront）、队尾插入（pushBack）、队头删除（popFront）、队尾删除（popBack）。由于两端都能操作，插入顺序与删除顺序可以组合出多种合法输出序列，这也是 408 选择题常考的“合法出队序列”问题。',
      '若只允许在一端插入、两端都可以删除，称为输入受限双端队列；若两端都可以插入、只允许在一端删除，称为输出受限双端队列。限制的本质是减少可能的操作组合，从而改变合法序列的判定条件。',
      '用顺序存储实现双端队列时，通常把数组看成首尾相接的环，用 front 和 rear 两个指针分别标记队头和队尾，插入和删除时向相应方向移动指针并对容量取模。这样两端操作都能在 O(1) 时间内完成，但需要处理队满与队空的判别。',
      '双端队列的典型应用包括：滑动窗口最大值（单调双端队列）、撤销操作、以及需要从两端取元素的调度场景。理解两端操作的对称性，是判断序列合法性和实现双端队列的关键。',
    ],
    points: [
      '双端队列允许在队头和队尾两端执行插入和删除。',
      '队头插入用 pushFront、队头删除用 popFront；队尾插入用 pushBack、队尾删除用 popBack。',
      '输入受限双端队列只允许一端插入；输出受限双端队列只允许一端删除。',
      '两端操作对称，顺序存储可用循环数组配合 front/rear 指针实现 O(1) 操作。',
      '单调双端队列常用于滑动窗口最大值等 O(n) 算法。',
    ],
  },
  viz: 'array',
  vizData: {
    cells: [],
    steps: [
      {
        text: '初始为空队列。执行 pushBack(1)，元素 1 从队尾进入，队列为 [1]。',
        cells: [1],
        highlight: [0],
      },
      {
        text: '执行 pushBack(2)，队列为 [1,2]；再执行 pushFront(0)，0 从队头插入，队列变为 [0,1,2]。',
        cells: [0, 1, 2],
        highlight: [0],
      },
      {
        text: '执行 popBack()，从队尾删除 2，队列变为 [0,1]。',
        cells: [0, 1],
        highlight: [1],
      },
      {
        text: '执行 popFront()，从队头删除 0，队列变为 [1]。',
        cells: [1],
        highlight: [0],
      },
      {
        text: '执行 pushFront(3)，队列变为 [3,1]；两端操作都只影响各自的端点。',
        cells: [3, 1],
        highlight: [0],
      },
    ],
  },
  exercise: {
    kind: 'function',
    id: 'ds-deque-01',
    title: '模拟双端队列操作',
    statement:
      '实现 solve(ops)。ops 是由操作组成的数组，每个元素为 [操作名, 值]：pushFront 表示从队头插入该值，pushBack 表示从队尾插入该值，popFront 表示从队头删除，popBack 表示从队尾删除（pop 操作不带值）。初始队列为空，对空队列执行 pop 直接忽略。返回全部操作结束后队列中的元素，顺序从队头到队尾。',
    entry: 'solve',
    starter: STARTER,
    language: 'js',
    tests: [
      {
        name: '两端插入',
        args: [[['pushBack', 1], ['pushBack', 2], ['pushFront', 0]]],
        expected: [0, 1, 2],
      },
      {
        name: '队头删除',
        args: [[['pushBack', 1], ['pushBack', 2], ['popFront']]],
        expected: [2],
      },
      {
        name: '队尾删除',
        args: [[['pushBack', 1], ['pushBack', 2], ['popBack']]],
        expected: [1],
      },
      {
        name: '连续队头插入得到逆序',
        args: [[['pushFront', 1], ['pushFront', 2], ['pushFront', 3]]],
        expected: [3, 2, 1],
      },
      {
        name: '空队列 pop 被忽略',
        args: [[['popFront'], ['pushBack', 5]]],
        expected: [5],
      },
      {
        name: '混合两端操作',
        args: [[['pushBack', 1], ['pushFront', 2], ['popBack'], ['pushFront', 3]]],
        expected: [3, 2],
      },
      {
        name: '全部弹出后为空',
        args: [[['pushBack', 1], ['popFront'], ['popFront']]],
        expected: [],
      },
      {
        name: '重复值分别从两端进入',
        args: [[['pushBack', 1], ['pushBack', 2], ['pushFront', 1], ['popBack'], ['popFront']]],
        expected: [1],
      },
    ],
    hints: [
      '用普通数组表示队列，队头是下标 0，队尾是末尾。',
      'pushFront 可用 unshift，pushBack 可用 push；popFront 用 shift，popBack 用 pop。',
      '删除前先判断队列是否为空，空队列直接跳过。',
    ],
  },
  quiz: [
    {
      id: 'ds-deque-q1',
      stem: '双端队列与普通队列最主要的区别是？',
      options: [
        '双端队列只能顺序存储',
        '双端队列允许在两端进行插入和删除',
        '双端队列只能存储数字',
        '双端队列不支持删除操作',
      ],
      answer: 1,
      explain: '双端队列在队头和队尾两端都可以插入和删除；普通队列只允许队尾插入、队头删除。',
      syllabusId: 'C-DS-03-09',
    },
    {
      id: 'ds-deque-q2',
      stem: '若双端队列只允许在一端插入、两端都可以删除，这种结构称为？',
      options: ['输出受限双端队列', '输入受限双端队列', '循环队列', '优先队列'],
      answer: 1,
      explain: '只允许一端插入的是输入受限双端队列；只允许一端删除的才是输出受限双端队列。',
      syllabusId: 'C-DS-03-09',
    },
    {
      id: 'ds-deque-q3',
      stem: '把双端队列的插入和删除都限制在同一端，它退化为？',
      options: ['栈', '普通队列', '优先队列', '循环链表'],
      answer: 0,
      explain: '同一端插入和删除即后进先出，正是栈的行为；普通队列要求一端插入、另一端删除。',
      syllabusId: 'C-DS-03-09',
    },
  ],
};