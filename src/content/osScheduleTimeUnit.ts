import type { UnitContent } from './types';

const STARTER = `// 进程调度时机：下列事件是否可能引起调度/进程切换。
// solve(events, preemptive)：events 为事件标识数组，preemptive 表示是否抢占式调度。
// 返回 1/0 数组（1 表示该时机可能触发调度，0 表示不会），顺序与输入一致。
// create 创建、exit 终止、block 阻塞、interrupt 中断：一定可能调度，返回 1。
// wakeup 唤醒、timeslice 时间片用完：抢占式返回 1，非抢占式返回 0。
// normal 执行普通指令、critical 处于临界区：返回 0。
function solve(events, preemptive) {
  // TODO: 按事件类型与是否抢占式判断
  return [-1];
}
`;

export const osScheduleTimeUnit: UnitContent = {
  id: 'os-schedule-time',
  title: '调度时机与进程切换',
  course: '操作系统',
  chapter: '处理机调度',
  level: 'advanced',
  summary:
    '进程调度发生在进程创建、终止、阻塞、被唤醒、时间片用完、中断等时机。非抢占式调度只在进程主动放弃 CPU（终止或阻塞）时切换；抢占式调度还会在时间片用完、更高优先级进程被唤醒等时机强制切换。进程切换要保存旧进程上下文、更新 PCB、选择新进程、恢复其上下文并切换内存管理相关数据。',
  syllabus: [
    {
      syllabusId: 'C-OS-02-08',
      text: '调度时机、进程切换与过程',
    },
  ],
  explain: {
    paragraphs: [
      '进程调度（低级调度）决定就绪队列中哪个进程获得处理机。调度不是随时都发生，而是出现在特定“调度时机”。常见时机包括：新进程创建、当前进程终止、当前进程主动阻塞（如等待 I/O）、被阻塞进程被唤醒、时间片用完、发生中断或系统调用返回等。',
      '按是否可抢占，调度分两类。非抢占式（nonpreemptive）调度：进程一旦运行就一直执行，直到它终止或主动阻塞，才交出 CPU；时间片用完、高优先级进程被唤醒都不会立即切换。抢占式（preemptive）调度：系统可在时间片用完、更高优先级进程就绪、中断等时机强制剥夺当前进程的 CPU。',
      '因此“时间片用完”“高优先级进程被唤醒”是否会触发调度，取决于系统是否采用抢占式策略；而“进程终止”“进程阻塞”在任何策略下都会让出 CPU，因为它们使当前进程无法继续运行。',
      '进程切换的过程：①保存当前进程的上下文（PC、寄存器、状态字等）到其 PCB；②更新当前进程 PCB 的状态（如变为就绪或阻塞）；③把该 PCB 移入相应队列；④调度程序选择新进程；⑤更新新进程 PCB 状态为运行；⑥恢复新进程上下文；⑦切换页表、地址空间等内存管理数据，刷新 TLB。',
      '注意区分“调度”与“切换”：调度是选择进程，切换是实际更换 CPU 上运行的进程。发生了调度不一定立即切换（如选中原进程继续运行）。进程切换有开销，应减少不必要的切换。',
    ],
    points: [
      '一定触发的时机：进程创建、终止、阻塞、中断。',
      '抢占式才触发的时机：时间片用完、更高优先级进程被唤醒。',
      '非抢占式：进程主动终止或阻塞才让出 CPU。',
      '切换步骤：保存上下文 → 更新 PCB → 入/出队列 → 选新进程 → 恢复上下文 → 切换地址空间。',
      '调度是选择进程，切换是实际更换运行进程，二者不完全等价。',
    ],
  },
  viz: 'array',
  vizData: {
    cells: [1, 1, 1, 0, 0],
    steps: [
      {
        text: '非抢占式系统下，依次判断 5 个事件是否引起调度。',
        cells: [],
        highlight: [],
      },
      {
        text: '进程创建 create：新进程进入就绪队列，可能触发调度，记 1。',
        cells: [1],
        highlight: [0],
      },
      {
        text: '进程阻塞 block：当前进程让出 CPU，一定触发，记 1。',
        cells: [1, 1],
        highlight: [1],
      },
      {
        text: '进程终止 exit：当前进程结束，一定触发，记 1。',
        cells: [1, 1, 1],
        highlight: [2],
      },
      {
        text: '非抢占式下唤醒 wakeup 不抢占当前进程，记 0。',
        cells: [1, 1, 1, 0],
        highlight: [3],
      },
      {
        text: '非抢占式下时间片 timeslice 也不会强制切换，记 0；结果 [1,1,1,0,0]。',
        cells: [1, 1, 1, 0, 0],
        highlight: [4],
      },
    ],
  },
  exercise: {
    kind: 'function',
    id: 'os-schedule-time-01',
    title: '判断各调度时机是否可能触发进程调度',
    statement:
      '实现 solve(events, preemptive)。events 是事件标识字符串数组，preemptive 为 true 表示抢占式调度、false 表示非抢占式。' +
      '请对每个事件返回 1（该时机可能触发调度）或 0（不会），顺序与输入一致。规则：' +
      'create（创建）、exit（终止）、block（阻塞）、interrupt（中断）返回 1；' +
      'wakeup（唤醒）、timeslice（时间片用完）在抢占式下返回 1，非抢占式下返回 0；' +
      'normal（执行普通指令）、critical（处于临界区）返回 0。' +
      "例如 solve(['create','timeslice','normal'], false) 返回 [1,0,0]。",
    entry: 'solve',
    starter: STARTER,
    language: 'js',
    tests: [
      { name: '非抢占：创建/时间片/普通指令', args: [['create', 'timeslice', 'normal'], false], expected: [1, 0, 0] },
      { name: '抢占：创建/时间片/普通指令', args: [['create', 'timeslice', 'normal'], true], expected: [1, 1, 0] },
      { name: '非抢占：终止与阻塞', args: [['exit', 'block'], false], expected: [1, 1] },
      { name: '抢占：唤醒与时间片', args: [['wakeup', 'timeslice'], true], expected: [1, 1] },
      { name: '非抢占：唤醒与时间片', args: [['wakeup', 'timeslice'], false], expected: [0, 0] },
      { name: '中断与临界区', args: [['interrupt', 'critical'], false], expected: [1, 0] },
      { name: '抢占全事件', args: [['create', 'exit', 'block', 'interrupt', 'wakeup', 'timeslice', 'normal', 'critical'], true], expected: [1, 1, 1, 1, 1, 1, 0, 0] },
      { name: '非抢占全事件', args: [['create', 'exit', 'block', 'interrupt', 'wakeup', 'timeslice', 'normal', 'critical'], false], expected: [1, 1, 1, 1, 0, 0, 0, 0] },
    ],
    hints: [
      '先判断固定为 1 的事件：create、exit、block、interrupt。',
      '再处理依赖策略的 wakeup、timeslice：抢占式返回 1，否则 0。',
      '其余事件 normal、critical 返回 0。',
    ],
  },
  quiz: [
    {
      id: 'os-schedule-time-q1',
      stem: '下列哪种情况下，非抢占式调度也会引起进程切换？',
      options: ['时间片用完', '更高优先级进程被唤醒', '当前进程主动阻塞', '中断到来但当前进程可继续'],
      answer: 2,
      explain: '非抢占式调度只在进程终止或主动阻塞时让出 CPU；时间片用完和唤醒高优先级进程不会抢占。',
      syllabusId: 'C-OS-02-08',
    },
    {
      id: 'os-schedule-time-q2',
      stem: '进程切换过程中，不需要做的是？',
      options: ['保存当前进程的上下文', '更新当前进程的 PCB 状态', '恢复新进程的上下文', '把新进程的代码重新编译'],
      answer: 3,
      explain: '进程切换只涉及上下文保存与恢复、PCB 与队列更新、地址空间切换，不会重新编译程序。',
      syllabusId: 'C-OS-02-08',
    },
    {
      id: 'os-schedule-time-q3',
      stem: '关于“调度”和“切换”的关系，正确的是？',
      options: ['调度必然立即发生进程切换', '调度是选择进程，切换是实际更换运行的进程', '切换不需要调度', '二者完全等同'],
      answer: 1,
      explain: '调度是按策略选出下一个进程，切换是真正把 CPU 交给该进程；调度后可能仍选中原进程继续运行。',
      syllabusId: 'C-OS-02-08',
    },
  ],
};