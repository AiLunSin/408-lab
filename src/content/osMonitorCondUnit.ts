import type { UnitContent } from './types';

const STARTER = `// 管程条件变量模拟：
// ops 是 'wait' 或 'signal' 的序列。约定调用 wait 时条件不满足，
// 当前进程进入该条件变量的等待队列；signal 时若队列非空则唤醒队首进程。
// 返回 [最终等待队列长度, 累计唤醒次数]。
function solve(ops) {
  // TODO: 维护等待队列长度，遇 wait 加一，遇 signal 且队列非空则减一并记录一次唤醒
  return [-1, -1];
}
`;

export const osMonitorCondUnit: UnitContent = {
  id: 'os-monitor-cond',
  title: '管程与条件变量',
  course: '操作系统',
  chapter: '进程管理',
  level: 'advanced',
  summary:
    '管程把共享数据和对它们的操作封装在一起，同一时刻只允许一个进程进入管程，从而由编译器保证互斥。条件变量用于在管程内部实现同步：当条件不满足时进程调用 wait 进入该条件变量的等待队列并释放管程；条件满足时另一进程调用 signal 唤醒一个等待者。条件变量本身没有计数值，signal 在无等待者时无效果，这与信号量不同。',
  syllabus: [
    {
      syllabusId: 'C-OS-02-16',
      text: '管程（Monitor）与条件变量',
    },
  ],
  explain: {
    paragraphs: [
      '管程（monitor）是一种高级同步机制：它把共享变量以及所有访问这些变量的过程封装在一起，并保证任一时刻最多只有一个进程能在管程内执行。互斥由编译器自动加锁实现，程序员不必像用信号量那样手工编写 P/V，从而减少了同步错误。',
      '管程由四部分组成：管程的名称、共享数据的说明、对共享数据操作的一组过程（函数），以及对共享数据初始化的语句。进程调用管程内的过程时自动获得管程的互斥权，过程返回或调用 wait 时释放；其他进程只能等待。',
      '条件变量用于管程内的同步。它不像信号量那样有数值，也不记录历史 signal：条件变量只维护一个等待队列，wait 把调用进程挂到该队列并释放管程（让其他进程进入），signal 从队列中唤醒一个等待进程。若调用 signal 时没有等待者，这次 signal 就丢失、不起作用。',
      '条件变量的 wait/signal 语义有两种经典约定：Hoare 语义下，被 signal 唤醒的进程立即抢占管程继续执行，signal 者随后进入等待；Mesa 语义下，signal 只是把被唤醒进程移到就绪队列，signal 者继续执行完再释放管程。实际系统（如 Java）多采用 Mesa 语义，因此唤醒后需要重新检查条件。',
      '408 选择题常考：管程的互斥由谁保证（编译器/语言机制）、管程的组成、条件变量与信号量的区别（条件变量无值、signal 无等待者时无效、wait 必须释放管程），以及 Hoare 与 Mesa 语义的差别。注意条件变量不能单独使用，只能出现在管程内部。',
    ],
    points: [
      '管程封装共享数据与操作，同一时刻仅一个进程在管程内执行。',
      '管程互斥由编译器/语言机制保证，无需手工 P/V。',
      '条件变量只维护等待队列，没有计数值，signal 无等待者时丢失。',
      'wait 使进程进入条件变量等待队列并释放管程；signal 唤醒一个等待者。',
      'Hoare 语义被唤醒者立即执行，Mesa 语义仅移入就绪队列需重新检查条件。',
    ],
  },
  viz: 'array',
  vizData: {
    cells: [0, 0, 0, 0],
    steps: [
      {
        text: '条件变量 cond 的等待队列初始为空，长度 0。',
        cells: [0, 0, 0, 0],
        highlight: [],
      },
      {
        text: '进程 P1 条件不满足，调用 cond.wait：进入等待队列，长度变为 1 并释放管程。',
        cells: [1, 0, 0, 0],
        highlight: [0],
      },
      {
        text: '进程 P2 也条件不满足，调用 cond.wait：队列长度变为 2。',
        cells: [1, 1, 0, 0],
        highlight: [0, 1],
      },
      {
        text: '进程 P3 条件满足，调用 cond.signal：唤醒队首 P1，队列长度减为 1。',
        cells: [0, 1, 0, 0],
        highlight: [1],
      },
      {
        text: '再次 signal 唤醒 P2，队列清空，累计唤醒 2 次。',
        cells: [0, 0, 0, 0],
        highlight: [],
      },
    ],
  },
  exercise: {
    kind: 'function',
    id: 'os-monitor-cond-01',
    title: '模拟条件变量 wait/signal 后的等待队列',
    statement:
      '实现 solve(ops)。ops 是字符串数组，每个元素为 "wait" 或 "signal"，表示对同一条件变量的一次操作。约定：调用 wait 时条件不满足，当前进程进入等待队列（队列长度加一）；调用 signal 时若等待队列非空，则唤醒队首进程（队列长度减一，累计唤醒次数加一），若队列为空则本次 signal 无效果。' +
      '请返回数组 [最终等待队列长度, 累计唤醒次数]。例如 ops = ["wait","wait","signal"] 返回 [1,1]。',
    entry: 'solve',
    starter: STARTER,
    language: 'js',
    tests: [
      { name: '没有任何操作', args: [[]], expected: [0, 0] },
      { name: '一次 wait', args: [['wait']], expected: [1, 0] },
      { name: '空队列 signal 无效果', args: [['signal']], expected: [0, 0] },
      { name: 'wait 后立即 signal', args: [['wait', 'signal']], expected: [0, 1] },
      { name: '两个等待只唤醒一个', args: [['wait', 'wait', 'signal']], expected: [1, 1] },
      { name: '两次 signal 唤醒全部', args: [['wait', 'wait', 'signal', 'signal']], expected: [0, 2] },
      { name: '先 signal 后 wait', args: [['signal', 'wait']], expected: [1, 0] },
      { name: '交替 wait 与 signal', args: [['wait', 'signal', 'wait', 'signal']], expected: [0, 2] },
      { name: '多余的 signal 被忽略', args: [['signal', 'wait', 'signal', 'signal']], expected: [0, 1] },
    ],
    hints: [
      '维护 waiting 与 woken 两个计数器，分别表示等待队列长度和累计唤醒次数。',
      '遇到 wait 时 waiting++。',
      '遇到 signal 时若 waiting > 0，则 waiting-- 且 woken++；否则什么都不做。',
    ],
  },
  quiz: [
    {
      id: 'os-monitor-cond-q1',
      stem: '管程内的互斥是由谁保证的？',
      options: ['程序员手写 P/V 操作', '编译器/语言机制自动加锁', '操作系统调度器', '硬件总线仲裁'],
      answer: 1,
      explain:
        '管程把共享数据与操作封装起来，互斥由编译器或语言运行时自动保证，进程进入管程过程时自动获得互斥权。',
      syllabusId: 'C-OS-02-16',
    },
    {
      id: 'os-monitor-cond-q2',
      stem: '关于条件变量的 signal 操作，正确的是？',
      options: [
        '条件变量有计数值，signal 会累加',
        '若当前没有等待者，signal 不起作用',
        'signal 必须由等待进程自己调用',
        'signal 会使等待队列长度加一',
      ],
      answer: 1,
      explain:
        '条件变量不保存计数值，signal 只在队列非空时唤醒一个等待者；无等待者时这次 signal 丢失、无效果。',
      syllabusId: 'C-OS-02-16',
    },
    {
      id: 'os-monitor-cond-q3',
      stem: '进程在管程内调用条件变量的 wait 时，会执行什么操作？',
      options: [
        '继续占用管程并忙等',
        '进入该条件变量的等待队列并释放管程',
        '永久终止',
        '直接唤醒所有等待进程',
      ],
      answer: 1,
      explain:
        'wait 把调用进程挂到条件变量等待队列上并释放管程，让其他进程可以进入管程，条件满足后由 signal 唤醒。',
      syllabusId: 'C-OS-02-16',
    },
  ],
};