import type { UnitContent } from './types';

const STARTER = `// 有界缓冲区生产者-消费者：capacity 为缓冲区容量，ops 为操作序列。
// produce：若缓冲区未满则把 value 放入队尾，否则记一次生产阻塞。
// consume：若缓冲区非空则从队首取出一个元素，否则记一次消费阻塞。
// 返回 [最终缓冲区内容数组, 生产阻塞次数, 消费阻塞次数]。
function solve(capacity, ops) {
  // TODO: 用队列模拟缓冲区，分别统计满阻塞与空阻塞
  return [[], 0, 0];
}
`;

export const producerConsumerUnit: UnitContent = {
  id: 'os-producer-consumer',
  title: '生产者-消费者与有界缓冲区',
  course: '操作系统',
  chapter: '进程管理',
  level: 'basic',
  summary:
    '生产者-消费者是进程同步的经典模型：生产者把数据放入有界缓冲区，消费者从缓冲区取走数据。缓冲区满时生产者必须等待，缓冲区空时消费者必须等待。通常用 empty、full 两个同步信号量加一个 mutex 互斥信号量实现，P 的顺序不能颠倒，否则会死锁。',
  syllabus: [
    {
      syllabusId: 'C-OS-02-17',
      text: '经典问题：生产者-消费者',
    },
  ],
  explain: {
    paragraphs: [
      '生产者-消费者问题描述两组进程共享一个容量为 n 的有界缓冲区：生产者不断产生数据并放入缓冲区，消费者不断从缓冲区取出数据处理。缓冲区是临界资源，同一时刻只能有一个进程访问；同时还要处理两种边界——缓冲区满时生产者不能再放，缓冲区空时消费者不能再取。',
      '标准信号量解法设置三个信号量：empty 表示空缓冲区数量，初值为 n；full 表示已放数据的缓冲区数量，初值为 0；mutex 用于保护缓冲区的互斥访问，初值为 1。生产者执行 P(empty)、P(mutex)、放入、V(mutex)、V(full)；消费者执行 P(full)、P(mutex)、取出、V(mutex)、V(empty)。',
      'P 的顺序非常关键。生产者必须先 P(empty) 再 P(mutex)，消费者必须先 P(full) 再 P(mutex)。如果先 P(mutex)，生产者可能在缓冲区满时占着互斥锁去等待 empty，消费者又因为拿不到 mutex 无法取走数据，双方互相等待形成死锁。V 的顺序通常不严格，但 V(mutex) 一般先于 V(empty)/V(full)，以减少无谓唤醒。',
      '缓冲区通常按循环队列组织：放入位置 rear = (rear+1) mod n，取出位置 front = (front+1) mod n，用元素个数 count 或空/满标志区分队空与队满。本题用 FIFO 队列模拟：满时生产请求阻塞、空时消费请求阻塞，并分别统计阻塞次数，帮助理解两个同步信号量的作用方向。',
      '408 常考：信号量初值与含义、P/V 顺序与死锁、缓冲区大小对同步的影响，以及把生产者-消费者推广到多生产者多消费者（mutex 仍只需一个，empty/full 由所有进程共享）。力扣 1188“设计有界阻塞队列”是该模型的工程化版本，核心仍是满等待与空等待。',
    ],
    points: [
      'empty 初值 n，full 初值 0，mutex 初值 1。',
      '生产者先 P(empty) 再 P(mutex)；消费者先 P(full) 再 P(mutex)。',
      '缓冲区满则生产者阻塞，空则消费者阻塞。',
      'P 顺序颠倒可能死锁；多个生产者/消费者仍共用一个 mutex。',
      '缓冲区常按循环队列实现，需区分队空与队满。',
    ],
  },
  viz: 'array',
  vizData: {
    cells: [1, 2, 0, 0],
    steps: [
      { text: '容量为 4 的缓冲区初始为空，empty=4、full=0、mutex=1。', cells: [0, 0, 0, 0], highlight: [] },
      { text: '生产者放入 1：P(empty) 成功，缓冲区变为 [1]。', cells: [1, 0, 0, 0], highlight: [0] },
      { text: '再放入 2：缓冲区变为 [1,2]，empty 减为 2。', cells: [1, 2, 0, 0], highlight: [1] },
      { text: '消费者取走队首 1：缓冲区变为 [2]，full 减为 1。', cells: [2, 0, 0, 0], highlight: [0] },
      { text: '队列保持先进先出；满时生产阻塞、空时消费阻塞。', cells: [2, 0, 0, 0], highlight: [0] },
    ],
  },
  exercise: {
    kind: 'function',
    id: 'os-producer-consumer-01',
    title: '模拟有界缓冲区的生产者与消费者',
    statement:
      "实现 solve(capacity, ops)：capacity 为缓冲区容量，ops 是操作数组。每个操作是 {op:'produce', value} 或 {op:'consume'}。produce 时若缓冲区未满，把 value 放入队尾；否则该次生产阻塞，生产阻塞次数加 1。consume 时若缓冲区非空，从队首取出一个元素；否则该次消费阻塞，消费阻塞次数加 1。返回 [最终缓冲区内容数组, 生产阻塞次数, 消费阻塞次数]。",
    entry: 'solve',
    starter: STARTER,
    language: 'js',
    tests: [
      {
        name: '缓冲区满导致生产阻塞',
        args: [2, [{ op: 'produce', value: 1 }, { op: 'produce', value: 2 }, { op: 'produce', value: 3 }]],
        expected: [[1, 2], 1, 0],
      },
      { name: '空缓冲区消费阻塞', args: [2, [{ op: 'consume' }]], expected: [[], 0, 1] },
      {
        name: '生产消费交替',
        args: [2, [{ op: 'produce', value: 5 }, { op: 'consume' }, { op: 'produce', value: 6 }]],
        expected: [[6], 0, 0],
      },
      {
        name: '容量 1 的连续消费',
        args: [1, [{ op: 'produce', value: 9 }, { op: 'consume' }, { op: 'consume' }]],
        expected: [[], 0, 1],
      },
      {
        name: '先进先出',
        args: [
          3,
          [
            { op: 'produce', value: 1 },
            { op: 'produce', value: 2 },
            { op: 'produce', value: 3 },
            { op: 'consume' },
            { op: 'produce', value: 4 },
          ],
        ],
        expected: [[2, 3, 4], 0, 0],
      },
      { name: '容量为 0 全部生产阻塞', args: [0, [{ op: 'produce', value: 1 }]], expected: [[], 1, 0] },
      { name: '没有操作', args: [2, []], expected: [[], 0, 0] },
      {
        name: '阻塞后重新生产',
        args: [
          2,
          [
            { op: 'produce', value: 1 },
            { op: 'produce', value: 2 },
            { op: 'produce', value: 3 },
            { op: 'consume' },
            { op: 'produce', value: 4 },
          ],
        ],
        expected: [[2, 4], 1, 0],
      },
      { name: '先消费后生产', args: [1, [{ op: 'consume' }, { op: 'produce', value: 9 }]], expected: [[9], 0, 1] },
    ],
    hints: [
      '用一个数组表示 FIFO 缓冲区，capacity 为容量上限。',
      'produce 时先判断 buf.length < capacity；不满足就只增加生产阻塞计数。',
      'consume 时先判断 buf.length > 0；不满足就只增加消费阻塞计数。',
      '取出队首用 shift，放入队尾用 push，保证先进先出。',
    ],
  },
  quiz: [
    {
      id: 'q1',
      stem: '生产者-消费者问题中，empty 与 full 两个信号量的初值通常分别是？',
      options: ['0 和 n', 'n 和 0', '1 和 1', 'n 和 n'],
      answer: 1,
      explain: 'empty 表示空缓冲区数量，初值为容量 n；full 表示已放数据数量，初值为 0。',
      syllabusId: 'C-OS-02-17',
    },
    {
      id: 'q2',
      stem: '生产者进程中若先执行 P(mutex) 再执行 P(empty)，可能出现的后果是？',
      options: ['提高并发度', '缓冲区满时死锁', '消费者被饿死但生产者正常', '缓冲区自动扩容'],
      answer: 1,
      explain: '缓冲区满时生产者占着 mutex 等 empty，消费者拿不到 mutex 无法消费，双方互相等待造成死锁。',
      syllabusId: 'C-OS-02-17',
    },
    {
      id: 'q3',
      stem: '有多个生产者与多个消费者时，互斥信号量 mutex 应该？',
      options: ['每个生产者一个', '每个消费者一个', '所有进程共用一个', '不需要 mutex'],
      answer: 2,
      explain: '缓冲区是同一份临界资源，所有生产者与消费者必须共用同一个 mutex 才能保证互斥访问。',
      syllabusId: 'C-OS-02-17',
    },
  ],
};