import type { UnitContent } from './types';

const STARTER = `// CSMA/CD 最小帧长：发送方必须在争用期 2τ 内持续监听，才能检测到冲突。
// 参数：dataRateMbps 为数据率（Mb/s）；contentionPeriodUs 为争用期 2τ（μs）。
// 返回：最小帧长（bit），四舍五入取整。
// 关系：最小帧长 = 争用期 × 数据率；μs × Mb/s 的数值正好等于 bit。
function solve(dataRateMbps, contentionPeriodUs) {
  // TODO: 用争用期乘以数据率，而不是除以 2
  return (dataRateMbps * contentionPeriodUs) / 2;
}
`;

export const csmaCdFrameUnit: UnitContent = {
  id: 'cn-csma-cd-frame',
  title: 'CSMA/CD 最小帧长与争用期',
  course: '计算机网络',
  chapter: '数据链路层',
  level: 'advanced',
  summary:
    'CSMA/CD 中，发送方要在争用期 2τ 内一直监听才能确认无冲突。最小帧长 = 争用期 2τ × 数据率；10 Mb/s 以太网争用期 51.2 μs，对应最小帧 512 bit（64 B）。',
  syllabus: [
    {
      syllabusId: 'C-CN-03-13',
      text: 'CSMA/CD 载波监听多路访问/冲突检测',
    },
  ],
  explain: {
    paragraphs: [
      'CSMA/CD 是早期以太网使用的介质访问控制方法：发送前先监听信道（载波监听），空闲才发送；发送过程中继续监听，一旦发现冲突立即停止并发送干扰信号，随后按二进制指数退避算法重试。',
      '冲突检测的关键是“边发边听”。最坏情况下，信号传到最远端再返回需要往返传播时延 2τ，这段时间称为争用期（也称冲突窗口）。如果帧在争用期内已经发送完毕，发送方就停止监听，此时若冲突发生也无法发现。',
      '因此规定最小帧长 Lmin：发送一个最小帧所需的时间必须不小于争用期，即 Lmin / R ≥ 2τ，得到 Lmin ≥ 2τ × R，R 为数据率。这样只要发生冲突，一定能在帧发送结束前被检测到。',
      '单位技巧：τ 用 μs、R 用 Mb/s 时，2τ(μs) × R(Mb/s) 的数值直接就是 bit，因为 10⁻⁶ s × 10⁶ bit/s = 1 bit。经典 10 Mb/s 以太网取 2τ=51.2 μs，得 Lmin=512 bit=64 B。',
      '高速以太网保持 64 B 最小帧不变时，必须相应缩短最大电缆长度或采用帧扩展；否则争用期会超过发送最小帧的时间，冲突检测失效。这也是 100 Mb/s、1000 Mb/s 以太网限制网络直径的原因。',
    ],
    points: [
      '争用期 = 往返传播时延 2τ。',
      '最小帧长 Lmin = 2τ × 数据率。',
      '10 Mb/s 以太网：2τ=51.2 μs → 512 bit=64 B。',
      'μs × Mb/s 的数值单位正好是 bit。',
    ],
  },
  viz: 'array',
  vizData: {
    cells: [10, 51.2, 512, 64],
    steps: [
      { text: '经典以太网数据率 R=10 Mb/s，争用期 2τ=51.2 μs。', cells: [10, 51.2, 0, 0], highlight: [0, 1] },
      { text: '最小帧长 = 10×51.2 = 512 bit。', cells: [10, 51.2, 512, 0], highlight: [2] },
      { text: '512 bit 换算为字节：512/8 = 64 B。', cells: [10, 51.2, 512, 64], highlight: [3] },
      { text: '若数据率升到 100 Mb/s 而争用期不变，最小帧长需增至 5120 bit。', cells: [100, 51.2, 5120, 640], highlight: [0, 2] },
    ],
  },
  exercise: {
    kind: 'function',
    id: 'cn-csma-cd-frame-01',
    title: '计算 CSMA/CD 最小帧长',
    statement:
      '实现 solve(dataRateMbps, contentionPeriodUs)：dataRateMbps 为数据率（Mb/s），contentionPeriodUs 为争用期 2τ（μs）。返回最小帧长（bit），按 Lmin = 2τ × 数据率计算并四舍五入取整。',
    entry: 'solve',
    starter: STARTER,
    language: 'js',
    tests: [
      { name: '10 Mb/s、争用期 51.2 μs', args: [10, 51.2], expected: 512 },
      { name: '100 Mb/s、争用期 5.12 μs', args: [100, 5.12], expected: 512 },
      { name: '1000 Mb/s、争用期 0.512 μs', args: [1000, 0.512], expected: 512 },
      { name: '10 Mb/s、争用期 10 μs', args: [10, 10], expected: 100 },
      { name: '100 Mb/s、争用期 2 μs', args: [100, 2], expected: 200 },
    ],
    hints: [
      '争用期已经是往返时延 2τ，不要再乘以 2。',
      '最小帧长 = dataRateMbps * contentionPeriodUs。',
      'μs 与 Mb/s 相乘，数值单位正好是 bit。',
      '结果用 Math.round 取整。',
    ],
  },
  quiz: [
    {
      id: 'q1',
      stem: 'CSMA/CD 中规定最小帧长的根本目的是？',
      options: ['提高信道利用率', '保证发送方能检测到最坏情况下的冲突', '减少帧头开销', '便于计算校验和'],
      answer: 1,
      explain: '最小帧长保证发送时间不短于争用期 2τ，冲突一定能在发送结束前被检测到。',
      syllabusId: 'C-CN-03-13',
    },
    {
      id: 'q2',
      stem: '经典 10 Mb/s 以太网的争用期取 51.2 μs，则最小帧长为？',
      options: ['64 bit', '256 bit', '512 bit', '1024 bit'],
      answer: 2,
      explain: 'Lmin = 10 Mb/s × 51.2 μs = 512 bit，即 64 B。',
      syllabusId: 'C-CN-03-13',
    },
    {
      id: 'q3',
      stem: '若数据率提高到 100 Mb/s，而要求最小帧长仍为 512 bit，则争用期最大为？',
      options: ['51.2 μs', '5.12 μs', '0.512 μs', '512 μs'],
      answer: 1,
      explain: '2τ = Lmin / R = 512 bit / 100 Mb/s = 5.12 μs，因此必须缩短网络最大长度。',
      syllabusId: 'C-CN-03-13',
    },
  ],
};