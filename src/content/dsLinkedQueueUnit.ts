import type { UnitContent } from './types';

const STARTER = `// 链队列模拟：带头结点，front 指向队头结点，rear 指向队尾结点。
// ops 操作：['enqueue', x] 入队、['dequeue'] 出队、['front'] 取队头、['size'] 取元素个数。
// 返回所有 front / size 查询的结果（按出现顺序）；空队 front 返回 -1，空队 dequeue 直接忽略。
function solve(ops) {
  // TODO: 用数组维护队头与队尾，依次执行操作并收集查询结果
  return [];
}
`;

export const dsLinkedQueueUnit: UnitContent = {
  id: 'ds-linked-queue',
  title: '链队列：带头结点的链式队列',
  course: '数据结构',
  chapter: '栈和队列',
  level: 'basic',
  summary:
    '链队列用单链表实现先进先出结构，通常带头结点：front 指向头结点（其 next 才是队头元素），rear 指向队尾结点。入队只在队尾插入，出队只删除队头结点，两者均为 O(1)。当出队使队列变空时，必须把 rear 重新指回 front（即头结点），否则会丢失队尾引用。',
  syllabus: [
    {
      syllabusId: 'C-DS-03-08',
      text: '链队列：带头结点的链式队列，队头/队尾指针维护',
    },
  ],
  explain: {
    paragraphs: [
      '队列是只允许在一端插入、另一端删除的线性表，遵循先进先出（FIFO）原则。允许插入的一端叫队尾（rear），允许删除的一端叫队头（front）。链队列用单链表实现队列，不需要预先分配连续空间。',
      '带头结点的链队列中，front 指向头结点，头结点的 next 指向队头元素；rear 指向队尾结点。初始为空时，front 与 rear 都指向头结点，头结点的 next 为 null，判空条件为 front === rear（或 front.next === null）。',
      '入队（enqueue）只在队尾进行：新建结点 p 存放元素 x，令 rear.next = p，再令 rear = p。出队（dequeue）只在队头进行：若队列为空则不能出队；否则取队头结点 q = front.next，令 front.next = q.next，返回 q 的元素并释放 q。',
      '链队列最关键的特殊情况是“出队后队列变空”：若出队的是最后一个元素，删除后 front.next 变为 null，此时 rear 仍指向刚被删除的结点，成为悬空引用。必须判断 front.next === null 并把 rear 重新指回 front，保证空队列时 rear === front。模拟实现中同样要注意：出队到空时队尾索引必须复位。',
      '与顺序队列对比：顺序队列需要处理假溢出，常用循环队列（牺牲一个单元判满）；链队列不存在假溢出和队列满问题（除内存耗尽），但每个结点有指针开销。408 常考带头结点链队列的判空、入队出队指针变化、以及“出队后队空时 tail 重置”这一细节。',
    ],
    points: [
      '链队列用单链表实现，遵循先进先出。',
      '带头结点时 front 指向头结点，front.next 才是队头；rear 指向队尾。',
      '入队：rear.next = p; rear = p；出队：删除 front.next 并让 front.next 后移。',
      '出队最后一个元素后队列变空，必须把 rear 复位到 front。',
      '链队列无假溢出、一般无队满问题，但有指针空间开销。',
    ],
  },
  viz: 'array',
  vizData: {
    cells: [1, 2, 3],
    steps: [
      {
        text: '空链队列：front 与 rear 都指向头结点，头结点 next 为空。',
        cells: [],
        highlight: [],
      },
      {
        text: 'enqueue 1：在队尾插入结点 1，rear 指向结点 1。',
        cells: [1],
        highlight: [0],
      },
      {
        text: 'enqueue 2：在结点 1 之后插入结点 2，rear 后移。',
        cells: [1, 2],
        highlight: [1],
      },
      {
        text: 'enqueue 3：队列变为 [1, 2, 3]，队头是 1，队尾是 3。',
        cells: [1, 2, 3],
        highlight: [2],
      },
      {
        text: 'dequeue：删除队头结点 1，front 后移，队列变为 [2, 3]。',
        cells: [2, 3],
        highlight: [0],
      },
      {
        text: '若再出队 2、3 使队列变空，必须把 rear 重新复位到 front，避免悬空。',
        cells: [],
        highlight: [],
      },
    ],
  },
  exercise: {
    kind: 'function',
    id: 'ds-linked-queue-01',
    title: '模拟链队列的入队、出队与查询',
    statement:
      "实现 solve(ops)。ops 是操作数组，每个操作为：['enqueue', x] 表示把整数 x 入队；['dequeue'] 表示出队；['front'] 表示读取队头元素但不出队；['size'] 表示读取当前元素个数。" +
      '请按顺序执行所有操作，返回所有 front 与 size 查询的结果数组（按出现顺序）。约定：空队列执行 front 返回 -1；空队列执行 dequeue 直接忽略。' +
      "例如 [['enqueue',1],['enqueue',2],['front'],['dequeue'],['size']] 返回 [1, 1]。",
    entry: 'solve',
    starter: STARTER,
    language: 'js',
    tests: [
      { name: '单元素入队后取队头', args: [[['enqueue', 1], ['front']]], expected: [1] },
      { name: '先入先出顺序正确', args: [[['enqueue', 1], ['enqueue', 2], ['enqueue', 3], ['front'], ['dequeue'], ['front']]], expected: [1, 2] },
      { name: '全部出队后 size 为 0', args: [[['enqueue', 1], ['enqueue', 2], ['dequeue'], ['dequeue'], ['size']]], expected: [0] },
      { name: '空队取队头返回 -1', args: [[['front']]], expected: [-1] },
      { name: '空队出队被忽略后查询', args: [[['enqueue', 5], ['dequeue'], ['front'], ['size']]], expected: [-1, 0] },
      { name: '出队后再入队队尾正确', args: [[['enqueue', 1], ['enqueue', 2], ['enqueue', 3], ['dequeue'], ['dequeue'], ['enqueue', 4], ['front'], ['size']]], expected: [3, 2] },
      { name: '空队出队不影响 size', args: [[['dequeue'], ['size']]], expected: [0] },
      { name: '交替入队出队顺序', args: [[['enqueue', 7], ['enqueue', 8], ['front'], ['dequeue'], ['dequeue'], ['front']]], expected: [7, -1] },
    ],
    hints: [
      '用一个数组 q 模拟队列，队头在数组下标 0，队尾在末尾。',
      "enqueue 用 q.push(x)，dequeue 用 q.shift()（队空时先判断长度再出队）。",
      "front 查询返回 q.length ? q[0] : -1，size 查询返回 q.length，把查询结果依次 push 到 out。",
    ],
  },
  quiz: [
    {
      id: 'ds-linked-queue-q1',
      stem: '带头结点的链队列中，判断队列为空的条件是？',
      options: ['front === null', 'front === rear（即 front.next === null）', 'rear === null', 'rear.next === front'],
      answer: 1,
      explain: '带头结点时 front 与 rear 初始都指向头结点，队列为空时 front === rear，等价于 front.next === null。',
      syllabusId: 'C-DS-03-08',
    },
    {
      id: 'ds-linked-queue-q2',
      stem: '带头结点链队列执行出队操作，删除的是哪个结点？',
      options: ['rear 指向的队尾结点', '头结点本身', 'front.next 指向的队头结点', 'front 指向的结点'],
      answer: 2,
      explain: 'front 指向头结点，真正的队头元素是 front.next，因此出队删除 front.next 指向的结点。',
      syllabusId: 'C-DS-03-08',
    },
    {
      id: 'ds-linked-queue-q3',
      stem: '链队列出队后队列变为空时，为什么要把 rear 复位到 front？',
      options: [
        '为了让队列变成循环队列',
        '否则 rear 仍指向已删除结点，成为悬空引用，后续入队会出错',
        '为了释放头结点',
        '为了提高出队速度到 O(1) 以外的水平',
      ],
      answer: 1,
      explain: '出队最后一个元素后 front.next 为空，若不复位 rear，rear 仍指向被删除结点，后续入队会挂到悬空结点之后。',
      syllabusId: 'C-DS-03-08',
    },
  ],
};