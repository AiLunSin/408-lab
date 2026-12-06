import type { UnitContent } from './types';

const STARTER = `// samples：按时间顺序收到的 RTT 样本（毫秒）。
// 按 RFC 6298 的加权平均公式估计，返回最终 RTO 四舍五入后的整数。
function solve(samples) {
  // TODO: 维护 SRTT 与 RTTVAR，按 α=1/8、β=1/4 迭代更新
  return -1;
}
`;

export const cnRttEstimateUnit: UnitContent = {
  id: 'cn-rtt-estimate',
  title: 'TCP 超时重传时间 RTT 估计',
  course: '计算机网络',
  chapter: '传输层',
  level: 'advanced',
  summary:
    'TCP 的超时重传时间 RTO 不能固定，需要根据往返时延 RTT 的测量值动态估计。经典做法维护平滑 RTT（SRTT）与偏差（RTTVAR）：首样本 SRTT=R1、RTTVAR=R1/2；之后按 α=1/8、β=1/4 加权更新，最终 RTO = SRTT + 4·RTTVAR。重传报文因无法确定对应哪次发送而不参与估计，即 Karn 算法。',
  syllabus: [
    {
      syllabusId: 'C-CN-05-10',
      text: 'TCP 超时重传时间 RTT 估计（加权平均）',
    },
  ],
  explain: {
    paragraphs: [
      'TCP 每发送一个报文段就启动重传计时器，超时未收到确认就重传。超时时间 RTO 若设得过小，会产生不必要的重传；设得过大，则丢包后响应迟缓。由于网络时延不断变化，RTO 必须基于 RTT 测量值动态估计。',
      '常用的加权平均估计维护两个量：平滑往返时间 SRTT 与往返时间偏差 RTTVAR。收到第一个样本 R1 时，令 SRTT=R1、RTTVAR=R1/2。此后每收到一个新样本 R′，先计算偏差 dev=|SRTT-R′|（使用更新前的 SRTT），再更新 RTTVAR=(1-β)·RTTVAR + β·dev、SRTT=(1-α)·SRTT + α·R′，其中 α=1/8、β=1/4。',
      '最终的 RTO = SRTT + 4·RTTVAR。SRTT 反映平均往返时延，RTTVAR 反映时延波动；偏差越大，RTO 就越大，从而对网络抖动更宽容。α=1/8 意味着新样本只占 1/8 权重，历史值占 7/8，使估计平滑；β=1/4 使偏差估计对新波动更敏感。',
      'Karn 算法指出：报文段重传时，收到的确认无法判断是对哪一次发送的确认，因此该 RTT 样本不可靠，不应参与 RTO 估计。结合重传样本剔除与上述加权平均，TCP 能在时延变化与网络抖动之间取得平衡。不同教材在 RTTVAR 更新时使用新 SRTT 还是旧 SRTT 略有差异，本题以题目给出的公式为准。',
    ],
    points: [
      'RTO 需动态估计，过小导致多余重传，过大导致响应迟缓。',
      '首样本：SRTT=R1，RTTVAR=R1/2，RTO=SRTT+4·RTTVAR。',
      '后续：RTTVAR=(1-β)RTTVAR+β|SRTT-R′|，SRTT=(1-α)SRTT+αR′。',
      'α=1/8、β=1/4；最终 RTO=SRTT+4·RTTVAR。',
      'Karn 算法：重传报文的 RTT 样本不参与估计。',
    ],
  },
  viz: 'array',
  vizData: {
    cells: [100, 120, 80],
    steps: [
      {
        text: '首样本 100ms：SRTT=100，RTTVAR=50，RTO=100+4×50=300。',
        cells: [100],
        highlight: [0],
      },
      {
        text: '新样本 120ms：dev=|100-120|=20，RTTVAR=0.75×50+0.25×20=42.5。',
        cells: [100, 120],
        highlight: [1],
      },
      {
        text: 'SRTT=0.875×100+0.125×120=102.5，RTO=102.5+4×42.5=272.5≈273。',
        cells: [100, 120],
        highlight: [0, 1],
      },
      {
        text: '新样本 80ms：dev=|102.5-80|=22.5，更新后 RTO≈250。',
        cells: [100, 120, 80],
        highlight: [2],
      },
    ],
  },
  exercise: {
    kind: 'function',
    id: 'cn-rtt-estimate-01',
    title: '按加权平均公式估计 RTO',
    statement:
      '实现 solve(samples)。samples 是按时间顺序到达的 RTT 样本（毫秒）。按以下规则估计并返回最终 RTO 的四舍五入整数：首样本 R1 时 SRTT=R1、RTTVAR=R1/2；之后每来一个样本 R′，先算 dev=|SRTT-R′|（用更新前的 SRTT），再令 RTTVAR=(1-β)·RTTVAR+β·dev、SRTT=(1-α)·SRTT+α·R′，其中 α=1/8、β=1/4；最终 RTO=SRTT+4·RTTVAR。samples 为空时返回 0。',
    entry: 'solve',
    starter: STARTER,
    language: 'js',
    tests: [
      {
        name: '仅一个样本',
        args: [[100]],
        expected: 300,
      },
      {
        name: '两个样本、RTT 增大',
        args: [[100, 120]],
        expected: 273,
      },
      {
        name: '三个样本、先增后减',
        args: [[100, 120, 80]],
        expected: 250,
      },
      {
        name: '两个相同样本',
        args: [[100, 100]],
        expected: 250,
      },
      {
        name: '三个相同样本',
        args: [[50, 50, 50]],
        expected: 106,
      },
      {
        name: 'RTT 大幅下降',
        args: [[200, 100]],
        expected: 588,
      },
      {
        name: '单样本 30ms',
        args: [[30]],
        expected: 90,
      },
      {
        name: '空样本',
        args: [[]],
        expected: 0,
      },
      {
        name: '两个相同大样本',
        args: [[150, 150]],
        expected: 375,
      },
    ],
    hints: [
      '首样本比较特殊：SRTT=样本值，RTTVAR=样本值/2。',
      '后续样本先算 dev=|旧 SRTT-新样本|，再更新 RTTVAR 与 SRTT。',
      '最终用 Math.round(SRTT + 4*RTTVAR) 返回整数。',
    ],
  },
  quiz: [
    {
      id: 'cn-rtt-estimate-q1',
      stem: 'TCP 的超时重传时间 RTO 通常由什么计算？',
      options: [
        '平滑 RTT（SRTT）加 4 倍 RTT 偏差',
        '仅由最后一次 RTT 决定',
        '固定为 1 秒',
        '由接收窗口大小决定',
      ],
      answer: 0,
      explain:
        'RTO = SRTT + 4·RTTVAR，SRTT 与 RTTVAR 都通过加权平均动态更新，以兼顾时延变化与网络抖动。',
      syllabusId: 'C-CN-05-10',
    },
    {
      id: 'cn-rtt-estimate-q2',
      stem: '在 RTT 加权平均中，α = 1/8 表示？',
      options: [
        '新 SRTT 中旧值占 7/8、新样本占 1/8',
        '新旧样本各占一半',
        '新样本占 7/8',
        '旧值全部丢弃',
      ],
      answer: 0,
      explain:
        'SRTT=(1-α)·SRTT+α·R′，α=1/8 时新样本只占 1/8 权重，历史值占 7/8，使估计更平滑。',
      syllabusId: 'C-CN-05-10',
    },
    {
      id: 'cn-rtt-estimate-q3',
      stem: 'Karn 算法的核心思想是？',
      options: [
        '重传报文的 RTT 样本不参与 RTO 估计',
        '每次重传都重新采样并更新 RTO',
        '用最大 RTT 作为 RTO',
        '忽略所有正常样本',
      ],
      answer: 0,
      explain:
        '报文重传时收到的确认无法确定对应哪次发送，样本不可靠，因此 Karn 算法规定重传样本不参与 RTT 估计。',
      syllabusId: 'C-CN-05-10',
    },
  ],
};