import type { UnitContent } from './types';

const STARTER = `// 记录型信号量 PV 模拟：init 为信号量初值，ops 为操作序列（'P' 或 'V'）。
// P：value 减 1，若 value < 0 则当前进程阻塞，等待数 +1；
// V：value 加 1，若 value <= 0 则唤醒一个等待进程，等待数 -1。
// 返回 [最终 value, 最终等待进程数]。
function solve(init, ops) {
  // TODO: 依次处理每个操作并维护 value 与等待数
  return [init, 0];
}
`;

export const semaphoreUnit: UnitContent = {
  id: 'os-semaphore-pv',
  title: '信号量与 PV 操作',
  course: '操作系统',
  chapter: '进程管理',
  level: 'basic',
  summary:
    '信号量 S 是用于进程同步与互斥的整型变量，只能通过 P（wait）和 V（signal）两个原语访问。记录型信号量用 value 与等待队列描述：P 可能使进程阻塞，V 可能唤醒等待进程。',
  syllabus: [
    { syllabusId: 'C-OS-02-15', text: '信号量与 PV 操作（整型/记录型信号量）' },
  ],
  explain: {
    paragraphs: [
      '信号量（Semaphore）是 Dijkstra 提出的进程同步工具，本质是一个受保护的整型变量加一个等待队列，只允许通过 P、V 两个原语操作，且 P、V 本身必须成对、原子执行。',
      '记录型信号量的经典定义：P(S) 执行 S.value--；若 S.value < 0，则把当前进程加入 S 的等待队列并阻塞。V(S) 执行 S.value++；若 S.value <= 0，说明仍有进程在等待，从队列中唤醒一个。',
      '注意 value 的语义：value > 0 表示还有多少个资源可用；value = 0 表示资源刚好用完且无人等待；value < 0 时，|value| 就是等待队列中的进程数。',
      '用信号量实现互斥：设 mutex 初值为 1，进入临界区前 P(mutex)，离开后 V(mutex)。初值为 1 保证同一时刻至多一个进程进入；这就是“互斥信号量”。',
      '用信号量实现同步（如生产者-消费者）时，通常会设置多个信号量：empty 表示空缓冲区数量、full 表示已填缓冲区数量、mutex 保护缓冲区。P 的顺序不能随意颠倒，否则可能死锁。',
    ],
    points: [
      'P(S)：S.value--；若 value<0 则阻塞并进入等待队列。',
      'V(S)：S.value++；若 value<=0 则唤醒一个等待进程。',
      'value<0 时，|value| = 等待队列长度。',
      '互斥信号量初值为 1；同步信号量初值由资源数量决定。',
      'P、V 必须成对出现且原子执行，P 的顺序不当可能死锁。',
    ],
  },
  viz: 'array',
  vizData: {
    cells: [1, 0, -1, 0, -1, 0, 1],
    steps: [
      { text: '初值 S=1，执行序列 P,P,V,P,V,V。', cells: [1], highlight: [0] },
      { text: '第 1 个 P：S=0，进程继续；第 2 个 P：S=−1，进程阻塞，等待数 1。', cells: [1, 0, -1], highlight: [2] },
      { text: 'V：S=0 ≤ 0，唤醒一个等待进程，等待数 0。', cells: [1, 0, -1, 0], highlight: [3] },
      { text: '再 P：S=−1 阻塞；两次 V 后 S 回到 1，等待队列清空。', cells: [1, 0, -1, 0, -1, 0, 1], highlight: [6] },
    ],
  },
  exercise: {
    kind: 'function',
    id: 'os-semaphore-pv-01',
    title: '模拟记录型信号量',
    statement:
      '实现 solve(init, ops)：init 为记录型信号量的初值，ops 是操作序列（元素为 "P" 或 "V"）。按记录型信号量规则模拟：P 时 value 减 1，若 value<0 则等待进程数加 1；V 时 value 加 1，若 value<=0 则等待进程数减 1。返回 [最终 value, 最终等待进程数]。',
    entry: 'solve',
    starter: STARTER,
    language: 'js',
    tests: [
      { name: '典型 PV 序列', args: [1, ['P', 'P', 'V', 'P', 'V', 'V']], expected: [1, 0] },
      { name: '初值 0 直接 P', args: [0, ['P']], expected: [-1, 1] },
      { name: '先 V 再 P', args: [0, ['V', 'P', 'P', 'V']], expected: [0, 0] },
      { name: '连续 V 释放资源', args: [2, ['V', 'V']], expected: [4, 0] },
      { name: '多个进程被唤醒', args: [1, ['P', 'P', 'P', 'V', 'V']], expected: [0, 0] },
    ],
    hints: [
      '用两个变量：value = init，waiting = 0。',
      '遇 "P"：value -= 1；若 value < 0 则 waiting += 1。',
      '遇 "V"：value += 1；若 value <= 0 则 waiting -= 1。最后返回 [value, waiting]。',
    ],
  },
  quiz: [
    {
      id: 'q1',
      stem: '记录型信号量中，当 S.value < 0 时，|S.value| 表示？',
      options: ['可用资源数', '等待队列中的进程数', '已释放的资源数', '信号量初值'],
      answer: 1,
      explain: 'value<0 时，其绝对值就是阻塞在该信号量等待队列上的进程数。',
      syllabusId: 'C-OS-02-15',
    },
    {
      id: 'q2',
      stem: '用于实现临界区互斥的信号量 mutex，其初值通常设为？',
      options: ['0', '1', 'n（进程数）', '−1'],
      answer: 1,
      explain: '互斥信号量初值为 1，表示一开始有一个“进入许可”。',
      syllabusId: 'C-OS-02-15',
    },
    {
      id: 'q3',
      stem: '执行 V(S) 时，若 S.value <= 0，说明？',
      options: [
        '没有进程等待，直接继续',
        '仍有进程在等待，应唤醒其中一个',
        '资源已耗尽，必须阻塞',
        '信号量出错',
      ],
      answer: 1,
      explain: 'V 先加 1，若加后 value<=0，说明加之前有进程在等待，需要唤醒一个。',
      syllabusId: 'C-OS-02-15',
    },
  ],
};