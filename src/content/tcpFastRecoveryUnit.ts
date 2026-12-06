import type { UnitContent } from './types';

const STARTER = `// TCP 快重传与快恢复（简化口径）。
// dupAcks 为连续收到的重复 ACK 个数，cwnd 为当前拥塞窗口，ssthresh 为当前慢开始门限（单位：MSS）。
// 当 dupAcks >= 3 时触发快重传并进入快恢复：
//   newSsthresh = max(1, floor(cwnd / 2))；newCwnd = newSsthresh；retransmit = 1。
// 否则窗口不变，retransmit = 0。
// 返回 [newCwnd, newSsthresh, retransmit]。
function solve(dupAcks, cwnd, ssthresh) {
  // TODO: 3 个重复 ACK 是触发快重传的门槛
  return [cwnd, ssthresh, 0];
}
`;

export const tcpFastRecoveryUnit: UnitContent = {
  id: 'cn-tcp-fast-recovery',
  title: 'TCP 快重传与快恢复',
  course: '计算机网络',
  chapter: '传输层',
  level: 'advanced',
  summary:
    '发送方连续收到 3 个重复 ACK 时，判定报文段丢失并立即重传，称为快重传，不必等待超时定时器。随后进入快恢复：把 ssthresh 设为当前 cwnd 的一半，cwnd 设为 ssthresh，直接进入拥塞避免，而不是像超时那样把 cwnd 降为 1 重新慢开始。',
  syllabus: [
    {
      syllabusId: 'C-CN-05-09',
      text: 'TCP 快重传与快恢复',
    },
  ],
  explain: {
    paragraphs: [
      'TCP 通过确认与重传保证可靠传输，但重传时机的选择直接影响效率。超时重传必须等定时器到期，往往等待时间较长；快重传则利用重复 ACK 尽早发现丢包：当发送方连续收到 3 个重复 ACK 时，说明某个报文段很可能已经丢失，于是立即重传该报文段，而不必等超时。',
      '为什么是 3 个重复 ACK？如果只是报文段乱序到达，接收方可能短暂地重复确认，但随后会收到缺失的报文段。连续 3 个重复 ACK 已足以较可靠地判定丢包，同时避免因个别乱序而误重传。这个门槛是快重传与普通重复 ACK 的分界。',
      '快重传之后进入快恢复。收到第 3 个重复 ACK 时，发送方把慢开始门限 ssthresh 调整为当前拥塞窗口 cwnd 的一半（至少为 1），并把 cwnd 也设为该 ssthresh 值。随后不再从 cwnd = 1 慢开始，而是从 ssthresh 继续拥塞避免，使窗口线性增长。',
      '与超时重传对比：超时发生时，发送方认为网络拥塞严重，把 ssthresh 设为 cwnd 的一半、cwnd 降为 1，重新进入慢开始；快重传只收到重复 ACK，说明网络还能传递 ACK，拥塞没那么严重，所以只把窗口减半，不回到 1。这正是“快恢复”名称的含义。',
      '需要留意教材与实现的口径差异：有的实现把快恢复后的 cwnd 设为 ssthresh + 3（每收到一个重复 ACK 窗口加 1），也有简化写法直接把 cwnd 设为 ssthresh。本单元统一采用简化口径：cwnd = ssthresh = max(1, floor(原 cwnd / 2))，整数向下取整。考试答题时按题目给定口径计算。',
    ],
    points: [
      '连续收到 3 个重复 ACK 触发快重传，立即重传丢失报文段。',
      '快重传不需要等待超时定时器，能更早恢复。',
      '快恢复：ssthresh = max(1, floor(cwnd/2))，cwnd = ssthresh。',
      '快恢复后进入拥塞避免，不回 cwnd = 1，区别于超时重传。',
      '部分教材取 cwnd = ssthresh + 3，需按题目口径计算。',
    ],
  },
  viz: 'array',
  vizData: {
    cells: [8, 6, 0],
    steps: [
      {
        text: '初始 cwnd = 8 MSS、ssthresh = 6 MSS，尚未收到重复 ACK。',
        cells: [8, 6, 0],
        highlight: [0, 1],
      },
      {
        text: '连续收到第 1、2 个重复 ACK，未达到 3 个，窗口不变。',
        cells: [8, 6, 2],
        highlight: [2],
      },
      {
        text: '收到第 3 个重复 ACK，触发快重传；快恢复令 ssthresh = max(1, floor(8/2)) = 4。',
        cells: [8, 4, 3],
        highlight: [1, 2],
      },
      {
        text: 'cwnd 设为 4，进入拥塞避免线性增长，而不是回到 1 慢开始。',
        cells: [4, 4, 3],
        highlight: [0],
      },
    ],
  },
  exercise: {
    kind: 'function',
    id: 'cn-tcp-fast-recovery-01',
    title: '模拟快重传与快恢复的窗口调整',
    statement:
      '实现 solve(dupAcks, cwnd, ssthresh)：dupAcks 为连续收到的重复 ACK 个数，cwnd 为当前拥塞窗口，ssthresh 为当前慢开始门限（单位均为 MSS）。当 dupAcks >= 3 时触发快重传并进入快恢复：newSsthresh = max(1, floor(cwnd / 2))，newCwnd = newSsthresh，retransmit = 1；否则窗口不变，retransmit = 0。返回 [newCwnd, newSsthresh, retransmit]。',
    entry: 'solve',
    starter: STARTER,
    language: 'js',
    tests: [
      {
        name: '恰好 3 个重复 ACK',
        args: [3, 8, 6],
        expected: [4, 4, 1],
      },
      {
        name: '2 个重复 ACK 不触发',
        args: [2, 8, 6],
        expected: [8, 6, 0],
      },
      {
        name: '5 个重复 ACK 与奇数窗口',
        args: [5, 9, 4],
        expected: [4, 4, 1],
      },
      {
        name: '窗口为 1 时下限保护',
        args: [4, 1, 2],
        expected: [1, 1, 1],
      },
      {
        name: '无重复 ACK',
        args: [0, 16, 8],
        expected: [16, 8, 0],
      },
    ],
    hints: [
      '触发条件是 dupAcks >= 3，不是 > 3。',
      'newSsthresh = Math.max(1, Math.floor(cwnd / 2))，窗口为 1 时也不能降到 0。',
      '触发时 newCwnd 与 newSsthresh 相等，retransmit 返回 1。',
      '未触发时原样返回 [cwnd, ssthresh, 0]。',
    ],
  },
  quiz: [
    {
      id: 'cn-tcp-fast-recovery-q1',
      stem: 'TCP 发送方连续收到几个重复 ACK 时会触发快重传？',
      options: ['1 个', '2 个', '3 个', '4 个'],
      answer: 2,
      explain:
        '连续收到 3 个重复 ACK 时，发送方判定报文段丢失并立即重传，这就是快重传的触发门槛。',
      syllabusId: 'C-CN-05-09',
    },
    {
      id: 'cn-tcp-fast-recovery-q2',
      stem: '按本单元口径，快恢复后发送方的拥塞窗口 cwnd 将被设为？',
      options: [
        '1 MSS，重新慢开始',
        '原 cwnd 的一半（即新的 ssthresh）',
        '原 cwnd 的两倍',
        '保持不变',
      ],
      answer: 1,
      explain:
        '快恢复把 ssthresh 设为原 cwnd 的一半，并把 cwnd 设为该 ssthresh，之后进入拥塞避免，不回到 1。',
      syllabusId: 'C-CN-05-09',
    },
    {
      id: 'cn-tcp-fast-recovery-q3',
      stem: '快重传相比超时重传的主要优势是？',
      options: [
        '不需要任何确认机制',
        '能更早发现丢包并重传，避免长时间等待超时定时器',
        '可以完全不进行拥塞控制',
        '把拥塞窗口直接设为无穷大',
      ],
      answer: 1,
      explain:
        '快重传利用重复 ACK 提前判定丢包并立即重传，无需等待超时定时器到期，从而缩短恢复时间。',
      syllabusId: 'C-CN-05-09',
    },
  ],
};