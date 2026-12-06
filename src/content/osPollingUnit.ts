import type { UnitContent } from './types';

const STARTER = `// 程序查询（轮询）方式的时间开销：
// interval 为轮询间隔，readyTime 为设备就绪时刻（从 t=0 计）。
// CPU 在 t = interval, 2*interval, 3*interval, ... 依次查询设备状态。
// 返回 [查到就绪所需的轮询次数, 其中设备尚未就绪的空转轮询次数]。
// 约定 readyTime=0 时第 1 次查询即就绪。
function solve(interval, readyTime) {
  // TODO: 计算最小的 k 使 k*interval >= readyTime
  return [0, 0];
}
`;

export const osPollingUnit: UnitContent = {
  id: 'os-polling-io',
  title: '程序查询方式（轮询）',
  course: '操作系统',
  chapter: '输入输出管理',
  level: 'basic',
  summary:
    '程序查询方式（程序直接控制方式/轮询）由 CPU 不断读取设备状态寄存器，判断设备是否就绪；未就绪则循环等待，就绪后再用 I/O 指令完成数据传送。它实现简单、硬件开销小，但 CPU 会把大量时间浪费在反复查询上，无法与 I/O 并行，只适合简单或低速设备。',
  syllabus: [
    {
      syllabusId: 'C-OS-05-02',
      text: 'I/O 控制方式：程序查询（轮询）',
    },
  ],
  explain: {
    paragraphs: [
      '程序查询方式是最简单的 I/O 控制方式。CPU 启动 I/O 设备后，反复执行“读设备状态寄存器—判断是否就绪”的循环：若设备未就绪就继续查询（空转等待），一旦状态为就绪，就通过 I/O 指令把数据在设备与内存之间传送。',
      '在这种方式下，数据传送完全由 CPU 控制，CPU 与设备串行工作：设备工作期间 CPU 只能轮询等待，不能执行其他程序。因此 CPU 的时间大量消耗在查询上，系统效率低，但硬件结构简单、控制方便，适合对速度要求不高的简单设备或专用系统。',
      '轮询的时间开销取决于设备就绪时刻与轮询间隔。设轮询间隔为 P、设备在 t = R 时刻就绪，CPU 在 t = P, 2P, 3P, … 查询，则首次查到就绪的最小轮询次数 k 满足 k·P ≥ R，即 k = max(1, ⌈R / P⌉)（R = 0 时第一次查询即就绪，计 1 次）。在就绪之前进行的 k − 1 次查询都是空转，浪费 CPU 时间。',
      '程序查询方式还可分为“立即查询”和“定时查询”等形式；前者在设备启动后马上查询，后者按固定间隔查询。查询过程中 CPU 需要不断访问设备状态端口，因此端口编址方式（统一编址/独立编址）也会影响指令形式。',
      '与中断方式、DMA 方式对比：程序查询由 CPU 反复主动询问，CPU 与 I/O 串行；中断方式由设备主动通知 CPU，CPU 可与 I/O 并行；DMA 方式由 DMA 控制器直接搬运数据，仅在传送结束时中断 CPU。408 常考三者的 CPU 开销、并行性与适用场景对比，以及轮询次数/等待时间的计算。',
    ],
    points: [
      '程序查询方式由 CPU 反复读状态寄存器判断设备是否就绪。',
      '未就绪时 CPU 空转等待，CPU 与设备串行工作，效率低。',
      '首次就绪的轮询次数 k = max(1, ⌈就绪时刻 / 轮询间隔⌉)。',
      '就绪前的 k−1 次查询为空转，浪费 CPU 时间。',
      '方式简单、硬件开销小，适合低速简单设备；不适合高并发 I/O。',
    ],
  },
  viz: 'array',
  vizData: {
    cells: [0, 2, 4, 6],
    steps: [
      {
        text: '轮询间隔 P = 2，设备在 R = 5 时刻就绪。',
        cells: [0, 2, 4, 6],
        highlight: [],
      },
      {
        text: '第 1 次查询 t = 2：设备未就绪，CPU 空转。',
        cells: [0, 2, 4, 6],
        highlight: [1],
      },
      {
        text: '第 2 次查询 t = 4：设备仍未就绪，继续空转。',
        cells: [0, 2, 4, 6],
        highlight: [2],
      },
      {
        text: '第 3 次查询 t = 6：此时 6 ≥ 5，设备已就绪，开始传送数据。',
        cells: [0, 2, 4, 6],
        highlight: [3],
      },
      {
        text: '共轮询 3 次，其中前 2 次为空转，CPU 空等 2 个轮询周期。',
        cells: [0, 2, 4, 6],
        highlight: [1, 2],
      },
    ],
  },
  exercise: {
    kind: 'function',
    id: 'os-polling-01',
    title: '计算程序查询方式的轮询次数与空转次数',
    statement:
      '实现 solve(interval, readyTime)，interval 为轮询间隔 P，readyTime 为设备就绪时刻 R（从 t=0 计）。' +
      'CPU 在 t = P, 2P, 3P, … 依次查询设备状态。请返回数组 [轮询总次数, 空转次数]，其中轮询总次数是首次查到设备就绪所执行的查询次数，空转次数是就绪之前那些未就绪的查询次数。' +
      '约定 readyTime=0 时第 1 次查询即就绪，总次数为 1、空转次数为 0。' +
      '例如 interval=2、readyTime=5 时，t=2、4 未就绪，t=6 就绪，返回 [3, 2]。',
    entry: 'solve',
    starter: STARTER,
    language: 'js',
    tests: [
      { name: '立即就绪第一次查询命中', args: [2, 0], expected: [1, 0] },
      { name: '就绪时刻落在轮询点上', args: [2, 4], expected: [2, 1] },
      { name: '就绪时刻在两次轮询之间', args: [2, 3], expected: [2, 1] },
      { name: '需要第三次轮询才就绪', args: [2, 5], expected: [3, 2] },
      { name: '就绪时刻等于间隔', args: [10, 10], expected: [1, 0] },
      { name: '略超一个间隔', args: [10, 11], expected: [2, 1] },
      { name: '间隔大于就绪时刻', args: [3, 1], expected: [1, 0] },
      { name: '较长等待需要四次轮询', args: [4, 13], expected: [4, 3] },
    ],
    hints: [
      '总次数 k = Math.max(1, Math.ceil(readyTime / interval))。',
      '就绪之前的查询次数就是 k - 1。',
      '返回 [k, k - 1]，注意 readyTime=0 时 k 取 1 而不是 0。',
    ],
  },
  quiz: [
    {
      id: 'os-polling-q1',
      stem: '程序查询方式的主要缺点是？',
      options: ['硬件成本过高', 'CPU 反复查询等待，与设备串行工作，效率低', '无法传送数据', '必须使用 DMA 控制器'],
      answer: 1,
      explain: 'CPU 需要不断读状态寄存器轮询，未就绪时空转等待，CPU 与 I/O 串行，浪费大量 CPU 时间。',
      syllabusId: 'C-OS-05-02',
    },
    {
      id: 'os-polling-q2',
      stem: '轮询间隔为 5，设备在第 12 个时间单位就绪，首次就绪的查询是第几次？',
      options: ['2', '3', '4', '5'],
      answer: 1,
      explain: '查询时刻为 5、10、15，15 ≥ 12，因此第 3 次查询首次发现就绪（⌈12/5⌉ = 3）。',
      syllabusId: 'C-OS-05-02',
    },
    {
      id: 'os-polling-q3',
      stem: '与中断方式相比，程序查询方式的特点是？',
      options: ['CPU 与 I/O 并行工作', '设备主动通知 CPU', 'CPU 主动反复查询，CPU 与 I/O 串行', '传送结束时才打断 CPU'],
      answer: 2,
      explain: '程序查询由 CPU 主动反复查询状态，CPU 与设备串行；中断方式由设备主动通知，CPU 可与 I/O 并行。',
      syllabusId: 'C-OS-05-02',
    },
  ],
};