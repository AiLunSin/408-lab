import type { UnitContent } from './types';

const STARTER = `// 比较三种 I/O 方式下 CPU 用于干预 I/O 的总时间（单位：纳秒）。
// bytes：本次传送的字节数；blockBytes：DMA 每块字节数；
// pollNsPerByte：程序查询方式每字节的轮询开销；
// interruptNsPerByte：中断方式每字节的中断开销；
// dmaSetupNs：DMA 每块的初始化开销。
// 返回 [pollNs, interruptNs, dmaNs]：
//   pollNs = bytes * pollNsPerByte；
//   interruptNs = bytes * interruptNsPerByte；
//   dmaNs = ceil(bytes / blockBytes) * dmaSetupNs。
function solve(bytes, blockBytes, pollNsPerByte, interruptNsPerByte, dmaSetupNs) {
  // TODO: 分别计算查询、中断、DMA 的 CPU 干预时间
  return [0, 0, 0];
}
`;

export const ioModeCompareUnit: UnitContent = {
  id: 'co-io-mode-compare',
  title: 'I/O 方式综合比较：查询、中断与 DMA 的 CPU 开销',
  course: '计算机组成原理',
  chapter: '输入输出系统',
  level: 'advanced',
  summary:
    '程序查询方式由 CPU 反复轮询设备状态，CPU 干预最频繁、开销最大；' +
    '程序中断方式在设备就绪时主动通知 CPU，CPU 可与设备并行工作，' +
    '但仍需为每个数据或每次中断服务；' +
    'DMA 方式由 DMA 控制器直接在内存与设备间传送数据，CPU 只在每块开始时初始化，干预最少。',
  syllabus: [
    {
      syllabusId: 'C-CO-07-10',
      text: 'I/O 方式综合比较（查询、中断、DMA 的 CPU 干预程度与开销）',
    },
  ],
  explain: {
    paragraphs: [
      '程序查询方式（轮询）中，CPU 不断读取设备状态寄存器，直到设备就绪后再传送数据。' +
        '设备未就绪时 CPU 只能忙等，不能做其他事情，因此 CPU 利用率低。' +
        '若每个字节都要轮询一次，CPU 的 I/O 干预开销与字节数成正比，且通常最大。',
      '程序中断方式中，CPU 启动设备后可以继续执行其他程序；' +
        '设备就绪时发出中断请求，CPU 响应中断并执行中断服务程序完成数据传送。' +
        '它实现了 CPU 与设备的并行，但每次中断都要保存/恢复现场、执行服务程序，' +
        '开销仍然与中断次数（常与字节数）相关。',
      'DMA（直接存储器访问）方式由 DMA 控制器接管总线，在设备与主存之间直接成块传送数据，' +
        '传送过程中不需要 CPU 逐字节干预。CPU 只需在每块传送开始前设置源地址、目的地址、' +
        '传送长度等参数，传送结束后处理一次中断。' +
        '因此 CPU 的干预次数与“块数”成正比，而不是与字节数成正比。',
      '比较三种方式：查询方式结构最简单、硬件成本最低，但 CPU 干预最多、效率最低；' +
        '中断方式适合中低速、随机发生的 I/O，CPU 与设备可并行；' +
        'DMA 方式适合高速、成块传送的设备（如磁盘），CPU 开销最小，' +
        '但需要专门的 DMA 控制器，硬件较复杂。',
      '定量比较时，可分别计算 CPU 用于 I/O 的总时间：查询方式 = 字节数 × 每字节轮询开销；' +
        '中断方式 = 字节数 × 每字节中断开销；DMA 方式 = 块数 × 每块初始化开销，' +
        '其中块数 = ceil(字节数 / 每块字节数)。开销越小，说明 CPU 被 I/O 占用越少。',
    ],
    points: [
      '程序查询：CPU 忙等轮询，干预最频繁、效率最低。',
      '程序中断：设备就绪时通知 CPU，CPU 与设备可并行。',
      'DMA：DMA 控制器直接成块传送，CPU 只负责每块初始化。',
      'CPU 开销：查询与中断按字节计，DMA 按块计。',
      'DMA 块数 = ceil(总字节数 / 每块字节数)。',
    ],
  },
  viz: 'array',
  vizData: {
    cells: [102400, 51200, 4000],
    steps: [
      {
        text: '示例：传送 1024 字节，每块 256 字节，轮询 100ns/字节，中断 50ns/字节，DMA 初始化 1000ns/块。',
        cells: [0, 0, 0],
        highlight: [],
      },
      {
        text: '查询方式：1024 × 100 = 102400ns，CPU 全程参与。',
        cells: [102400, 0, 0],
        highlight: [0],
      },
      {
        text: '中断方式：1024 × 50 = 51200ns，每字节一次中断服务。',
        cells: [102400, 51200, 0],
        highlight: [1],
      },
      {
        text: 'DMA 方式：1024 / 256 = 4 块，4 × 1000 = 4000ns，CPU 干预最少。',
        cells: [102400, 51200, 4000],
        highlight: [2],
      },
    ],
  },
  exercise: {
    kind: 'function',
    id: 'co-io-mode-compare-01',
    title: '计算三种 I/O 方式的 CPU 干预时间',
    statement:
      '实现 solve(bytes, blockBytes, pollNsPerByte, interruptNsPerByte, dmaSetupNs)，' +
        '返回 [pollNs, interruptNs, dmaNs]。查询方式按每个字节一次轮询计算；' +
        '中断方式按每个字节一次中断服务计算；DMA 方式按每块一次初始化计算，块数向上取整。' +
        '参数均为非负整数，blockBytes ≥ 1。',
    entry: 'solve',
    starter: STARTER,
    language: 'js',
    tests: [
      {
        name: '1024 字节，块 256',
        args: [1024, 256, 100, 50, 1000],
        expected: [102400, 51200, 4000],
      },
      {
        name: '1000 字节不能整除块大小，向上取整',
        args: [1000, 256, 10, 5, 100],
        expected: [10000, 5000, 400],
      },
      {
        name: '单个字节单块',
        args: [1, 1, 7, 3, 10],
        expected: [7, 3, 10],
      },
      {
        name: '零字节无需干预',
        args: [0, 64, 9, 4, 100],
        expected: [0, 0, 0],
      },
      {
        name: '500 字节，每块 100',
        args: [500, 100, 2, 1, 20],
        expected: [1000, 500, 100],
      },
      {
        name: '300 字节，块 128 向上取整为 3 块',
        args: [300, 128, 3, 2, 9],
        expected: [900, 600, 27],
      },
      {
        name: '恰好整块时块数不额外增加',
        args: [512, 256, 1, 1, 8],
        expected: [512, 512, 16],
      },
    ],
    hints: [
      '查询与中断的 CPU 开销都与字节数成正比。',
      'DMA 只需要计算块数，块数用 Math.ceil(bytes / blockBytes) 向上取整。',
      '当 bytes 为 0 时，三种方式的开销都应为 0。',
    ],
  },
  quiz: [
    {
      id: 'co-io-mode-compare-q1',
      stem: '下列 I/O 方式中，CPU 干预程度最低的是？',
      options: ['程序查询方式', '程序中断方式', 'DMA 方式', '无条件传送方式'],
      answer: 2,
      explain: 'DMA 由 DMA 控制器直接成块传送数据，CPU 只需在每块开始时初始化，干预最少。',
      syllabusId: 'C-CO-07-10',
    },
    {
      id: 'co-io-mode-compare-q2',
      stem: '程序查询方式的主要缺点是？',
      options: ['硬件成本过高', 'CPU 忙等方式就绪，利用率低', '不能传送块数据', '必须使用 DMA 控制器'],
      answer: 1,
      explain: '查询方式下 CPU 反复读取设备状态，设备未就绪时只能忙等，CPU 利用率低。',
      syllabusId: 'C-CO-07-10',
    },
    {
      id: 'co-io-mode-compare-q3',
      stem: '与程序查询方式相比，程序中断方式最关键的改进是？',
      options: ['设备无需就绪即可传送', '设备就绪时主动通知 CPU，CPU 可与设备并行工作', '完全不需要 CPU 参与', '无需保存断点'],
      answer: 1,
      explain: '中断方式让 CPU 启动设备后继续执行其他程序，设备就绪时通过中断请求通知 CPU，实现并行。',
      syllabusId: 'C-CO-07-10',
    },
  ],
};