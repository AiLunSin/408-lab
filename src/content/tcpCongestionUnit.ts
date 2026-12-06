import type { UnitContent } from './types';

const STARTER = `// TCP 拥塞控制：慢开始 + 拥塞避免。
// 初始拥塞窗口 cwnd = 1。每个 RTT 结束：
//   cwnd < ssthresh -> 慢开始，cwnd 翻倍；否则 -> 拥塞避免，cwnd + 1。
// 返回经过 rounds 个 RTT 后，每轮结束时的 cwnd 序列。
function solve(ssthresh, rounds) {
  let cwnd = 1;
  const series = [];
  for (let r = 0; r < rounds; r++) {
    // TODO: 根据 cwnd 与 ssthresh 关系更新 cwnd，并推入 series
  }
  return series;
}
`;

export const tcpCongestionUnit: UnitContent = {
  id: 'cn-tcp-congestion',
  title: 'TCP 拥塞控制：慢开始与拥塞避免',
  course: '计算机网络',
  chapter: '传输层',
  level: 'basic',
  summary:
    'TCP 用慢开始让拥塞窗口指数增长，到达慢开始门限 ssthresh 后转为拥塞避免（线性增长），以探测可用带宽并避免拥塞。',
  syllabus: [{ syllabusId: 'C-CN-05-08', text: 'TCP 拥塞控制：慢开始与拥塞避免' }],
  explain: {
    paragraphs: [
      '拥塞窗口 cwnd 表示发送方可in-flight的报文数上限，初始通常为 1 个 MSS（简化按 1 计）。',
      '慢开始：每经过一个 RTT，cwnd 翻倍（1→2→4→8…），呈指数增长；当 cwnd 达到慢开始门限 ssthresh 后，转入拥塞避免。',
      '拥塞避免：每经过一个 RTT，cwnd 只加 1（线性增长）。发生超时/丢包时通常会令 ssthresh = cwnd/2 并重新进入慢开始（本单元只模拟增长阶段）。',
    ],
    points: [
      '初始 cwnd = 1。',
      '每个 RTT：cwnd < ssthresh 时翻倍（慢开始）；否则 +1（拥塞避免）。',
      'ssthresh 是慢开始与拥塞避免的分界。',
      '慢开始指数增长、拥塞避免线性增长。',
    ],
  },
  viz: 'wip',
  exercise: {
    kind: 'function',
    id: 'cn-tcp-congestion-01',
    title: '模拟慢开始/拥塞避免窗口增长',
    statement:
      '实现 solve(ssthresh, rounds)：拥塞窗口 cwnd 初始为 1。每经过一个 RTT：若 cwnd < ssthresh 则 cwnd 翻倍（慢开始），否则 cwnd 加 1（拥塞避免）。返回经过 rounds 个 RTT 后，每轮结束时的 cwnd 组成的数组。',
    entry: 'solve',
    starter: STARTER,
    language: 'js',
    tests: [
      { name: 'ssthresh=8，6 个 RTT', args: [8, 6], expected: [2, 4, 8, 9, 10, 11] },
      { name: 'ssthresh=4，5 个 RTT', args: [4, 5], expected: [2, 4, 5, 6, 7] },
      { name: 'ssthresh=16，3 个 RTT', args: [16, 3], expected: [2, 4, 8] },
    ],
    hints: [
      '用 let cwnd = 1，循环 rounds 次。',
      '每轮：if (cwnd < ssthresh) cwnd *= 2; else cwnd += 1; 然后 series.push(cwnd)。',
      '注意判断发生在每轮开始/结束时点的先后，本题按“每轮结束更新后记录”。',
    ],
  },
  quiz: [
    {
      id: 'q1',
      stem: 'TCP 慢开始阶段拥塞窗口如何增长？',
      options: ['每个 RTT 加 1（线性）', '每个 RTT 翻倍（指数）', '保持不变', '每个 RTT 减半'],
      answer: 1,
      explain: '慢开始每经过一个 RTT 拥塞窗口翻倍，呈指数增长。',
      syllabusId: 'C-CN-05-08',
    },
    {
      id: 'q2',
      stem: '慢开始门限 ssthresh 的作用是？',
      options: ['决定初始窗口', '划分慢开始与拥塞避免的切换点', '决定最大窗口为 0', '决定重传超时'],
      answer: 1,
      explain: '当 cwnd 达到 ssthresh 后，从慢开始转为拥塞避免。',
      syllabusId: 'C-CN-05-08',
    },
  ],
};