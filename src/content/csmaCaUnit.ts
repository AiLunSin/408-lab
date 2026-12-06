import type { UnitContent } from './types';

const STARTER = `// CSMA/CA 的 DCF 接入过程：
// cw 为当前竞争窗口大小，k 为在 [0, cw-1] 中随机选出的退避槽数，
// slotTime 为每个时隙长度（μs），difs 为 DIFS 时长（μs）。
// 返回 [退避等待时间, 从开始监听到可以发送的总接入延迟]。
function solve(cw, k, slotTime, difs) {
  // TODO: 退避时间 = k × slotTime，接入延迟 = DIFS + 退避时间
  return [0, 0];
}
`;

export const csmaCaUnit: UnitContent = {
  id: 'cn-csma-ca',
  title: 'CSMA/CA 载波监听多路访问/冲突避免',
  course: '计算机网络',
  chapter: '数据链路层',
  level: 'basic',
  summary:
    '无线局域网不能像以太网那样边发边检测冲突，因此采用 CSMA/CA：先监听信道，空闲并等待 DIFS 后进入随机退避，退避计数减到 0 才发送，接收方正确收到后经 SIFS 返回 ACK；必要时用 RTS/CTS 解决隐藏终端问题，冲突时按二进制指数退避扩大窗口。',
  syllabus: [
    {
      syllabusId: 'C-CN-03-14',
      text: 'CSMA/CA 载波监听多路访问/冲突避免',
    },
  ],
  explain: {
    paragraphs: [
      'CSMA/CA 是无线局域网（如 802.11）使用的介质访问控制方式。它的基本思想是“先听后说、尽量避免冲突”：站点在发送前先监听信道，如果信道空闲并且持续空闲一个 DIFS（分布式协调功能帧间间隔）时间，才进入退避过程。',
      '退避过程是 CSMA/CA 的核心：站点在当前竞争窗口 [0, CW−1] 中随机选取一个整数 k 作为退避槽数，每经过一个空闲时隙 k 减 1；如果期间检测到信道忙，就暂停计数，等信道再次空闲 DIFS 后继续。当 k 减到 0 时，站点立即发送。',
      '接收方正确收到帧后，等待一个 SIFS（短帧间间隔）再返回 ACK 确认。SIFS 比 DIFS 短，保证 ACK 能优先于其他站点的数据帧发出，避免确认被抢占。若发送方在规定时间内没有收到 ACK，就认为发生冲突，把竞争窗口加倍（二进制指数退避）后重新退避。',
      '为什么是“冲突避免”而不是像以太网那样“冲突检测”？因为无线设备在发送时无法同时可靠地监听信道，发送信号会淹没接收信号，难以判断是否发生冲突。因此 CSMA/CA 通过随机退避和确认机制尽量降低冲突概率。',
      '隐藏终端问题指两个站点彼此听不到对方却都能与同一个 AP 通信，可能同时发送造成冲突。802.11 可选使用 RTS/CTS 握手：发送方先发 RTS，AP 回 CTS，其他听到 CTS 的站点推迟发送，从而缓解隐藏终端问题。',
    ],
    points: [
      'CSMA/CA 用于无线局域网，采用冲突避免而非冲突检测。',
      '信道空闲需等待 DIFS，再进入随机退避。',
      '退避时间 = 随机槽数 k × 时隙长度。',
      '接收方经 SIFS 返回 ACK；超时未收到则窗口加倍重试。',
      'RTS/CTS 用于缓解隐藏终端问题。',
    ],
  },
  viz: 'array',
  vizData: {
    cells: [16, 5, 9, 34],
    steps: [
      {
        text: '竞争窗口 CW = 16，随机退避槽数 k = 5，时隙 slotTime = 9μs，DIFS = 34μs。',
        cells: [16, 5, 9, 34],
        highlight: [0, 1, 2, 3],
      },
      {
        text: '退避等待时间 = k × slotTime = 5 × 9 = 45μs。',
        cells: [16, 5, 9, 34],
        highlight: [1, 2],
      },
      {
        text: '从开始监听到可以发送的总接入延迟 = DIFS + 退避时间 = 34 + 45 = 79μs。',
        cells: [16, 5, 9, 34],
        highlight: [1, 2, 3],
      },
      {
        text: '若 k = 0，则无需退避等待，接入延迟就等于 DIFS = 34μs。',
        cells: [16, 0, 9, 34],
        highlight: [1, 3],
      },
      {
        text: '每个空闲时隙 k 减 1，减到 0 立即发送；期间信道变忙则暂停计数。',
        cells: [16, 0, 9, 34],
        highlight: [1],
      },
    ],
  },
  exercise: {
    kind: 'function',
    id: 'cn-csma-ca-01',
    title: '计算 CSMA/CA 的退避与接入延迟',
    statement:
      '实现 solve(cw, k, slotTime, difs)。cw 为当前竞争窗口大小，k 为在 [0, cw−1] 中随机选出的退避槽数，slotTime 为每个时隙长度（μs），difs 为 DIFS 时长（μs）。返回 [退避等待时间, 从开始监听到可以发送的总接入延迟]，其中退避等待时间 = k × slotTime，总接入延迟 = difs + 退避等待时间。',
    entry: 'solve',
    starter: STARTER,
    language: 'js',
    tests: [
      { name: '典型退避 5 个时隙', args: [16, 5, 9, 34], expected: [45, 79] },
      { name: '退避槽为 0 时只等待 DIFS', args: [16, 0, 9, 34], expected: [0, 34] },
      { name: '窗口 8、时隙 20μs', args: [8, 7, 20, 28], expected: [140, 168] },
      { name: '最大退避槽 31', args: [32, 31, 9, 34], expected: [279, 313] },
      { name: 'DIFS 为 0 的简化场景', args: [4, 2, 10, 0], expected: [20, 20] },
      { name: '退避槽 15、时隙 9μs', args: [16, 15, 9, 34], expected: [135, 169] },
    ],
    hints: [
      '退避等待时间 = 随机槽数 k 乘以时隙长度。',
      '总接入延迟还要加上等待信道空闲的 DIFS。',
      'k = 0 时不产生退避等待，但 DIFS 仍要等待。',
    ],
  },
  quiz: [
    {
      id: 'cn-csma-ca-q1',
      stem: '无线局域网使用 CSMA/CA 而不是 CSMA/CD 的主要原因是？',
      options: [
        '无线信道带宽更高',
        '无线设备在发送时难以同时可靠地检测冲突',
        '无线网络中不会发生冲突',
        'CSMA/CA 不需要确认机制',
      ],
      answer: 1,
      explain: '无线设备发送时发送信号会淹没接收信号，无法像有线以太网那样边发边检测冲突，因此采用冲突避免。',
      syllabusId: 'C-CN-03-14',
    },
    {
      id: 'cn-csma-ca-q2',
      stem: '在 CSMA/CA 中，站点随机选择的退避槽数 k 满足？',
      options: [
        'k 恒等于竞争窗口大小 CW',
        'k ∈ [0, CW−1]',
        'k ∈ [1, CW]',
        'k 由接收方 ACK 指定',
      ],
      answer: 1,
      explain: '站点在 [0, CW−1] 中随机取整数作为退避槽数，每经过一个空闲时隙减 1，减到 0 时发送。',
      syllabusId: 'C-CN-03-14',
    },
    {
      id: 'cn-csma-ca-q3',
      stem: '在 802.11 中，SIFS 的作用是？',
      options: [
        '让数据帧之间随机退避',
        '使 ACK 等短帧能优先于普通数据帧发送',
        '扩大广播域',
        '替代 DIFS 进行载波监听',
      ],
      answer: 1,
      explain: 'SIFS 比 DIFS 短，接收方用 SIFS 间隔发送 ACK，可优先占用信道，避免确认帧被其他站点抢占。',
      syllabusId: 'C-CN-03-14',
    },
  ],
};