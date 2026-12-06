import type { UnitContent } from './types';

const STARTER = `// 总线带宽 = 总线工作频率 × 总线宽度（位宽）/ 8，单位 MB/s。
// freqMHz：总线频率，单位 MHz；widthBits：总线宽度，单位 bit。
// 返回每秒传输的字节数换算成的 MB/s。
function solve(freqMHz, widthBits) {
  // TODO: 注意把 bit 换算成 Byte（除以 8）
  return freqMHz * widthBits;
}
`;

export const busBandwidthCalcUnit: UnitContent = {
  id: 'co-bus-bandwidth-calc',
  title: '总线带宽与存储器带宽计算',
  course: '计算机组成原理',
  chapter: '总线',
  level: 'advanced',
  summary:
    '总线带宽指单位时间内总线上可传输的数据量。若总线频率为 f（MHz）、总线宽度为 W（bit），每次传输 W 位，则带宽 = f × W / 8 字节每秒，换算成 MB/s。存储器带宽同理：用存储周期内可传输的字节数除以周期时间即可。',
  syllabus: [
    {
      syllabusId: 'C-CO-06-08',
      text: '总线带宽与存储器带宽综合计算',
    },
  ],
  explain: {
    paragraphs: [
      '总线是连接计算机各部件的公共信息传输线。总线带宽（也称总线传输率）表示单位时间内总线上能传输的数据量，常用 MB/s 或 GB/s 度量。它取决于两个因素：总线工作频率 f 和总线宽度 W。频率越高、一次能并行传输的位数越多，带宽就越大。',
      '计算时先把位宽换算成字节：一次传输 W 位相当于 W / 8 字节。若总线每秒工作 f 百万次（f MHz），则每秒传输字节数为 f × 10^6 × W / 8。若结果以 MB/s 表示、并把 1 MB 近似为 10^6 字节，则数值上带宽 = f × W / 8，单位就是 MB/s。',
      '例如总线频率 100 MHz、宽度 32 bit：每次传输 32 / 8 = 4 字节，带宽 = 100 × 4 = 400 MB/s。若频率不变而宽度翻倍到 64 bit，每次传输 8 字节，带宽翻倍为 800 MB/s。可见带宽与频率、位宽都成正比。',
      '存储器带宽的计算思路相同：若存储周期为 T，每个周期能读出 B 字节，则带宽 = B / T；也可用“数据宽度 × 频率 / 8”估算。做题时关键是对齐单位：频率用 MHz 时，带宽数值上就是 MB/s；若要求 B/s，则再乘以 10^6。不要把 bit 和 Byte 混用，这是最常见的失分点。',
    ],
    points: [
      '总线带宽 = 频率 × 总线宽度 / 8，单位 MB/s（频率按 MHz 计）。',
      '带宽与频率、位宽均成正比。',
      '存储器带宽 = 每周期传输字节数 / 存储周期。',
      '计算时务必把 bit 换算成 Byte（除以 8）。',
    ],
  },
  viz: 'array',
  vizData: {
    cells: [100, 32, 4, 400],
    steps: [
      {
        text: '总线频率 f = 100 MHz，总线宽度 W = 32 bit。',
        cells: [100, 32, 4, 400],
        highlight: [0, 1],
      },
      {
        text: '每次传输字节数 = 32 / 8 = 4 Byte。',
        cells: [100, 32, 4, 400],
        highlight: [2],
      },
      {
        text: '带宽 = 频率 × 每次字节数 = 100 × 4 = 400 MB/s。',
        cells: [100, 32, 4, 400],
        highlight: [3],
      },
      {
        text: '若位宽加倍到 64 bit，则每次 8 Byte，带宽变为 800 MB/s。',
        cells: [100, 64, 8, 800],
        highlight: [1, 3],
      },
    ],
  },
  exercise: {
    kind: 'function',
    id: 'co-bus-bandwidth-calc-01',
    title: '计算总线带宽',
    statement:
      '实现 solve(freqMHz, widthBits)，返回总线带宽，单位 MB/s。freqMHz 是总线频率（MHz），widthBits 是总线宽度（bit）。约定：带宽 = freqMHz × widthBits / 8，即先把位宽换算成字节再乘以频率。返回值允许为小数。',
    entry: 'solve',
    starter: STARTER,
    language: 'js',
    tests: [
      { name: '100MHz 32 位', args: [100, 32], expected: 400 },
      { name: '66MHz 64 位', args: [66, 64], expected: 528 },
      { name: '200MHz 16 位', args: [200, 16], expected: 400 },
      { name: '133MHz 32 位', args: [133, 32], expected: 532 },
      { name: '400MHz 64 位', args: [400, 64], expected: 3200 },
      { name: '50MHz 8 位', args: [50, 8], expected: 50 },
    ],
    hints: [
      '先把位宽换成字节：bytesPerTransfer = widthBits / 8。',
      '带宽 = freqMHz × bytesPerTransfer。',
      '注意不要忘记除以 8。',
    ],
  },
  quiz: [
    {
      id: 'co-bus-bandwidth-calc-q1',
      stem: '总线频率为 f（MHz）、宽度为 W（bit）时，带宽（MB/s）约为？',
      options: ['f × W', 'f × W / 8', 'f × 8 / W', 'W / (f × 8)'],
      answer: 1,
      explain: '每次传输 W 位即 W/8 字节，乘以频率 f（MHz）即得 MB/s。',
      syllabusId: 'C-CO-06-08',
    },
    {
      id: 'co-bus-bandwidth-calc-q2',
      stem: '总线频率不变，总线宽度由 16 位提高到 32 位，带宽将？',
      options: ['不变', '变为原来的一半', '变为原来的两倍', '变为原来的四倍'],
      answer: 2,
      explain: '带宽与位宽成正比，位宽翻倍则带宽翻倍。',
      syllabusId: 'C-CO-06-08',
    },
    {
      id: 'co-bus-bandwidth-calc-q3',
      stem: '计算总线带宽时最常见的单位错误是？',
      options: ['把 bit 与 Byte 混淆', '把 MHz 当作 GHz', '把周期当作频率', '把频率当作位宽'],
      answer: 0,
      explain: '位宽单位是 bit，而带宽常以 Byte 计，必须除以 8 完成换算。',
      syllabusId: 'C-CO-06-08',
    },
  ],
};