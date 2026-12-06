import type { UnitContent } from './types';

const STARTER = `// 计算 DMA 成块传送的总时间（单位：微秒）。
// 每个数据块除数据传送时间外，还有预处理/后处理等固定开销。
// 总时间 = 块数 ×（每块开销 + 每块数据字节数 / 传输速率）。
function solve(blockCount, blockSizeBytes, rateBytesPerUs, overheadUs) {
  // TODO: 加上每块的固定开销 overheadUs
  return (blockCount * blockSizeBytes) / rateBytesPerUs;
}
`;

export const dmaTransferUnit: UnitContent = {
  id: 'co-dma-transfer',
  title: 'DMA 方式与传送时间',
  course: '计算机组成原理',
  chapter: '输入输出系统',
  level: 'advanced',
  summary:
    'DMA（直接存储器访问）由 DMA 控制器接管总线，在内存与外设之间直接成块传送数据，CPU 只在传送开始前和结束后介入，不必逐字干预。总传送时间按“块数 ×（每块固定开销 + 每块数据传送时间）”计算。',
  syllabus: [
    {
      syllabusId: 'C-CO-07-07',
      text: 'DMA 方式',
    },
  ],
  explain: {
    paragraphs: [
      'DMA（Direct Memory Access，直接存储器访问）方式在外部设备与主存之间建立直接数据通路，由 DMA 控制器代替 CPU 控制数据传送。CPU 只需在传送开始前设置好主存起始地址、传送长度和传送方向，传送结束后处理一次中断，期间不必逐字参与。',
      '与程序中断方式对比：程序中断方式每传送一个字节或字都要打断 CPU，执行中断服务程序，CPU 开销大；DMA 方式以数据块为单位，CPU 干预次数大幅减少，特别适合磁盘、网卡等高速块设备的批量数据传输。',
      'DMA 控制器使用总线时通常有三种方式：停止 CPU 访存（DMA 期间 CPU 让出总线）、周期挪用（DMA 周期性地“窃取”一个访存周期）、交替访存（CPU 与 DMA 分时交替使用总线）。周期挪用既保证 DMA 及时传送，又让 CPU 仍能执行少量指令。',
      '计算传送时间时要注意：每个数据块不只是搬数据，还有 DMA 的预处理、后处理或总线仲裁等固定开销。若每块数据大小为 B 字节、传输速率为 r 字节/微秒、每块固定开销为 T0，则每块耗时 T0 + B/r，块数为 n 时总时间 T = n × (T0 + B/r)。',
      '本题给出块数、每块字节数、传输速率和每块固定开销，要求按上述公式返回总传送时间（微秒）。注意不要漏掉固定开销，也不要把“每块开销”误当成“总共只加一次开销”。',
    ],
    points: [
      'DMA 由硬件直接在主存与外设间成块传送，CPU 不逐字干预。',
      'CPU 仅在传送前初始化、传送结束后处理，开销远小于程序中断方式。',
      '总线占用方式：停止 CPU 访存、周期挪用、交替访存。',
      '每块时间 = 固定开销 + 数据字节数 / 传输速率。',
      '总时间 T = 块数 ×（每块固定开销 + 每块数据时间）。',
    ],
  },
  viz: 'array',
  vizData: {
    cells: [105, 210, 315, 420, 525],
    steps: [
      {
        text: '设每块固定开销 5µs，每块 1000 字节，传输速率 10 字节/µs，则每块耗时 5 + 100 = 105µs。',
        cells: [105, 0, 0, 0, 0],
        highlight: [0],
      },
      {
        text: '传送第 1 块后累计 105µs。',
        cells: [105, 0, 0, 0, 0],
        highlight: [0],
      },
      {
        text: '第 2 块累计 210µs。',
        cells: [105, 210, 0, 0, 0],
        highlight: [1],
      },
      {
        text: '第 3 块累计 315µs。',
        cells: [105, 210, 315, 0, 0],
        highlight: [2],
      },
      {
        text: '第 4 块累计 420µs。',
        cells: [105, 210, 315, 420, 0],
        highlight: [3],
      },
      {
        text: '第 5 块累计 525µs，即 5 × 105 = 525µs。',
        cells: [105, 210, 315, 420, 525],
        highlight: [4],
      },
    ],
  },
  exercise: {
    kind: 'function',
    id: 'co-dma-transfer-01',
    title: '计算 DMA 成块传送的总时间',
    statement:
      '实现 solve(blockCount, blockSizeBytes, rateBytesPerUs, overheadUs)。blockCount 为数据块数，blockSizeBytes 为每块字节数，rateBytesPerUs 为 DMA 传输速率（字节/微秒），overheadUs 为每块固定开销（微秒）。返回总传送时间（微秒），公式为 blockCount × (overheadUs + blockSizeBytes / rateBytesPerUs)。',
    entry: 'solve',
    starter: STARTER,
    language: 'js',
    tests: [
      { name: '0 块', args: [0, 1024, 4, 10], expected: 0 },
      { name: '1 块 1024 字节', args: [1, 1024, 4, 10], expected: 266 },
      { name: '2 块 1024 字节', args: [2, 1024, 4, 10], expected: 532 },
      { name: '10 块 1024 字节', args: [10, 1024, 4, 10], expected: 2660 },
      { name: '1 块 512 字节', args: [1, 512, 4, 10], expected: 138 },
      { name: '3 块 512 字节', args: [3, 512, 4, 10], expected: 414 },
      { name: '1 块 2048 字节高速率', args: [1, 2048, 8, 20], expected: 276 },
      { name: '5 块 1000 字节', args: [5, 1000, 10, 5], expected: 525 },
    ],
    hints: [
      '先算每块数据传送时间 blockSizeBytes / rateBytesPerUs。',
      '每块总耗时还要加上固定开销 overheadUs。',
      '最后乘以块数 blockCount。',
    ],
  },
  quiz: [
    {
      id: 'co-dma-transfer-q1',
      stem: 'DMA 方式与程序中断方式相比，最主要的区别是？',
      options: [
        'DMA 由硬件直接成块传送数据，CPU 不必逐字干预',
        'DMA 只能用于低速字符设备',
        'DMA 传送时必须由 CPU 执行中断服务程序',
        'DMA 不需要使用总线',
      ],
      answer: 0,
      explain: 'DMA 由 DMA 控制器直接控制内存与外设间的成块传送，CPU 只在开始和结束介入；程序中断方式则要逐字/逐块打断 CPU。',
      syllabusId: 'C-CO-07-07',
    },
    {
      id: 'co-dma-transfer-q2',
      stem: 'DMA 控制器与 CPU 争用总线时，“周期挪用”指的是？',
      options: [
        'DMA 长期独占总线，CPU 完全停止工作',
        'DMA 周期性地占用一个访存周期，CPU 仍可执行部分指令',
        'CPU 与 DMA 永久交替，各占一半时钟',
        'DMA 把数据暂存到 CPU 通用寄存器',
      ],
      answer: 1,
      explain: '周期挪用是 DMA 在需要访存时“借用”一个存储周期，之后 CPU 继续工作，兼顾传送及时性与 CPU 效率。',
      syllabusId: 'C-CO-07-07',
    },
    {
      id: 'co-dma-transfer-q3',
      stem: 'DMA 方式特别适合下列哪种场景？',
      options: [
        '键盘每次输入一个字符的传送',
        '高速块设备的大批量数据传输',
        'CPU 内部的算术运算',
        '只读存储器中的程序取指',
      ],
      answer: 1,
      explain: 'DMA 以数据块为单位、CPU 开销小，适合磁盘、网卡等高速块设备的批量数据传输。',
      syllabusId: 'C-CO-07-07',
    },
  ],
};