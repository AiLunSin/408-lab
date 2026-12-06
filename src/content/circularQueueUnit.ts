import type { UnitContent } from './types';

const STARTER = `// 用循环数组实现队列（size 计数法），容量为 capacity。
// ops: ['enqueue', v] / ['dequeue'] / ['size']
// 观测值：enqueue 成功返回入队后 size，队满返回 'overflow'；dequeue 返回出队值，队空返回 undefined；size 返回当前长度。
function solve(capacity, ops) {
  const buf = new Array(capacity);
  let head = 0;
  let tail = 0;
  let size = 0;
  const obs = [];
  for (const [op, v] of ops) {
    if (op === 'enqueue') {
      // TODO: 队满 -> push 'overflow'；否则写入 buf[tail]，tail 循环前进，size++
    } else if (op === 'dequeue') {
      // TODO: 队空 -> push undefined；否则取出 buf[head]，head 循环前进，size--
    } else if (op === 'size') {
      obs.push(size);
    }
  }
  return obs;
}
`;

export const circularQueueUnit: UnitContent = {
  id: 'ds-circular-queue',
  title: '循环队列',
  course: '数据结构',
  chapter: '栈、队列和数组',
  level: 'basic',
  summary:
    '普通顺序队列会出现“假溢出”：出队后队头前的空间无法复用。循环队列让队头/队尾指针在数组中“绕圈”，用取模复用空间，并用 size 或空出一格区分队空/队满。',
  syllabus: [{ syllabusId: 'C-DS-03-07', text: '循环队列与队空/队满判定' }],
  explain: {
    paragraphs: [
      '顺序存储的队列用一段连续空间，front 指向队头、rear 指向队尾。若单纯 rear++，出队腾出的前部空间无法再利用，rear 到达末尾却仍有空位，称为“假溢出”。',
      '循环队列把数组看作环：入队时 rear = (rear + 1) % capacity，出队时 front = (front + 1) % capacity，从而复用空间。',
      '判定队空队满：常用“size 计数法”（记录元素个数，size==0 空、size==capacity 满），或“牺牲一个单元法”（(rear+1)%capacity==front 视为满）。本单元采用 size 计数法。',
    ],
    points: [
      '元素个数 size；入队 size++，出队 size--。',
      'head 指向队头元素，tail 指向下一个可写位置，均按 capacity 取模循环前进。',
      '队空：size==0；队满：size==capacity。',
      '入队/出队均为 O(1)。',
    ],
  },
  viz: 'array',
  vizData: {
    cells: [],
    steps: [
      { text: '初始：空循环队列（容量 5，head = tail = size = 0）。', cells: [], highlight: [] },
      { text: 'enqueue(1)：写入后 size=1。', cells: [1], highlight: [0] },
      { text: 'enqueue(2)：size=2。', cells: [1, 2], highlight: [1] },
      { text: 'enqueue(3)：size=3。', cells: [1, 2, 3], highlight: [2] },
      { text: 'dequeue()：队头 1 出队，front 前移，剩余 [2, 3]。', cells: [2, 3], highlight: [] },
      { text: 'enqueue(4)：尾指针循环复用，size 保持 3，队列 [2, 3, 4]。', cells: [2, 3, 4], highlight: [2] },
      { text: 'dequeue()：队头 2 出队，剩余 [3, 4]。', cells: [3, 4], highlight: [] },
    ],
  },
  exercise: {
    kind: 'function',
    id: 'ds-circular-queue-01',
    title: '实现循环队列',
    statement:
      '实现 solve(capacity, ops) 用大小为 capacity 的循环数组（size 计数法）模拟队列。ops 为操作数组：["enqueue", v] / ["dequeue"] / ["size"]。观测值规则：enqueue 成功返回入队后 size、队满返回字符串 "overflow"；dequeue 返回出队值、队空返回 undefined；size 返回当前长度。返回观测值数组。',
    entry: 'solve',
    starter: STARTER,
    language: 'js',
    tests: [
      {
        name: '基本入队出队与溢出',
        args: [
          3,
          [
            ['enqueue', 1],
            ['enqueue', 2],
            ['enqueue', 3],
            ['enqueue', 4],
            ['size'],
            ['dequeue'],
            ['dequeue'],
            ['dequeue'],
            ['dequeue'],
          ],
        ],
        expected: [1, 2, 3, 'overflow', 3, 1, 2, 3, undefined],
      },
      {
        name: '循环复用空间',
        args: [
          2,
          [
            ['enqueue', 10],
            ['dequeue'],
            ['enqueue', 20],
            ['size'],
            ['dequeue'],
          ],
        ],
        expected: [1, 10, 1, 1, 20],
      },
      {
        name: '空队出队',
        args: [2, [['dequeue'], ['size']]],
        expected: [undefined, 0],
      },
    ],
    hints: [
      'enqueue：若 size === capacity，obs.push("overflow")；否则 buf[tail] = v; tail = (tail + 1) % capacity; size++; obs.push(size)。',
      'dequeue：若 size === 0，obs.push(undefined)；否则 const v = buf[head]; head = (head + 1) % capacity; size--; obs.push(v)。',
      'size：obs.push(size)。',
    ],
  },
  quiz: [
    {
      id: 'q1',
      stem: '循环队列主要解决顺序队列的什么问题？',
      options: ['上溢', '假溢出（空间无法复用）', '排序问题', '并发问题'],
      answer: 1,
      explain: '循环队列用取模让指针绕圈，复用出队腾出的空间，避免假溢出。',
      syllabusId: 'C-DS-03-07',
    },
    {
      id: 'q2',
      stem: '采用 size 计数法时，队满的条件是？',
      options: ['size == 0', 'size == capacity', 'head == tail', 'tail == 0'],
      answer: 1,
      explain: '记录元素个数 size，size == capacity 即队满，size == 0 即队空。',
      syllabusId: 'C-DS-03-07',
    },
    {
      id: 'q3',
      stem: '循环队列入队后，队尾指针的正确更新方式是？',
      options: ['tail = tail + 1', 'tail = (tail + 1) % capacity', 'tail = (tail - 1) % capacity', 'tail 不变'],
      answer: 1,
      explain: '取模使其到末尾后回到 0，实现环形复用。',
      syllabusId: 'C-DS-03-07',
    },
  ],
};