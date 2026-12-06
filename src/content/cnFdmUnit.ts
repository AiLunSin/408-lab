import type { UnitContent } from './types';

const STARTER = `// 频分复用 FDM 总带宽：channels 路信号，每路带宽 bandwidth，相邻信道间保护带 guard。
// 返回总带宽 = channels * bandwidth + (channels - 1) * guard。
function solve(channels, bandwidth, guard) {
  // TODO: n 路信号之间共有 n-1 个保护带
  return 0;
}
`;

export const cnFdmUnit: UnitContent = {
  id: 'cn-fdm',
  title: '频分复用 FDM：频带划分与保护带',
  course: '计算机网络',
  chapter: '物理层',
  level: 'advanced',
  summary:
    '频分复用 FDM 把信道总带宽划分为若干互不重叠的子频带，每路信号固定占用一个子频带并同时传输；相邻子频带之间要留保护带以防串扰。n 路信号的总带宽 = n×每路带宽 + (n-1)×保护带。',
  syllabus: [
    {
      syllabusId: 'C-CN-02-10',
      text: '频分复用 FDM',
    },
  ],
  explain: {
    paragraphs: [
      '复用（multiplexing）让多路信号共享同一条物理信道，以提高利用率。频分复用（Frequency Division Multiplexing，FDM）把信道的可用频带划分成若干互不重叠的子频带，每路信号被搬移到各自的子频带上，多路信号在同一时间、不同频率上并行传输。',
      '由于滤波器不可能有理想陡峭的截止特性，相邻子频带之间必须留出一定的保护带（guard band），防止相邻信道互相串扰。因此 n 路信号的总带宽等于各路信号带宽之和，再加上 n-1 个保护带：总带宽 = n×每路带宽 + (n-1)×保护带。',
      'FDM 是“同时不同频”，典型应用包括传统模拟电话载波系统、调幅/调频广播、有线电视等。它适合传输模拟信号，各路信号可以连续发送；代价是频带利用率因保护带而下降，且需要收发两端精确的载波与滤波器。',
      '与 FDM 对照，时分复用 TDM 是“同频不同时”，各路信号轮流占用整个带宽；波分复用 WDM 是光纤上的频分复用，按波长划分；码分复用 CDM/CDMA 则让所有用户同时同频，用不同正交码区分。408 常把几种复用方式放在一起比较。',
      '408 常考：根据路数、单路带宽和保护带计算 FDM 总带宽、判断 FDM 与 TDM 的区别、解释为什么需要保护带、以及 FDM 在模拟通信中的应用。计算时务必注意保护带数量是“路数减一”，首尾外侧通常不再计保护带。',
    ],
    points: [
      'FDM 把总频带划分为互不重叠的子频带，各路同时传输。',
      '相邻子频带之间需要保护带，防止串扰。',
      '总带宽 = n×每路带宽 + (n-1)×保护带。',
      'FDM 是“同时不同频”，TDM 是“同频不同时”。',
      'FDM 适合模拟信号，代价是保护带降低频带利用率。',
    ],
  },
  viz: 'array',
  vizData: {
    cells: [4, 1, 4, 1, 4],
    steps: [
      {
        text: '以 3 路信号为例，每路带宽 4 kHz，相邻保护带 1 kHz。',
        cells: [4],
        highlight: [0],
      },
      {
        text: '第 1 路占用第 1 个子频带，带宽 4 kHz。',
        cells: [4],
        highlight: [0],
      },
      {
        text: '第 1、2 路之间留 1 kHz 保护带，防止滤波器滚降造成串扰。',
        cells: [4, 1],
        highlight: [1],
      },
      {
        text: '第 2 路再占 4 kHz，随后再留 1 kHz 保护带，接第 3 路。',
        cells: [4, 1, 4, 1, 4],
        highlight: [2, 3],
      },
      {
        text: '总带宽 = 3×4 + 2×1 = 14 kHz；n 路信号共有 n-1 个保护带。',
        cells: [14],
        highlight: [0],
      },
    ],
  },
  exercise: {
    kind: 'function',
    id: 'cn-fdm-01',
    title: '计算 FDM 总带宽',
    statement:
      '实现 solve(channels, bandwidth, guard)。channels 为复用的信号路数（正整数），bandwidth 为每路信号占用的频带宽度，guard 为相邻两路之间的保护带宽度，三者单位相同。' +
      '请返回 FDM 系统所需的总带宽：channels * bandwidth + (channels - 1) * guard。',
    entry: 'solve',
    starter: STARTER,
    language: 'js',
    tests: [
      { name: '4 路 4kHz 保护带 1kHz', args: [4, 4, 1], expected: 19 },
      { name: '8 路 10MHz 保护带 2MHz', args: [8, 10, 2], expected: 94 },
      { name: '单路无保护带', args: [1, 5, 2], expected: 5 },
      { name: '3 路 20kHz 保护带 4kHz', args: [3, 20, 4], expected: 68 },
      { name: '10 路 6MHz 保护带 1MHz', args: [10, 6, 1], expected: 69 },
      { name: '2 路 100kHz 保护带 10kHz', args: [2, 100, 10], expected: 210 },
      { name: '保护带为 0', args: [5, 8, 0], expected: 40 },
      { name: '16 路 4kHz 保护带 1kHz', args: [16, 4, 1], expected: 79 },
    ],
    hints: [
      'n 路信号首尾排列，相邻两路之间各有一个保护带。',
      '保护带总数为 channels - 1，而不是 channels。',
      '总带宽 = channels × bandwidth + (channels - 1) × guard。',
    ],
  },
  quiz: [
    {
      id: 'cn-fdm-q1',
      stem: '频分复用（FDM）的基本特点是？',
      options: [
        '多路信号同时占用不同频段',
        '多路信号轮流占用同一频段',
        '所有用户同时同频，用不同编码区分',
        '只在光纤中使用',
      ],
      answer: 0,
      explain: 'FDM 把总频带划分为互不重叠的子频带，各路信号在同一时间、不同频率上并行传输。',
      syllabusId: 'C-CN-02-10',
    },
    {
      id: 'cn-fdm-q2',
      stem: '4 路信号采用 FDM，每路带宽 5 kHz，相邻保护带 1 kHz，则总带宽为？',
      options: ['20 kHz', '23 kHz', '24 kHz', '25 kHz'],
      answer: 1,
      explain: '总带宽 = 4×5 + (4-1)×1 = 20 + 3 = 23 kHz，保护带共有 3 个。',
      syllabusId: 'C-CN-02-10',
    },
    {
      id: 'cn-fdm-q3',
      stem: 'FDM 中在相邻子频带之间设置保护带的主要目的是？',
      options: [
        '提高发送功率',
        '防止相邻信道之间相互串扰',
        '增加信道数量',
        '实现时分复用',
      ],
      answer: 1,
      explain:
        '实际滤波器无法做到理想矩形截止，相邻频带间会存在过渡带和泄漏，留出保护带可避免信号互相干扰。',
      syllabusId: 'C-CN-02-10',
    },
  ],
};