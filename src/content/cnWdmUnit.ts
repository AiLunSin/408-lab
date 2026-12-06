import type { UnitContent } from './types';

const STARTER = `// 波分复用波长数：totalBandwidthGHz 为光纤可用带宽(GHz)，spacingGHz 为相邻波长间隔(GHz)。
// 返回可复用的波长数（向下取整）。
function solve(totalBandwidthGHz, spacingGHz) {
  // TODO: 用可用带宽除以波长间隔并向下取整
  return 0;
}
`;

export const cnWdmUnit: UnitContent = {
  id: 'cn-wdm',
  title: '波分复用 WDM 与密集波分 DWDM',
  course: '计算机网络',
  chapter: '物理层',
  level: 'advanced',
  summary:
    '波分复用（WDM）是在一根光纤上同时传输多个不同波长光信号的技术，本质是光纤上的频分复用：发送端用合波器把多路不同波长的光合并送入光纤，接收端用分波器按波长分离；每个波长是一路独立信道，互不干扰。密集波分复用（DWDM）波长间隔更小、复用路数更多，可大幅提升单根光纤容量。',
  syllabus: [
    {
      syllabusId: 'C-CN-02-12',
      text: '波分复用 WDM 与密集波分 DWDM',
    },
  ],
  explain: {
    paragraphs: [
      '波分复用（Wavelength Division Multiplexing，WDM）利用光纤的低损耗窗口，在一根光纤中同时传输多个不同波长的光信号。每个波长承载一路独立的数据信道，多路信号在发送端经合波器（复用器）合并后进入同一根光纤，到达接收端再经分波器（解复用器）按波长分开。因为不同波长互不干扰，WDM 相当于把一根光纤拆成多条并行信道。',
      '从原理上看，WDM 本质上是光域的频分复用：光波频率与波长满足 c = λf，波长不同即频率不同。电域的频分复用需要调制到不同载频，光域的 WDM 则直接使用不同波长的激光器。WDM 的优点是不需要铺设更多光纤就能成倍提升传输容量，特别适合骨干网长距离大容量传输。',
      '密集波分复用（Dense Wavelength Division Multiplexing，DWDM）是 WDM 的高密度形式：相邻波长间隔更小（例如 0.8 nm 或 100 GHz、50 GHz 甚至更小），因此同一带宽内可容纳的波长数更多，容量更大。DWDM 对激光器频率稳定度、合波/分波器精度要求更高，常与光放大器配合实现超长距离传输。',
      '估算复用波长数时，可用“可用带宽 ÷ 波长间隔”再向下取整。例如可用带宽 4000 GHz、相邻间隔 100 GHz，则最多容纳 4000/100 = 40 个波长；若间隔缩小到 50 GHz，则可容纳 80 个波长，这正是 DWDM 提升容量的直观体现。实际系统还要预留保护带宽，因此真实路数可能略少于理论值。',
      '408 常考：WDM 的基本原理、合波器与分波器的作用、WDM 与频分复用的关系、DWDM 的特点、以及给定带宽和间隔计算波长数。易错点是把 WDM 当成时分复用，或忽略“间隔越小、路数越多”的关系。',
    ],
    points: [
      'WDM 在一根光纤上同时传输多个不同波长的光信号，每个波长是一路信道。',
      '发送端合波器合并多路光信号，接收端分波器按波长分离。',
      'WDM 本质是光纤上的频分复用，不同波长互不干扰。',
      'DWDM 波长间隔更小、复用路数更多，单纤容量更大。',
      '理论波长数 = 可用带宽 ÷ 波长间隔，结果向下取整。',
    ],
  },
  viz: 'array',
  vizData: {
    cells: [4000, 100, 40],
    steps: [
      {
        text: '光纤可用带宽为 4000 GHz，先考虑相邻波长间隔 100 GHz。',
        cells: [4000, 100, 0],
        highlight: [0, 1],
      },
      {
        text: '理论波长数 = 4000 ÷ 100 = 40，即 40 路并行信道。',
        cells: [4000, 100, 40],
        highlight: [2],
      },
      {
        text: '若采用 DWDM，把间隔缩小到 50 GHz。',
        cells: [4000, 50, 40],
        highlight: [1],
      },
      {
        text: '波长数变为 4000 ÷ 50 = 80，容量翻倍。',
        cells: [4000, 50, 80],
        highlight: [2],
      },
      {
        text: '间隔越小、复用路数越多，这是 DWDM 提升单纤容量的核心。',
        cells: [4000, 50, 80],
        highlight: [1, 2],
      },
    ],
  },
  exercise: {
    kind: 'function',
    id: 'cn-wdm-01',
    title: '计算 WDM 可复用的波长数',
    statement:
      '实现 solve(totalBandwidthGHz, spacingGHz)。totalBandwidthGHz 是光纤可用的总带宽（GHz），spacingGHz 是相邻波长之间的间隔（GHz，正整数）。' +
      '请按“可用带宽 ÷ 波长间隔”计算最多可复用的波长数，结果向下取整。' +
      '例如总带宽 4000 GHz、间隔 100 GHz 时返回 40；间隔 50 GHz 时返回 80。',
    entry: 'solve',
    starter: STARTER,
    language: 'js',
    tests: [
      { name: '4000GHz 间隔 100GHz', args: [4000, 100], expected: 40 },
      { name: '4000GHz 间隔 50GHz', args: [4000, 50], expected: 80 },
      { name: '1530GHz 间隔 100GHz', args: [1530, 100], expected: 15 },
      { name: '恰好一个波长', args: [100, 100], expected: 1 },
      { name: '8000GHz 间隔 200GHz', args: [8000, 200], expected: 40 },
      { name: '250GHz 间隔 50GHz', args: [250, 50], expected: 5 },
      { name: '5000GHz 间隔 25GHz', args: [5000, 25], expected: 200 },
      { name: '96GHz 间隔 10GHz 向下取整', args: [96, 10], expected: 9 },
    ],
    hints: [
      '波长数 = totalBandwidthGHz / spacingGHz。',
      '结果用 Math.floor 向下取整，不够一个完整间隔的部分不能复用。',
      '间隔越小，可复用的波长数越多，这是 DWDM 提升容量的原因。',
    ],
  },
  quiz: [
    {
      id: 'cn-wdm-q1',
      stem: '波分复用（WDM）的本质是？',
      options: ['光纤上的时分复用', '光纤上的频分复用', '光纤上的码分复用', '光纤上的空分复用'],
      answer: 1,
      explain:
        '不同波长的光对应不同频率，WDM 把多路信号调制到不同波长上同时传输，本质是光域的频分复用。',
      syllabusId: 'C-CN-02-12',
    },
    {
      id: 'cn-wdm-q2',
      stem: 'WDM 系统中，发送端把多路不同波长的光合并送入光纤的设备是？',
      options: ['分波器', '合波器', '放大器', '路由器'],
      answer: 1,
      explain: '发送端用合波器（复用器）把多路不同波长光信号合并，接收端用分波器（解复用器）按波长分离。',
      syllabusId: 'C-CN-02-12',
    },
    {
      id: 'cn-wdm-q3',
      stem: '与普通 WDM 相比，DWDM 的主要特点是？',
      options: [
        '波长间隔更大，复用路数更少',
        '波长间隔更小，复用路数更多，单纤容量更大',
        '只能传输电信号',
        '不需要合波器和分波器',
      ],
      answer: 1,
      explain:
        'DWDM（密集波分复用）的相邻波长间隔更小，同样带宽内可容纳更多波长，因此单根光纤的传输容量更大。',
      syllabusId: 'C-CN-02-12',
    },
  ],
};