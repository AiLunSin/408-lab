import type { UnitContent } from './types';

const STARTER = `// 差错控制方式归类：
//   0 = 检错重发（ARQ）：只检错，出错则请求重发，需要反馈信道
//   1 = 前向纠错（FEC）：发送冗余纠错码，接收端直接纠错，无需反馈
// solve(items)：items 为差错控制特征标识数组，返回同长度类别编号数组。
function solve(items) {
  // TODO: 按特征标识归类为 0/1
  return items.map(() => -1);
}
`;

export const cnErrorControlUnit: UnitContent = {
  id: 'cn-error-control',
  title: '差错控制概述：检错与纠错',
  course: '计算机网络',
  chapter: '数据链路层',
  level: 'basic',
  summary:
    '差错控制旨在应对信号在传输中因噪声导致的比特差错，主要有两类方法：检错重发（ARQ）与前向纠错（FEC）。检错重发只能发现错误，需借助反馈信道请求发送方重发，适用于可靠性要求高、可容忍重传时延的场合；前向纠错通过发送冗余纠错码，接收端可自行纠正错误，无需反馈信道，适用于实时性要求高或单向链路（如卫星通信）的场合。',
  syllabus: [
    {
      syllabusId: 'C-CN-03-03',
      text: '差错控制概述：检错与纠错',
    },
  ],
  explain: {
    paragraphs: [
      '数据在信道上传输时，由于噪声干扰，接收到的比特可能与发送的不一致，产生比特差错。差错控制的目标就是发现甚至纠正这些差错，保证数据的可靠传输。',
      '检错重发（ARQ，Automatic Repeat reQuest）又称自动重传请求：发送方对数据进行编码使接收方能够检测出错误，接收方一旦发现错误就通过反馈信道请求重发，直到正确接收。它只能“检错”，纠错靠“重发”实现。',
      'ARQ 需要反向（反馈）信道，并会引入重传时延。常见形式有停等 ARQ、后退 N 帧 ARQ（GBN）、选择重传 ARQ（SR）。它适用于可靠性要求高、能容忍一定时延的场景。',
      '前向纠错（FEC，Forward Error Correction）通过发送带有足够冗余的纠错码（如海明码），使接收方能够自行检测并纠正一定数量的错误，不需要反馈信道，也没有重传时延。',
      'FEC 适用于实时性要求高、或不便建立反馈信道的场合（如卫星单向广播、深空通信）。其代价是需要更多冗余、编码开销较大。选择 ARQ 还是 FEC，本质是在“是否需要反馈/重传”与“冗余开销、实时性”之间权衡。',
    ],
    points: [
      '差错控制应对噪声导致的比特差错，分为检错与纠错两类。',
      '检错重发 ARQ：只检错，出错请求重发，需要反馈信道与重传时延。',
      'ARQ 形式：停等、后退 N 帧（GBN）、选择重传（SR）。',
      '前向纠错 FEC：发送冗余纠错码，接收端自行纠错，无需反馈。',
      'FEC 适合实时或单向链路（如卫星），代价是冗余开销较大。',
    ],
  },
  viz: 'array',
  vizData: {
    cells: [0, 1],
    steps: [
      {
        text: '检错重发记 0，前向纠错记 1。',
        cells: [0, 1],
        highlight: [0, 1],
      },
      {
        text: 'ARQ 只检错，需反馈信道请求重发，记 0。',
        cells: [0, 1],
        highlight: [0],
      },
      {
        text: 'FEC 用冗余纠错码在接收端直接纠错，无需反馈，记 1。',
        cells: [0, 1],
        highlight: [1],
      },
      {
        text: '卫星单向链路、实时场合宜用 FEC(1)；可靠但可容忍时延宜用 ARQ(0)。',
        cells: [0, 1],
        highlight: [0, 1],
      },
    ],
  },
  exercise: {
    kind: 'function',
    id: 'cn-error-control-01',
    title: '差错控制方式归类',
    statement:
      '实现 solve(items)。items 是差错控制特征标识数组，请返回同长度的类别编号数组：' +
      '0 = 检错重发（ARQ），1 = 前向纠错（FEC）。' +
      'ARQ 标识：arq、feedback、retransmit、detect_only、ack_nak。' +
      'FEC 标识：fec、no_feedback、forward_correct、redundant_code、real_time。' +
      "例如 solve(['arq','fec']) 返回 [0,1]。",
    entry: 'solve',
    starter: STARTER,
    language: 'js',
    tests: [
      { name: 'arq 与 fec', args: [['arq', 'fec']], expected: [0, 1] },
      { name: '反馈与无反馈', args: [['feedback', 'no_feedback']], expected: [0, 1] },
      { name: '重发与实时', args: [['retransmit', 'real_time']], expected: [0, 1] },
      { name: '只检错与冗余码', args: [['detect_only', 'redundant_code']], expected: [0, 1] },
      { name: 'ack_nak 与 forward_correct', args: [['ack_nak', 'forward_correct']], expected: [0, 1] },
      { name: 'fec 与 arq', args: [['fec', 'arq']], expected: [1, 0] },
      { name: '三项混合', args: [['arq', 'no_feedback', 'retransmit']], expected: [0, 1, 0] },
      { name: '实时与反馈', args: [['real_time', 'feedback']], expected: [1, 0] },
      { name: '冗余码与重发', args: [['redundant_code', 'retransmit']], expected: [1, 0] },
    ],
    hints: [
      '需要反馈、出错重发的归检错重发 ARQ，记 0。',
      '无需反馈、靠冗余纠错码直接纠错的归前向纠错 FEC，记 1。',
      '“实时”“无反馈”多指向 FEC；“重传”“ack/nak”多指向 ARQ。',
    ],
  },
  quiz: [
    {
      id: 'cn-error-control-q1',
      stem: '检错重发（ARQ）纠错所依赖的手段是？',
      options: [
        '接收端利用冗余码直接纠正错误',
        '通过反馈信道请求发送方重发',
        '丢弃出错数据不再处理',
        '提高发送功率消除噪声',
      ],
      answer: 1,
      explain: 'ARQ 只能检测错误，发现错误后通过反馈信道请求发送方重发，纠错依靠“重发”实现。',
      syllabusId: 'C-CN-03-03',
    },
    {
      id: 'cn-error-control-q2',
      stem: '下列场景中最适合采用前向纠错（FEC）的是？',
      options: [
        '可容忍重传时延的可靠文件传输',
        '需要反馈信道的交互式通信',
        '实时性要求高且反馈不便的卫星单向广播',
        '局域网内的网页浏览',
      ],
      answer: 2,
      explain: 'FEC 无需反馈、无重传时延，适合实时性高或反馈不便的场合，如卫星单向广播、深空通信。',
      syllabusId: 'C-CN-03-03',
    },
    {
      id: 'cn-error-control-q3',
      stem: '关于 ARQ 与 FEC 的比较，正确的是？',
      options: [
        'ARQ 不需要反馈信道',
        'FEC 需要通过重传来纠错',
        'ARQ 需要反馈信道并可能引入重传时延',
        'FEC 的冗余开销一定小于 ARQ',
      ],
      answer: 2,
      explain: 'ARQ 需反馈信道请求重发，会引入重传时延；FEC 靠冗余纠错码在接收端直接纠错、无需反馈，但冗余开销较大。',
      syllabusId: 'C-CN-03-03',
    },
  ],
};