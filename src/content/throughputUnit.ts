import type { UnitContent } from './types';

const STARTER = `// 网络吞吐量与带宽利用率：
// 吞吐量（Mb/s）= 传输的比特数 / 用时（秒）/ 10^6；
// 带宽利用率（%）= 吞吐量 / 带宽 × 100，四舍五入到整数。
// 参数：bits 传输的比特数，seconds 用时（秒），bandwidthMbps 带宽（Mb/s）。
// 返回 [throughputMbps, utilizationPercent]。
function solve(bits, seconds, bandwidthMbps) {
  // TODO: 先把 b/s 换算成 Mb/s，再计算利用率百分比
  return [bits / seconds, 100];
}
`;

export const throughputUnit: UnitContent = {
  id: 'cn-network-throughput',
  title: '速率、带宽、吞吐量与利用率',
  course: '计算机网络',
  chapter: '计算机网络体系结构',
  level: 'basic',
  summary:
    '速率是数据传输的快慢，带宽是信道理论上能达到的最高速率，吞吐量是单位时间内实际通过的数据量。带宽是“理想上限”，吞吐量是“实际值”，二者之比就是带宽利用率。',
  syllabus: [
    {
      syllabusId: 'C-CN-01-03',
      text: '速率、带宽、吞吐量、时延、RTT 与利用率等网络性能指标',
    },
  ],
  explain: {
    paragraphs: [
      '速率（数据率、比特率）指单位时间内传输的比特数，单位是 bit/s（b/s），常用 kb/s、Mb/s、Gb/s。注意网络中的 1 Mb/s = 10⁶ b/s，是按十进制换算，不要按 1024 换算成 Mibit/s。',
      '带宽本来指信号频带宽度，在计算机网络中通常指信道能传输的最高数据率，是理想条件下的上限。吞吐量指单位时间内实际通过某个网络、信道或结点的数据量，受带宽、负载、协议开销等影响，通常小于等于带宽。',
      '带宽利用率 = 吞吐量 ÷ 带宽 × 100%。利用率不是越高越好：当利用率接近 1 时，排队时延会急剧增加，网络响应变慢。这与排队论结论一致，也是网络规划中要留出余量的原因。',
      '除吞吐量外，另一个重要指标是往返时延 RTT：从发送方发出数据开始，到收到对方确认所经历的时间，约等于两倍单向传播时延（还包含中间处理与排队）。TCP 的超时重传时间就依据 RTT 估算。',
      '计算时要注意单位统一：题目给出的数据量若是字节（B），要先乘 8 换成比特；时间若是毫秒，要先换算成秒；吞吐量算出来是 b/s，若要求 Mb/s 还要除以 10⁶。本单元练习约定输入数据均为比特、时间为秒、带宽为 Mb/s。',
    ],
    points: [
      '速率单位 bit/s；网络带宽常用 Mb/s，1 Mb/s = 10⁶ b/s。',
      '带宽是理论上限，吞吐量是实际值，吞吐量通常不超过带宽。',
      '带宽利用率 = 吞吐量 ÷ 带宽 × 100%，利用率过高会显著增加时延。',
      'RTT 是往返时延，约等于两倍单向传播时延。',
      '计算前统一单位：字节 ×8 转比特，毫秒 ÷1000 转秒。',
    ],
  },
  viz: 'array',
  vizData: {
    cells: [8000000, 1, 10, 8, 80],
    steps: [
      {
        text: '1 秒内实际传输 8×10⁶ bit，带宽为 10 Mb/s。',
        cells: [8000000, 1, 10, 0, 0],
        highlight: [0, 1, 2],
      },
      {
        text: '吞吐量 = 8×10⁶ ÷ 1 = 8×10⁶ b/s = 8 Mb/s。',
        cells: [8000000, 1, 10, 8, 0],
        highlight: [0, 3],
      },
      {
        text: '带宽利用率 = 8 ÷ 10 × 100% = 80%。',
        cells: [8000000, 1, 10, 8, 80],
        highlight: [2, 3, 4],
      },
      {
        text: '若同样 1 秒只传 1×10⁶ bit，则吞吐量 1 Mb/s，利用率仅 10%。',
        cells: [1000000, 1, 10, 1, 10],
        highlight: [3, 4],
      },
    ],
  },
  exercise: {
    kind: 'function',
    id: 'cn-network-throughput-01',
    title: '计算吞吐量与带宽利用率',
    statement:
      '实现 solve(bits, seconds, bandwidthMbps)：bits 为实际传输的比特数，seconds 为用时（秒），bandwidthMbps 为带宽（Mb/s）。返回 [throughputMbps, utilizationPercent]：吞吐量为 Mb/s（bits ÷ seconds ÷ 10⁶），利用率为吞吐量占带宽的百分比并四舍五入到整数。',
    entry: 'solve',
    starter: STARTER,
    language: 'js',
    tests: [
      { name: '1 Mbit 用 2 秒、带宽 10 Mb/s', args: [1000000, 2, 10], expected: [0.5, 5] },
      { name: '8 Mbit 用 1 秒、带宽 10 Mb/s', args: [8000000, 1, 10], expected: [8, 80] },
      { name: '零数据传输', args: [0, 1, 10], expected: [0, 0] },
      { name: '5 Mbit 用 1 秒、带宽 10 Mb/s', args: [5000000, 1, 10], expected: [5, 50] },
      { name: '3 Mbit 用 2 秒、带宽 4 Mb/s', args: [3000000, 2, 4], expected: [1.5, 38] },
      { name: '20 Mbit 用 1 秒、带宽 100 Mb/s', args: [20000000, 1, 100], expected: [20, 20] },
      { name: '1 Mbit 用 1 秒、带宽 10 Mb/s', args: [1000000, 1, 10], expected: [1, 10] },
    ],
    hints: [
      '吞吐量（b/s）= bits ÷ seconds，再除以 10⁶ 得到 Mb/s。',
      '利用率 = throughputMbps ÷ bandwidthMbps × 100。',
      '利用率请用 Math.round 四舍五入到整数。',
      '零数据时吞吐量和利用率都为 0。',
    ],
  },
  quiz: [
    {
      id: 'q1',
      stem: '关于带宽与吞吐量，下列说法正确的是？',
      options: [
        '带宽就是实际吞吐量',
        '带宽是理论上限，吞吐量是实际值',
        '吞吐量一定大于带宽',
        '两者单位都是秒',
      ],
      answer: 1,
      explain: '带宽描述信道的最高传输能力，吞吐量是实际通过的数据量，通常不超过带宽。',
      syllabusId: 'C-CN-01-03',
    },
    {
      id: 'q2',
      stem: '带宽为 100 Mb/s，实际吞吐量为 60 Mb/s，带宽利用率是？',
      options: ['60%', '40%', '160%', '6%'],
      answer: 0,
      explain: '利用率 = 吞吐量 ÷ 带宽 × 100% = 60 ÷ 100 × 100% = 60%。',
      syllabusId: 'C-CN-01-03',
    },
    {
      id: 'q3',
      stem: '网络利用率接近 100% 时，最可能出现什么现象？',
      options: ['时延明显下降', '排队时延急剧增加', '带宽自动翻倍', 'RTT 变为 0'],
      answer: 1,
      explain: '利用率接近饱和时，数据在队列中等待，排队时延会急剧增加，网络性能下降。',
      syllabusId: 'C-CN-01-03',
    },
  ],
};