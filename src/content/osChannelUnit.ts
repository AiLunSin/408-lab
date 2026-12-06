import type { UnitContent } from './types';

const STARTER = `// I/O 控制方式由 CPU 干预从多到少依次为：
//   0 = 程序查询（CPU 反复轮询设备状态，忙等待）
//   1 = 程序中断（设备就绪时中断 CPU，每次 I/O 完成产生中断）
//   2 = DMA（DMA 控制器直接在主存与设备间传送数据块，CPU 只做初始化）
//   3 = 通道（I/O 处理机，执行主存中的通道程序，独立控制多台设备并行）
// solve(items)：items 是 I/O 方式特征标识数组，返回同长度方式编号数组。
// 题目只会给出下面列出的标识。
function solve(items) {
  // TODO: 返回每个特征所属的 I/O 控制方式编号
  return [-1];
}
`;

export const osChannelUnit: UnitContent = {
  id: 'os-channel',
  title: 'I/O 控制方式：通道（I/O 处理机）',
  course: '操作系统',
  chapter: '输入输出管理',
  level: 'advanced',
  summary:
    '通道是一种专门负责 I/O 的硬件部件，又称 I/O 处理机。它有自己的指令系统，可执行存放在主存中的通道程序，独立控制多台设备与主存之间的数据传输。CPU 只需启动通道，通道完成后以中断通知 CPU。相比程序查询、中断和 DMA，通道对 CPU 的干预最少、并行度最高。',
  syllabus: [
    {
      syllabusId: 'C-OS-05-05',
      text: 'I/O 控制方式：通道（I/O 处理机）',
    },
  ],
  explain: {
    paragraphs: [
      'I/O 控制方式决定了 CPU 在数据输入输出中参与的程度，常见方式按 CPU 干预由多到少依次为：程序查询、程序中断、DMA、通道。理解这条演进线索，就能把握每种方式的特点与适用场景。',
      '程序查询方式（轮询）由 CPU 不断读取设备状态寄存器，设备未就绪就循环等待（忙等待），CPU 与设备不能并行，效率最低。程序中断方式在设备就绪或 I/O 完成时主动向 CPU 发中断，CPU 转去执行中断服务程序，CPU 可与设备并行工作，但每个数据或每次 I/O 仍需中断处理，开销较大。',
      'DMA 方式由 DMA 控制器接管总线，直接在主存与设备之间成块传送数据，CPU 只在传送开始前初始化 DMA，传送结束后由中断通知，CPU 干预大幅减少。但 DMA 一次通常服务一台设备的一块数据，多台设备并行能力仍有限。',
      '通道（channel）是一种专门负责 I/O 的硬件部件，又称 I/O 处理机（I/O processor）。通道有自己的指令系统，能执行存放在主存中的通道程序（一组通道指令），独立控制多台设备与主存之间的数据传输。CPU 只需发出启动命令并给出通道程序地址，通道便自行完成 I/O，结束时以中断通知 CPU。',
      '按信息交换方式，通道可分为字节多路通道（byte multiplexor，适合慢速设备，分时为多台设备服务）、数组选择通道（block selector，适合高速设备，一次只服务一台）和数组多路通道（block multiplexor，结合二者，可并行服务多台高速设备）。',
      '通道与 DMA 的关键区别：DMA 由硬件控制器成块搬运数据，功能相对单一；通道可执行通道程序，能控制多台设备并行工作，对 CPU 的依赖更少，是更高一级的 I/O 处理机。注意通道是硬件部件，不是普通软件进程。',
    ],
    points: [
      'I/O 控制方式演进的 CPU 干预：程序查询 > 程序中断 > DMA > 通道。',
      '通道又称 I/O 处理机，是专门负责 I/O 的硬件部件。',
      '通道有自己的指令系统，可执行主存中的通道程序。',
      'CPU 启动通道后由通道独立完成 I/O，完成时中断通知 CPU。',
      '通道可控制多台设备并行；DMA 一次主要服务一块数据。',
      '通道类型：字节多路、数组选择、数组多路。',
    ],
  },
  viz: 'array',
  vizData: {
    cells: [0, 1, 2, 3],
    steps: [
      {
        text: '给定四个特征：CPU 循环轮询、每字节中断、DMA 整块传送、执行通道程序。',
        cells: [],
        highlight: [],
      },
      {
        text: 'CPU 循环轮询设备状态属于程序查询方式，记 0。',
        cells: [0],
        highlight: [0],
      },
      {
        text: '每字节或每次 I/O 完成产生中断属于程序中断方式，记 1。',
        cells: [0, 1],
        highlight: [1],
      },
      {
        text: 'DMA 控制器成块传送数据属于 DMA 方式，记 2。',
        cells: [0, 1, 2],
        highlight: [2],
      },
      {
        text: '执行主存中的通道程序、控制多设备并行属于通道方式，记 3。',
        cells: [0, 1, 2, 3],
        highlight: [3],
      },
      {
        text: '结果 [0,1,2,3]：CPU 干预依次减少，并行度依次提高。',
        cells: [0, 1, 2, 3],
        highlight: [0, 1, 2, 3],
      },
    ],
  },
  exercise: {
    kind: 'function',
    id: 'os-channel-01',
    title: '判断 I/O 控制方式的特征',
    statement:
      '实现 solve(items)。items 是 I/O 控制方式特征标识数组，请返回同长度方式编号数组：' +
      '0 = 程序查询，1 = 程序中断，2 = DMA，3 = 通道。' +
      '程序查询标识：cpu_polling_loop（CPU 循环查询状态）、busy_wait（忙等待）。' +
      '程序中断标识：interrupt_per_byte（每字节中断）、isr_per_io（每次 I/O 完成进入中断服务）。' +
      'DMA 标识：dma_block_transfer（DMA 整块传送）、dma_cycle_steal（DMA 周期窃取）。' +
      '通道标识：channel_program（执行通道程序）、channel_multi_device（控制多设备并行）、io_processor（I/O 处理机）。' +
      "例如 solve(['cpu_polling_loop','channel_program']) 返回 [0,3]。",
    entry: 'solve',
    starter: STARTER,
    language: 'js',
    tests: [
      { name: '循环查询与执行通道程序', args: [['cpu_polling_loop', 'channel_program']], expected: [0, 3] },
      { name: '忙等待', args: [['busy_wait']], expected: [0] },
      { name: '每字节中断与中断服务', args: [['interrupt_per_byte', 'isr_per_io']], expected: [1, 1] },
      { name: 'DMA 整块传送与周期窃取', args: [['dma_block_transfer', 'dma_cycle_steal']], expected: [2, 2] },
      { name: '控制多设备并行与 I/O 处理机', args: [['channel_multi_device', 'io_processor']], expected: [3, 3] },
      { name: '混合方式', args: [['busy_wait', 'isr_per_io', 'dma_block_transfer', 'channel_program']], expected: [0, 1, 2, 3] },
      { name: '四种方式交叉', args: [['channel_program', 'cpu_polling_loop', 'dma_cycle_steal', 'interrupt_per_byte']], expected: [3, 0, 2, 1] },
      {
        name: '全部通道特征',
        args: [['channel_program', 'channel_multi_device', 'io_processor']],
        expected: [3, 3, 3],
      },
      {
        name: '全部 DMA 特征',
        args: [['dma_block_transfer', 'dma_cycle_steal']],
        expected: [2, 2],
      },
    ],
    hints: [
      '程序查询关键词：轮询、忙等待；中断关键词：每次 I/O 中断、ISR。',
      'DMA 关键词：整块传送、周期窃取；通道关键词：通道程序、多设备并行、I/O 处理机。',
      '用四个 Set 分别存放各方式标识，遍历 items 查表。',
    ],
  },
  quiz: [
    {
      id: 'os-channel-q1',
      stem: '通道（I/O 处理机）的本质是？',
      options: ['一种运行在内核的软件进程', '专门负责 I/O 的硬件部件', '一种磁盘调度算法', '一种文件系统结构'],
      answer: 1,
      explain: '通道又称 I/O 处理机，是专门负责 I/O 的硬件部件，有自己的指令系统，可执行通道程序。',
      syllabusId: 'C-OS-05-05',
    },
    {
      id: 'os-channel-q2',
      stem: '通道如何控制设备进行 I/O？',
      options: ['CPU 逐字节搬运数据', '执行存放在主存中的通道程序', '由用户进程直接读写设备寄存器', '通过文件系统调用完成'],
      answer: 1,
      explain: 'CPU 启动通道并给出通道程序地址，通道执行主存中的通道程序，独立完成多台设备的 I/O。',
      syllabusId: 'C-OS-05-05',
    },
    {
      id: 'os-channel-q3',
      stem: '与 DMA 相比，通道的主要优势是？',
      options: ['不需要任何硬件支持', '可执行通道程序并控制多台设备并行工作', '完全不需要 CPU 启动', '传输速度一定比 DMA 慢'],
      answer: 1,
      explain: 'DMA 主要成块搬运数据；通道可执行通道程序，独立控制多台设备并行工作，对 CPU 依赖更少。',
      syllabusId: 'C-OS-05-05',
    },
  ],
};