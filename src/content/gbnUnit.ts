import type { UnitContent } from './types';

const STARTER = `// GBN（后退 N 帧）：某帧丢失后，需要重传该帧及其后已发送的帧。
// 参数：total 总帧数、lost 丢失帧序号（从 0 开始）、w 发送窗口大小。
// 返回本次超时后需要重传的帧数（假设丢失帧时窗口内 lost..lost+w-1 均已发送，末尾不足按实际）。
function solve(total, lost, w) {
  const lastSent = 0; // TODO: 窗口内已发送的最后一帧序号，且不超过 total-1
  return 1; // TODO: 重传帧数 = lastSent - lost + 1
}
`;

export const gbnUnit: UnitContent = {
  id: 'cn-gbn',
  title: '后退 N 帧协议 GBN',
  course: '计算机网络',
  chapter: '数据链路层',
  level: 'advanced',
  summary:
    'GBN 允许发送方连续发送多帧，接收方只按序接收并采用累积确认；一旦某帧超时，发送方要重传该帧及其后所有已发送但未确认的帧。',
  syllabus: [
    { syllabusId: 'C-CN-03-09', text: '后退 N 帧协议 GBN' },
  ],
  explain: {
    paragraphs: [
      '后退 N 帧协议（Go-Back-N，GBN）是滑动窗口协议的一种。发送窗口可以大于 1，发送方不必等前一帧确认就能连续发送窗口内的多帧；接收窗口固定为 1，只能按序接收。',
      '接收方对按序到达的帧返回累积确认（ACK n 表示 n 及之前所有帧都已正确收到）。若某帧丢失或出错，其后到达的帧因不按序而被丢弃，接收方仍重复确认最后一个正确帧。',
      '发送方超时后，从丢失帧开始把它及其后所有已发送未确认的帧全部重传，这就是“后退 N 帧”的含义。若用 n 位序号，发送窗口最大为 2^n − 1，否则无法区分新帧与重传帧。',
    ],
    points: [
      'GBN 发送窗口 > 1，接收窗口 = 1，只按序接收。',
      '采用累积确认：ACK n 表示 n 及之前全部正确收到。',
      '超时后重传丢失帧及其后所有已发送帧（后退 N 帧）。',
      'n 位序号时发送窗口最大 2^n − 1。',
    ],
  },
  viz: 'array',
  vizData: {
    cells: [0, 1, 2, 3, 4, 5],
    steps: [
      { text: '发送窗口大小为 4，已发送帧 0、1、2、3。', cells: [0, 1, 2, 3, 4, 5], highlight: [0, 1, 2, 3] },
      { text: '帧 2 在传输中丢失，帧 3 到达但接收方只按序接收，于是丢弃帧 3。', cells: [0, 1, 2, 3, 4, 5], highlight: [2, 3] },
      { text: '发送方超时未收到帧 2 的确认，决定后退 N 帧重传。', cells: [0, 1, 2, 3, 4, 5], highlight: [2] },
      { text: '重传帧 2 及之后已发送的帧 3，共 2 帧。', cells: [0, 1, 2, 3, 4, 5], highlight: [2, 3] },
      { text: '接收方重新按序接收，确认号向前推进。', cells: [0, 1, 2, 3, 4, 5], highlight: [] },
    ],
  },
  exercise: {
    kind: 'function',
    id: 'cn-gbn-01',
    title: '计算 GBN 的重传帧数',
    statement:
      '实现 solve(total, lost, w)：总共有 total 帧（序号 0..total-1），帧 lost 丢失，发送窗口大小为 w。假设丢失时窗口内的帧 lost..lost+w-1 均已发送（末尾不足按实际），请返回本次超时后 GBN 需要重传的帧数。',
    entry: 'solve',
    starter: STARTER,
    language: 'js',
    tests: [
      { name: '窗口未到末尾', args: [10, 3, 4], expected: 4 },
      { name: '接近末尾', args: [5, 2, 4], expected: 3 },
      { name: '窗口为 1', args: [5, 0, 1], expected: 1 },
      { name: '最后一帧丢失', args: [10, 9, 4], expected: 1 },
      { name: '单帧', args: [1, 0, 1], expected: 1 },
    ],
    hints: [
      '窗口内已发送的最后一帧 = Math.min(total - 1, lost + w - 1)。',
      '重传范围是从 lost 到该末尾帧，均包含两端。',
      '帧数 = 末尾帧 - lost + 1。',
    ],
  },
  quiz: [
    {
      id: 'q1',
      stem: 'GBN 协议的接收窗口大小是？',
      options: ['1', '大于 1 且小于发送窗口', '等于发送窗口', '可以任意大'],
      answer: 0,
      explain: 'GBN 接收方只按序接收，接收窗口固定为 1。',
      syllabusId: 'C-CN-03-09',
    },
    {
      id: 'q2',
      stem: 'GBN 协议采用哪种确认方式？',
      options: ['累积确认', '逐帧否认', '负确认', '不需要确认'],
      answer: 0,
      explain: 'ACK n 表示序号 n 及之前的帧均已正确收到，即累积确认。',
      syllabusId: 'C-CN-03-09',
    },
    {
      id: 'q3',
      stem: '若使用 n 位序号，GBN 的发送窗口最大为？',
      options: ['2^n', '2^n − 1', '2^(n−1)', 'n'],
      answer: 1,
      explain: '窗口最大 2^n − 1，留出一个序号用于区分新帧与重传帧。',
      syllabusId: 'C-CN-03-09',
    },
  ],
};