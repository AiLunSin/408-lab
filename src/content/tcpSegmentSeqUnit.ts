import type { UnitContent } from './types';

const STARTER = `// 返回每个 TCP 报文段首字节的序号数组。
// totalBytes：待发送的总字节数；mss：每段最多携带的数据字节数；isn：初始序号。
function solve(totalBytes, mss, isn) {
  // TODO: 按 ISN + i * MSS 生成每段首字节序号
  return [isn];
}
`;

export const tcpSegmentSeqUnit: UnitContent = {
  id: 'cn-tcp-segment-seq',
  title: 'TCP 可靠传输：序号、确认与重传',
  course: '计算机网络',
  chapter: '传输层',
  level: 'advanced',
  summary:
    'TCP 面向字节流，序号按字节编号而不是按报文编号。每个报文段首部的序号字段是该段第一个数据字节的序号，MSS 决定每段最多携带的数据字节数。接收端采用累计确认，确认号表示期望收到的下一个字节序号。',
  syllabus: [
    {
      syllabusId: 'C-CN-05-06',
      text: 'TCP 可靠传输（序号、确认、重传）',
    },
  ],
  explain: {
    paragraphs: [
      'TCP 提供面向连接的、可靠的字节流服务。它把应用层交付的数据看成一串连续的字节，为每个字节编号。“按字节编号”是 TCP 与 UDP 的重要区别：TCP 的序号不是给每个报文段编号，而是给字节流中的每个字节编号。',
      '发送方把数据按 MSS（最大报文段长度）分段。一个报文段首部的序号字段，填写该段所携带的第一个数据字节的序号。设初始序号为 ISN，每段最多携带 MSS 个字节，则第 i 段（从 0 开始计数）的首字节序号为 ISN + i × MSS；段数为 ceil(总字节数 / MSS)。',
      '接收方使用累计确认：确认号等于“期望收到的下一个字节序号”。例如接收方已正确收到序号 0 到 999 的字节，它发送的确认号就是 1000；发送方据此知道 1000 之前的所有字节都已被接收。累计确认减少了确认报文数量。',
      '超时重传是可靠性的基础：发送方为已发送但未确认的数据启动定时器，若在 RTO（重传超时）内没有收到确认，就重传对应数据。快速重传则在收到 3 个重复 ACK 时立即重传，而不必等到超时，能更快恢复丢失的报文段。',
      '本题要求根据总字节数、MSS 和初始序号，生成每个报文段的首字节序号。注意最后一段可能不足 MSS 个字节，但它仍然占用一个序号起点；总字节数为 0 时没有报文段，应返回空数组。',
    ],
    points: [
      'TCP 是字节流编号，序号按字节而不是按报文编号。',
      '每段首部序号 = 该段第一个数据字节的序号。',
      '段数 = ceil(总字节数 / MSS)。',
      '第 i 段首字节序号 = ISN + i × MSS。',
      '确认号表示期望收到的下一个字节序号，采用累计确认。',
    ],
  },
  viz: 'array',
  vizData: {
    cells: [1, 1001, 2001],
    steps: [
      {
        text: '设总数据 3000 字节，MSS = 1000，初始序号 ISN = 1。',
        cells: [0, 0, 0],
        highlight: [],
      },
      {
        text: '第 1 段携带字节 1～1000，首字节序号为 1。',
        cells: [1, 0, 0],
        highlight: [0],
      },
      {
        text: '第 2 段首字节序号 = 1 + 1000 = 1001。',
        cells: [1, 1001, 0],
        highlight: [1],
      },
      {
        text: '第 3 段首字节序号 = 1 + 2000 = 2001。',
        cells: [1, 1001, 2001],
        highlight: [2],
      },
      {
        text: '接收方累计确认时，确认号最终会指向 3001，表示 1～3000 都已收到。',
        cells: [1, 1001, 2001],
        highlight: [0, 1, 2],
      },
    ],
  },
  exercise: {
    kind: 'function',
    id: 'cn-tcp-segment-seq-01',
    title: '生成 TCP 报文段的首字节序号',
    statement:
      '实现 solve(totalBytes, mss, isn)。totalBytes 为待发送的总字节数，mss 为每段最多携带的数据字节数，isn 为初始序号。返回每个报文段首字节序号组成的数组；第 i 段（从 0 开始）首字节序号为 isn + i × mss，段数为 ceil(totalBytes / mss)。totalBytes 为 0 时返回空数组。',
    entry: 'solve',
    starter: STARTER,
    language: 'js',
    tests: [
      { name: '没有数据', args: [0, 1000, 1], expected: [] },
      { name: '不足一个 MSS', args: [500, 1000, 1], expected: [1] },
      { name: '恰好一个 MSS', args: [1000, 1000, 1], expected: [1] },
      { name: '一个 MSS 多 1 字节', args: [1001, 1000, 1], expected: [1, 1001] },
      { name: '3 个整段', args: [3000, 1000, 1], expected: [1, 1001, 2001] },
      { name: '初始序号为 0', args: [3000, 1460, 0], expected: [0, 1460, 2920] },
      { name: '恰好两段、初始序号 100', args: [2920, 1460, 100], expected: [100, 1560] },
      { name: '最后一段不足 MSS', args: [5000, 1400, 500], expected: [500, 1900, 3300, 4700] },
    ],
    hints: [
      '用循环让偏移量 off 从 0 开始，每次增加 MSS。',
      '每段首字节序号为 isn + off，直到 off 达到 totalBytes。',
      'totalBytes 为 0 时循环不执行，自然返回空数组。',
    ],
  },
  quiz: [
    {
      id: 'cn-tcp-segment-seq-q1',
      stem: 'TCP 的序号是按什么编号的？',
      options: ['按报文段编号', '按字节流中的字节编号', '按端口号编号', '按 IP 地址编号'],
      answer: 1,
      explain: 'TCP 面向字节流，序号按字节编号，报文段首部的序号是其第一个数据字节的序号，而不是给报文段本身编号。',
      syllabusId: 'C-CN-05-06',
    },
    {
      id: 'cn-tcp-segment-seq-q2',
      stem: 'TCP 接收方发送的确认号 1000 表示什么？',
      options: [
        '已经收到序号为 1000 的那个字节',
        '期望收到的下一个字节序号是 1000，即 1000 之前的字节都已收到',
        '本次最多还能接收 1000 个字节',
        '发送方应从序号 1000 开始重新发送全部数据',
      ],
      answer: 1,
      explain: '累计确认中，确认号表示期望收到的下一个字节序号；确认号 1000 表示 0～999 的字节已全部正确收到。',
      syllabusId: 'C-CN-05-06',
    },
    {
      id: 'cn-tcp-segment-seq-q3',
      stem: 'TCP 快速重传通常在什么情况下触发？',
      options: [
        '收到 3 个重复的 ACK',
        '每收到一个 ACK 就重传一次',
        '定时器第一次超时',
        '接收窗口变为 0',
      ],
      answer: 0,
      explain: '发送方连续收到 3 个重复 ACK，说明某个报文段很可能丢失，于是立即快速重传，而不必等到超时。',
      syllabusId: 'C-CN-05-06',
    },
  ],
};