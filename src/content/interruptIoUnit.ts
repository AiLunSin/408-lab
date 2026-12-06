import type { UnitContent } from './types';

const STARTER = `// 中断驱动 I/O：每传输一个字节产生一次中断，CPU 在中断处理程序中完成数据传送。
// totalBytes: 待传输字节数；cyclesPerIntr: 每次中断处理消耗的时钟周期数；
// clockMHz: CPU 主频（MHz，即每微秒 clockMHz 个时钟周期）。
// 返回 [interrupts, cpuTimeUs]：
// - interrupts = totalBytes（每字节一次中断）；
// - cpuTimeUs = interrupts * cyclesPerIntr / clockMHz。
function solve(totalBytes, cyclesPerIntr, clockMHz) {
  // TODO: 计算中断次数与 CPU 用于中断处理的总微秒数
  return [0, 0];
}
`;

export const interruptIoUnit: UnitContent = {
  id: 'os-interrupt-io',
  title: '中断驱动 I/O 的开销计算',
  course: '操作系统',
  chapter: '输入输出管理',
  level: 'basic',
  summary:
    '中断驱动 I/O 让 CPU 启动 I/O 后去做其他工作，设备每完成一次数据传送就向 CPU 发中断，由中断处理程序搬运数据。它克服了程序查询方式中 CPU 忙等的缺点，但每传一个字节就中断一次，频繁的中断和上下文切换会带来较大开销；适合低速设备，或配合 DMA 减少中断次数。',
  syllabus: [
    {
      syllabusId: 'C-OS-05-03',
      text: 'I/O 控制方式：中断驱动',
    },
  ],
  explain: {
    paragraphs: [
      'I/O 控制方式经历了程序查询、中断驱动、DMA 等阶段。程序查询方式下，CPU 不断读取设备状态寄存器，设备未就绪就一直循环等待（忙等），期间无法做别的工作，CPU 利用率低。',
      '中断驱动方式下，CPU 先向设备控制器发出启动命令，然后转去执行其他进程；当设备完成一次数据传送后，控制器向 CPU 发出中断请求，CPU 响应中断，执行中断服务程序完成数据搬运或状态处理，之后返回原进程。这样 CPU 不必忙等，可与 I/O 并行工作。',
      '中断驱动的关键特征是“每传送一个字节（或一个字）产生一次中断”。相比程序查询，它显著提高了 CPU 利用率；但每次中断都要保存现场、进入中断服务程序、恢复现场，频繁中断使开销变大。对于高速设备，中断次数过多会成为瓶颈，因此常用 DMA：由 DMA 控制器成块搬运数据，整块完成后再中断一次。',
      '计算中断开销时：中断次数等于传送的数据单元数，本单元约定每字节一次中断；每次中断处理消耗 cyclesPerIntr 个时钟周期；CPU 主频为 clockMHz，即每微秒执行 clockMHz 个时钟周期。于是中断处理总时间（微秒）= 中断次数 × cyclesPerIntr ÷ clockMHz。',
      '注意区分“传输时间”和“CPU 中断处理时间”：前者由设备速度决定，后者是 CPU 用于响应和处理中断的开销。中断驱动虽然把等待时间交给设备，但中断处理本身仍占用 CPU，这正是它与 DMA 的重要差别。',
    ],
    points: [
      '中断驱动：CPU 启动 I/O 后去做别的事，设备完成后发中断。',
      '特点：每传送一个字节产生一次中断。',
      '优点：克服程序查询的忙等，提高 CPU 利用率。',
      '缺点：中断频繁、现场保存与恢复开销大。',
      '中断处理总时间 = 中断次数 × 每次中断周期数 ÷ 主频（MHz 对应微秒）。',
    ],
  },
  viz: 'array',
  vizData: {
    cells: [1000, 1000, 100],
    steps: [
      {
        text: '待传输 1000 字节，约定每字节产生一次中断。',
        cells: [1000, 0, 0],
        highlight: [0],
      },
      {
        text: '中断次数 = 1000 次。',
        cells: [1000, 1000, 0],
        highlight: [1],
      },
      {
        text: '每次中断处理 100 个时钟周期，总周期数 = 1000 × 100 = 100000。',
        cells: [1000, 1000, 100],
        highlight: [1, 2],
      },
      {
        text: '主频 1000MHz（每微秒 1000 周期），中断处理时间 = 100000 ÷ 1000 = 100 微秒。',
        cells: [1000, 1000, 100],
        highlight: [2],
      },
    ],
  },
  exercise: {
    kind: 'function',
    id: 'os-interrupt-io-01',
    title: '计算中断驱动 I/O 的中断次数与 CPU 开销',
    statement:
      '实现 solve(totalBytes, cyclesPerIntr, clockMHz)，返回 [interrupts, cpuTimeUs]。约定每传输一个字节产生一次中断，故 interrupts = totalBytes；每次中断处理消耗 cyclesPerIntr 个时钟周期，CPU 主频 clockMHz 表示每微秒 clockMHz 个时钟周期，因此 cpuTimeUs = interrupts × cyclesPerIntr ÷ clockMHz。',
    entry: 'solve',
    starter: STARTER,
    language: 'js',
    tests: [
      { name: '1000 字节、每次 100 周期、1000MHz', args: [1000, 100, 1000], expected: [1000, 100] },
      { name: '100 字节、每次 200 周期、2000MHz', args: [100, 200, 2000], expected: [100, 10] },
      { name: '0 字节', args: [0, 100, 1000], expected: [0, 0] },
      { name: '512 字节、每次 50 周期、1600MHz', args: [512, 50, 1600], expected: [512, 16] },
      { name: '2000 字节、每次 40 周期、800MHz', args: [2000, 40, 800], expected: [2000, 100] },
    ],
    hints: [
      '每字节一次中断，所以中断次数就是 totalBytes。',
      '总时钟周期 = interrupts × cyclesPerIntr。',
      '主频单位为 MHz，即每微秒 clockMHz 个周期，所以时间（微秒）= 总周期 ÷ clockMHz。',
    ],
  },
  quiz: [
    {
      id: 'os-interrupt-io-q1',
      stem: '中断驱动 I/O 方式下，传送一个字节通常会产生几次中断？',
      options: ['0 次', '1 次', '2 次', '字节数的一半'],
      answer: 1,
      explain: '中断驱动方式约定每传送一个字节（或一个字）产生一次中断，由 CPU 响应并处理。',
      syllabusId: 'C-OS-05-03',
    },
    {
      id: 'os-interrupt-io-q2',
      stem: '相比程序查询方式，中断驱动 I/O 的主要优点是？',
      options: [
        '完全不需要 CPU 参与',
        'CPU 不必忙等，可与 I/O 并行工作',
        '中断次数更少',
        '不需要设备控制器',
      ],
      answer: 1,
      explain: '中断驱动让 CPU 启动 I/O 后去做别的工作，设备完成时再中断，克服了程序查询的忙等。',
      syllabusId: 'C-OS-05-03',
    },
    {
      id: 'os-interrupt-io-q3',
      stem: '中断驱动 I/O 对高速设备不太合适，主要原因是？',
      options: [
        '高速设备不能发中断',
        '每字节一次中断导致中断过于频繁、开销大',
        '高速设备不需要 CPU',
        '中断驱动无法传输数据',
      ],
      answer: 1,
      explain: '高速设备数据传送快，每字节一次中断会造成大量中断与上下文切换开销，通常改用 DMA。',
      syllabusId: 'C-OS-05-03',
    },
  ],
};