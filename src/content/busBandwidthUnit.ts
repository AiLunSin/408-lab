import type { UnitContent } from './types';

const STARTER = `// 总线带宽：带宽 = 总线宽度（字节） × 总线频率 / 每次传输占用的总线周期数。
// 参数：widthBits 总线宽度（位），freqMHz 总线频率（MHz），
//       cyclesPerTransfer 完成一次传输占用的总线周期数。
// 返回总线带宽（MB/s）。
function solve(widthBits, freqMHz, cyclesPerTransfer) {
  // TODO: 位换算成字节（除以 8），MHz 换算后相乘，再除以传输周期数
  return widthBits * freqMHz;
}
`;

export const busBandwidthUnit: UnitContent = {
  id: 'co-bus-bandwidth',
  title: '总线性能指标与总线带宽',
  course: '计算机组成原理',
  chapter: '总线',
  level: 'advanced',
  summary:
    '总线宽度指数据线位数，总线频率指每秒总线周期数。总线带宽 = 总线宽度（字节）× 总线频率 ÷ 每次传输占用的周期数，单位常用 MB/s，是衡量总线传输能力的关键指标。',
  syllabus: [
    {
      syllabusId: 'C-CO-06-03',
      text: '总线宽度、总线频率与总线带宽的计算',
    },
  ],
  explain: {
    paragraphs: [
      '总线是多个部件共享的传输通道，其性能主要由三个指标描述：总线宽度、总线频率和总线带宽。总线宽度是一次能并行传输的数据位数（数据线根数），如 32 位、64 位；总线频率是总线时钟的频率，表示每秒可进行多少个总线周期。',
      '总线带宽表示单位时间内总线上最多可传输的数据量，常用单位为 MB/s。若每个总线周期完成一次传输，则 带宽 = 总线宽度（字节）× 总线频率。因为 1 MHz = 10⁶ Hz，而 字节 × 10⁶/s 恰好等于 MB/s，所以数值上可以直接相乘。',
      '若一次传输需要多个总线周期（例如需要多个时钟完成地址与数据的传送），则要除以传输占用的周期数：带宽 = 总线宽度（字节）× 总线频率 ÷ 每次传输周期数。宽度要先由位换算成字节，即除以 8。',
      '例如总线宽度 64 位（8 字节）、频率 100 MHz、每次传输 1 个周期，则带宽 = 8 × 100 = 800 MB/s；若 32 位（4 字节）、200 MHz、每次传输 2 个周期，则带宽 = 4 × 200 ÷ 2 = 400 MB/s。',
      '易错点：把“总线宽度”当成字节数而忘记除以 8；把频率的单位 MHz 当作 Hz 直接算；混淆“总线频率”和“总线周期数”；带宽单位 MB/s 与 Mb/s 混用（1 B = 8 bit）。总线带宽要与存储器带宽匹配，否则会成为系统性能瓶颈。',
    ],
    points: [
      '总线宽度 = 数据线位数，一次并行传输的位数。',
      '总线带宽 = 宽度（字节）× 频率（MHz）÷ 每次传输周期数，单位 MB/s。',
      '位换字节除以 8；1 MHz = 10⁶ Hz。',
      '一次传输占用多个周期时，带宽随周期数增加而下降。',
      '带宽单位换算：1 MB/s = 8 Mb/s。',
    ],
  },
  viz: 'array',
  vizData: {
    cells: [64, 8, 100, 1, 800],
    steps: [
      {
        text: '总线宽度 64 位，换算成字节：64 ÷ 8 = 8 字节。',
        cells: [64, 8, 0, 0, 0],
        highlight: [0, 1],
      },
      {
        text: '总线频率 100 MHz，表示每秒 100×10⁶ 个总线周期。',
        cells: [64, 8, 100, 0, 0],
        highlight: [1, 2],
      },
      {
        text: '每次传输占 1 个周期：带宽 = 8 字节 × 100 MHz = 800 MB/s。',
        cells: [64, 8, 100, 1, 800],
        highlight: [1, 2, 3, 4],
      },
      {
        text: '若每次传输占 2 个周期，则带宽减半，为 8×100÷2 = 400 MB/s。',
        cells: [64, 8, 100, 2, 400],
        highlight: [3, 4],
      },
    ],
  },
  exercise: {
    kind: 'function',
    id: 'co-bus-bandwidth-01',
    title: '计算总线带宽',
    statement:
      '实现 solve(widthBits, freqMHz, cyclesPerTransfer)：widthBits 为总线宽度（位），freqMHz 为总线频率（MHz），cyclesPerTransfer 为完成一次传输占用的总线周期数。返回总线带宽（MB/s，整数或小数均可）。公式：带宽 = (widthBits ÷ 8) × freqMHz ÷ cyclesPerTransfer。',
    entry: 'solve',
    starter: STARTER,
    language: 'js',
    tests: [
      { name: '64 位、100 MHz、1 周期', args: [64, 100, 1], expected: 800 },
      { name: '32 位、200 MHz、2 周期', args: [32, 200, 2], expected: 400 },
      { name: '128 位、50 MHz、4 周期', args: [128, 50, 4], expected: 200 },
      { name: '16 位、1000 MHz、1 周期', args: [16, 1000, 1], expected: 2000 },
      { name: '64 位、133 MHz、1 周期', args: [64, 133, 1], expected: 1064 },
      { name: '32 位、66 MHz、2 周期', args: [32, 66, 2], expected: 132 },
    ],
    hints: [
      '第一步：widthBits ÷ 8 得到总线宽度（字节）。',
      '第二步：字节数 × freqMHz 得到每周期传输能力（MB/s）。',
      '第三步：再除以 cyclesPerTransfer，即每次传输占用的周期数。',
      '注意不要漏掉除以 8 或除以周期数。',
    ],
  },
  quiz: [
    {
      id: 'q1',
      stem: '总线宽度为 64 位、频率为 100 MHz、每个总线周期传输一次时，总线带宽约为？',
      options: ['64 MB/s', '100 MB/s', '800 MB/s', '6400 MB/s'],
      answer: 2,
      explain: '64 位 = 8 字节，带宽 = 8 × 100 = 800 MB/s。',
      syllabusId: 'C-CO-06-03',
    },
    {
      id: 'q2',
      stem: '关于总线宽度，下列说法正确的是？',
      options: ['指总线中数据线的位数', '指总线地址线的位数', '指每次传输的字节数乘以 8', '指总线周期的时间'],
      answer: 0,
      explain: '总线宽度是数据线根数，即一次能并行传送的数据位数，通常为 32、64 位。',
      syllabusId: 'C-CO-06-03',
    },
    {
      id: 'q3',
      stem: '若一次总线传输需要 2 个总线周期，则与每周期传输一次相比，带宽会？',
      options: ['变为 2 倍', '保持不变', '变为约 1/2', '变为 1/4'],
      answer: 2,
      explain: '带宽 = 宽度 × 频率 ÷ 周期数，周期数变为 2，带宽减半。',
      syllabusId: 'C-CO-06-03',
    },
  ],
};