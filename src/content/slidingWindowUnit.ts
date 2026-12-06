import type { UnitContent } from './types';

const STARTER = `// 滑动窗口大小约束：k 为序号位数，序号空间为 2^k。
// protocol 为 'gbn' 或 'sr'（不区分大小写）。
// GBN 的发送窗口最大为 2^k - 1；SR 的发送/接收窗口最大为 2^(k-1)。
// 其他协议返回 0。
function solve(protocol, k) {
  // TODO: 根据协议与序号空间计算最大窗口大小
  return 0;
}
`;

export const slidingWindowUnit: UnitContent = {
  id: 'cn-sliding-window-limit',
  title: '滑动窗口机制与窗口大小约束',
  course: '计算机网络',
  chapter: '数据链路层',
  level: 'advanced',
  summary:
    '滑动窗口用于流量控制与可靠传输：发送方维持发送窗口，接收方维持接收窗口。序号只有 k 位时，序号空间为 2^k。后退 N 帧（GBN）发送窗口最大为 2^k-1，选择重传（SR）发送与接收窗口最大均为 2^(k-1)。窗口超过上限会导致新旧帧序号混淆。',
  syllabus: [
    {
      syllabusId: 'C-CN-03-11',
      text: '滑动窗口机制与窗口大小约束',
    },
  ],
  explain: {
    paragraphs: [
      '滑动窗口机制允许发送方在收到确认前连续发送多个帧，从而提高信道利用率。发送窗口内的帧是“已发送但未收到确认”的候选帧；接收窗口内的帧是“允许接收”的序号范围。随着确认到达，窗口向前滑动。',
      '序号字段只有 k 位，因此序号在 0 到 2^k-1 之间循环使用。窗口大小必须小于序号空间，否则发送方可能把旧帧误认为新帧，接收方也无法区分重复帧。不同协议对窗口上限的约束不同：停止-等待是窗口为 1 的特例。',
      '后退 N 帧（GBN）的接收窗口为 1，接收方只按序接收。若发送窗口为 W，则必须满足 W ≤ 2^k - 1。例如 k=3 时序号 0..7，发送窗口最多 7。若取 W=8，发送方发完 0..7 后收到 0 号确认，窗口滑动后新帧仍编号 0，接收方无法判断这是新帧还是重传的旧帧。',
      '选择重传（SR）的接收方可缓存乱序帧，发送窗口与接收窗口通常取相同大小 W，必须满足 W ≤ 2^(k-1)。例如 k=3 时窗口最多 4。若超过一半序号空间，发送窗口与接收窗口在序号空间上会重叠，接收方可能把重传旧帧误判为新帧，破坏可靠性。',
      '记忆与推导：GBN 接收窗口为 1，所以发送窗口最多为序号空间减 1；SR 收发窗口各占一半序号空间，所以每边最多 2^(k-1)。考试常给出 k 求最大窗口，或给出窗口求最小序号位数；也可能结合信道利用率、帧序号回绕、累计确认与超时重传一起考查。',
    ],
    points: [
      '序号 k 位，序号空间为 2^k，序号循环使用。',
      'GBN 接收窗口为 1，发送窗口最大 2^k - 1。',
      'SR 收发窗口相等，最大均为 2^(k-1)。',
      '窗口超过上限会造成新旧帧序号混淆。',
      '停止-等待协议可看作窗口大小为 1 的特例。',
    ],
  },
  viz: 'array',
  vizData: {
    cells: [0, 1, 2, 3, 4, 5, 6, 7],
    steps: [
      { text: 'k=3，序号空间 0..7，共 8 个序号。', cells: [0, 1, 2, 3, 4, 5, 6, 7], highlight: [0, 1, 2, 3, 4, 5, 6, 7] },
      { text: 'GBN 发送窗口最大 2^3-1=7，图中高亮前 7 个序号。', cells: [0, 1, 2, 3, 4, 5, 6, 7], highlight: [0, 1, 2, 3, 4, 5, 6] },
      { text: 'GBN 接收窗口为 1，只期待按序到达的帧。', cells: [0, 1, 2, 3, 4, 5, 6, 7], highlight: [0] },
      { text: 'SR 发送窗口最大 2^(3-1)=4，收发窗口各占一半序号空间。', cells: [0, 1, 2, 3, 4, 5, 6, 7], highlight: [0, 1, 2, 3] },
      { text: '若 SR 窗口取 5，则超过 4 的上限，可能发生序号混淆。', cells: [0, 1, 2, 3, 4, 5, 6, 7], highlight: [0, 1, 2, 3, 4] },
    ],
  },
  exercise: {
    kind: 'function',
    id: 'cn-sliding-window-limit-01',
    title: '计算 GBN 与 SR 的最大窗口',
    statement:
      "实现 solve(protocol, k)：k 为序号位数，序号空间为 2^k；protocol 取值 'gbn' 或 'sr'（不区分大小写）。返回该协议允许的最大窗口大小：GBN 为 2^k - 1，SR 为 2^(k-1)。其他 protocol 返回 0。",
    entry: 'solve',
    starter: STARTER,
    language: 'js',
    tests: [
      { name: 'GBN k=1', args: ['gbn', 1], expected: 1 },
      { name: 'GBN k=3', args: ['gbn', 3], expected: 7 },
      { name: 'GBN k=4', args: ['gbn', 4], expected: 15 },
      { name: 'GBN k=8', args: ['gbn', 8], expected: 255 },
      { name: 'SR k=1', args: ['sr', 1], expected: 1 },
      { name: 'SR k=3', args: ['sr', 3], expected: 4 },
      { name: 'SR k=4', args: ['sr', 4], expected: 8 },
      { name: 'SR k=8', args: ['sr', 8], expected: 128 },
      { name: '协议大小写不敏感', args: ['GBN', 3], expected: 7 },
      { name: '未知协议', args: ['stop-and-wait', 3], expected: 0 },
    ],
    hints: [
      '序号空间是 Math.pow(2, k)。',
      'GBN 返回序号空间减 1；SR 返回序号空间的一半。',
      '用 protocol.toLowerCase() 统一大小写再判断。',
      '其他协议按约定返回 0。',
    ],
  },
  quiz: [
    {
      id: 'q1',
      stem: '序号位数 k=4 时，后退 N 帧协议的发送窗口最大为？',
      options: ['4', '8', '15', '16'],
      answer: 2,
      explain: 'GBN 发送窗口最大为 2^k-1 = 16-1 = 15。',
      syllabusId: 'C-CN-03-11',
    },
    {
      id: 'q2',
      stem: '序号位数 k=4 时，选择重传协议的发送窗口最大为？',
      options: ['4', '8', '15', '16'],
      answer: 1,
      explain: 'SR 发送与接收窗口最大均为 2^(k-1) = 2^3 = 8。',
      syllabusId: 'C-CN-03-11',
    },
    {
      id: 'q3',
      stem: '滑动窗口大小必须受序号空间限制的根本原因是？',
      options: ['窗口越大硬件越贵', '避免新旧帧序号混淆', '接收方缓存无限', '序号位数必须为偶数'],
      answer: 1,
      explain: '序号循环使用，若窗口过大，旧帧与新帧可能具有相同序号，接收方无法区分，可靠性被破坏。',
      syllabusId: 'C-CN-03-11',
    },
  ],
};