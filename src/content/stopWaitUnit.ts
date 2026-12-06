import type { UnitContent } from './types';

const STARTER = `// 停止-等待协议信道利用率（忽略处理时延与差错重传）。
// frameBits: 数据帧长度(bit)；rateMbps: 数据率(Mbps，1 Mbps = 1 bit/μs)；
// propUs: 单程传播时延(μs)；ackBits: 确认帧长度(bit)。
// 一个周期 = 数据帧发送时间 Td + 往返传播 2×propUs + 确认帧发送时间 Ta，单位 μs。
// 返回 [cycleUs, utilPermille]：
//   cycleUs = round(Td + 2×propUs + Ta)；
//   utilPermille = floor(Td / cycleUs × 1000)。
function solve(frameBits, rateMbps, propUs, ackBits) {
  // TODO: 计算发送时延、周期长度与利用率千分比
  return [0, 0];
}
`;

export const stopWaitUnit: UnitContent = {
  id: 'cn-stop-wait',
  title: '停止-等待协议与信道利用率',
  course: '计算机网络',
  chapter: '数据链路层',
  level: 'advanced',
  summary:
    '停止-等待协议每发送一个数据帧就停下来等待确认，收到 ACK 才发送下一帧，超时则重传，用 1 位序号区分新帧与重传帧。一个周期的信道利用率 U = Td / (Td + RTT + Ta)，其中 Td 为数据帧发送时延、Ta 为确认帧发送时延、RTT = 2×单程传播时延，因此效率较低。',
  syllabus: [
    {
      syllabusId: 'C-CN-03-08',
      text: '停止-等待协议',
    },
  ],
  explain: {
    paragraphs: [
      '停止-等待协议是最简单的可靠传输协议：发送方发送一个数据帧后必须停下来等待接收方的确认，收到 ACK 后才发送下一个数据帧；若等待超时仍未收到确认，就重传刚才的数据帧。因为任意时刻只允许一个数据帧在途，所以只需要 1 位序号就能区分新帧和重传帧。',
      '协议的关键机制有三点：一是确认，接收方正确收到数据帧后回送 ACK；二是超时重传，发送方为每个数据帧设置定时器，超时未收到 ACK 就重发；三是序号，接收方用 1 位序号判断收到的是新帧还是重复帧，重复帧应丢弃并再次确认，避免重复交付上层。',
      '信道利用率衡量这条链路上有效发送数据的时间占比。一个完整周期从发送方开始发送数据帧，到确认帧返回发送方为止，包括：数据帧发送时延 Td、数据帧单程传播时延 Tp、确认帧单程传播时延 Tp、确认帧发送时延 Ta。因此周期 = Td + 2Tp + Ta = Td + RTT + Ta。',
      '利用率 U = 有效发送时间 / 周期 = Td / (Td + RTT + Ta)。若链路的传播时延远大于数据帧发送时延，分母中的 RTT 占比很大，利用率会非常低。例如在长距离、高速链路上用停止-等待协议，发送方大部分时间都在空等确认，因此它更适合低速率、短距离或帧很短的场景。',
      '计算时要注意单位统一：Mbps 等于每微秒 1 bit，因此 1 Mbps 下发送 1 bit 需要 1 μs。数据帧发送时延 = 帧长(bit) ÷ 数据率(Mbps)，若帧长用字节要乘以 8。RTT 是往返传播时延，等于 2 倍单程传播时延；不要把 RTT 再乘以 2。还要注意是否忽略确认帧发送时延和差错重传。',
    ],
    points: [
      '发送一帧后等待 ACK，收到后才发下一帧，超时则重传。',
      '1 位序号足以区分新帧与重传帧；重复帧丢弃并再次确认。',
      '周期 = Td + RTT + Ta，其中 RTT = 2×单程传播时延。',
      '信道利用率 U = Td / (Td + RTT + Ta)。',
      'Mbps 可视为 bit/μs；帧长用字节时需乘以 8 换算为 bit。',
    ],
  },
  viz: 'array',
  vizData: {
    cells: [2000, 1000, 200],
    steps: [
      {
        text: '示例：数据帧 2000 bit，数据率 1 Mbps，单程传播 1000 μs，确认帧 200 bit。',
        cells: [2000, 1000, 200],
        highlight: [],
      },
      {
        text: '数据帧发送时延 Td = 2000 ÷ 1 = 2000 μs。',
        cells: [2000, 1000, 200],
        highlight: [0],
      },
      {
        text: '往返传播 RTT = 2 × 1000 = 2000 μs，确认帧发送时延 Ta = 200 ÷ 1 = 200 μs。',
        cells: [2000, 1000, 200],
        highlight: [1, 2],
      },
      {
        text: '周期 = 2000 + 2000 + 200 = 4200 μs，利用率 = 2000 ÷ 4200 ≈ 0.476，即 476‰。',
        cells: [2000, 1000, 200],
        highlight: [0],
      },
    ],
  },
  exercise: {
    kind: 'function',
    id: 'cn-stop-wait-01',
    title: '计算停止-等待协议的信道利用率',
    statement:
      '实现 solve(frameBits, rateMbps, propUs, ackBits)：frameBits 为数据帧位数，rateMbps 为数据率（Mbps，1 Mbps = 1 bit/μs），propUs 为单程传播时延（μs），ackBits 为确认帧位数。返回 [cycleUs, utilPermille]：cycleUs = round(Td + 2×propUs + Ta)，其中 Td = frameBits ÷ rateMbps、Ta = ackBits ÷ rateMbps；utilPermille = floor(Td ÷ cycleUs × 1000)，为利用率的千分比（向下取整）。',
    entry: 'solve',
    starter: STARTER,
    language: 'js',
    tests: [
      {
        name: '典型帧与确认帧',
        args: [2000, 1, 1000, 200],
        expected: [4200, 476],
      },
      {
        name: '数据率 2 Mbps',
        args: [1000, 2, 500, 100],
        expected: [1550, 322],
      },
      {
        name: '高速率 10 Mbps',
        args: [8000, 10, 1000, 800],
        expected: [2880, 277],
      },
      {
        name: '无确认帧发送时延',
        args: [4000, 8, 2000, 0],
        expected: [4500, 111],
      },
      {
        name: '短传播时延',
        args: [1000, 1, 100, 100],
        expected: [1300, 769],
      },
    ],
    hints: [
      '1 Mbps 等价于每微秒 1 bit，因此 Td = frameBits ÷ rateMbps 的单位就是 μs。',
      '往返传播时延是 2 × propUs，不要漏乘 2。',
      'cycleUs 用 Math.round 取整，utilPermille 用 Math.floor 向下取整。',
      '先算周期，再用 Td ÷ cycleUs × 1000 求千分比。',
    ],
  },
  quiz: [
    {
      id: 'cn-stop-wait-q1',
      stem: '停止-等待协议至少需要几位序号才能区分新帧与重传帧？',
      options: ['1 位', '2 位', '3 位', '8 位'],
      answer: 0,
      explain:
        '停止-等待协议任意时刻只有一个数据帧在途，用 1 位序号（0/1 交替）即可区分新帧与重复帧。',
      syllabusId: 'C-CN-03-08',
    },
    {
      id: 'cn-stop-wait-q2',
      stem: '停止-等待协议的信道利用率公式是？',
      options: [
        'U = Td / (Td + RTT + Ta)',
        'U = Td / (Td + Ta)',
        'U = RTT / (Td + RTT + Ta)',
        'U = (Td + RTT) / Ta',
      ],
      answer: 0,
      explain:
        '一个周期包含数据帧发送 Td、往返传播 RTT 和确认帧发送 Ta，有效发送时间为 Td，所以 U = Td / (Td + RTT + Ta)。',
      syllabusId: 'C-CN-03-08',
    },
    {
      id: 'cn-stop-wait-q3',
      stem: '停止-等待协议中，超时重传的定时器由谁设置并管理？',
      options: ['接收方', '发送方', '中间路由器', '网卡硬件自动完成'],
      answer: 1,
      explain:
        '发送方每发送一个数据帧就启动定时器，若超时仍未收到确认就重传；接收方不负责发送定时器。',
      syllabusId: 'C-CN-03-08',
    },
  ],
};