import type { UnitContent } from './types';

const STARTER = `// 总线概念与特性归类：
//   0 = 共享性  1 = 分时性  2 = 总线宽度  3 = 总线带宽/传输率
// solve(items)：items 为总线特征标识数组，返回同长度编号数组。
function solve(items) {
  // TODO: 按特征标识归类为 0~3
  return items.map(() => -1);
}
`;

export const coBusConceptUnit: UnitContent = {
  id: 'co-bus-concept',
  title: '总线的概念与特性：共享、分时、宽度与带宽',
  course: '计算机组成原理',
  chapter: '总线',
  level: 'basic',
  summary:
    '总线是连接多个部件、可被这些部件共享的公共信息传输线。它有三个关键特点：共享——多个部件挂在同一组传输线上；分时——同一时刻只允许一个部件向总线发送信息，其他部件只能接收；一次传输一个部件。总线规范通常从机械、电气、功能、时间（过程）四个方面描述。衡量总线性能的主要指标是总线宽度（数据线位数，决定一次并行传送的位数）和总线带宽（单位时间传输的数据量）。',
  syllabus: [
    {
      syllabusId: 'C-CO-06-01',
      text: '总线的概念与特性（共享、分时、宽度与带宽）',
    },
  ],
  explain: {
    paragraphs: [
      '总线（Bus）是计算机各部件之间传送信息的一组公共信号线，它可以被多个部件共享。采用总线结构可以减少连线数量、便于系统扩展，但也带来共享与冲突问题。',
      '总线最本质的特性是共享性：多个部件连接在同一组传输线上，共同使用这些线路传送地址、数据和控制信息。',
      '共享必然要求分时使用：同一时刻总线上只能有一个部件作为发送方，其他部件只能接收，否则信号会相互冲突；多个部件需要发送时必须按优先级或仲裁规则轮流使用总线。',
      '从规范角度看，总线特性可分为机械特性（插头插座形状、引脚排列）、电气特性（信号电平、传输方向）、功能特性（每根线的功能）和时间特性（信号时序与传输周期）。',
      '衡量总线性能的常用指标有两个：总线宽度，即数据线的位数，决定一次能并行传送多少位；总线带宽，即单位时间内总线上可传送的数据量，通常等于总线宽度乘以总线工作频率（再考虑每周期传送次数）。',
      '总线宽度越大，一次并行传输的位数越多；总线带宽越高，单位时间传输的数据量越大。两者相关但含义不同：宽度是“一次多少位”，带宽是“每秒多少字节”。',
    ],
    points: [
      '总线是多个部件共享的公共信息传输线。',
      '共享 → 必须分时：同一时刻只允许一个部件发送，其余接收。',
      '总线规范包括机械、电气、功能、时间（过程）四方面特性。',
      '总线宽度：数据线位数，决定一次并行传送的位数。',
      '总线带宽：单位时间传输的数据量，等于宽度 × 工作频率（考虑每周期传送次数）。',
    ],
  },
  viz: 'array',
  vizData: {
    cells: [0, 1, 2, 3],
    steps: [
      {
        text: '四类概念记 0~3：共享性、分时性、总线宽度、总线带宽。',
        cells: [0, 1, 2, 3],
        highlight: [0, 1, 2, 3],
      },
      {
        text: '多个部件挂在同一组线上 → 共享性，记 0。',
        cells: [0, 1, 2, 3],
        highlight: [0],
      },
      {
        text: '同一时刻只允许一个发送方 → 分时性，记 1。',
        cells: [0, 1, 2, 3],
        highlight: [1],
      },
      {
        text: '数据线位数决定一次并行传送位数 → 总线宽度，记 2。',
        cells: [0, 1, 2, 3],
        highlight: [2],
      },
      {
        text: '单位时间传输数据量（宽度 × 频率）→ 总线带宽，记 3。',
        cells: [0, 1, 2, 3],
        highlight: [3],
      },
    ],
  },
  exercise: {
    kind: 'function',
    id: 'co-bus-concept-01',
    title: '总线特性归类',
    statement:
      '实现 solve(items)。items 是总线特征标识数组，请返回同长度编号数组：' +
      '0 = 共享性，1 = 分时性，2 = 总线宽度，3 = 总线带宽/传输率。' +
      '共享性标识：shared_medium、multi_devices_on_bus、one_set_of_lines。' +
      '分时性标识：one_sender_at_a_time、time_multiplexed、take_turns。' +
      '宽度标识：width_bits、parallel_bits_per_transfer、data_line_count。' +
      '带宽标识：bandwidth_bps、bytes_per_second、transfer_rate。' +
      "例如 solve(['shared_medium','width_bits']) 返回 [0,2]。",
    entry: 'solve',
    starter: STARTER,
    language: 'js',
    tests: [
      { name: '共享与分时', args: [['shared_medium', 'one_sender_at_a_time']], expected: [0, 1] },
      { name: '宽度与带宽', args: [['width_bits', 'bandwidth_bps']], expected: [2, 3] },
      { name: '多设备与轮流使用', args: [['multi_devices_on_bus', 'take_turns']], expected: [0, 1] },
      { name: '并行位数与字节速率', args: [['parallel_bits_per_transfer', 'bytes_per_second']], expected: [2, 3] },
      { name: '同一组线与时间复用', args: [['one_set_of_lines', 'time_multiplexed']], expected: [0, 1] },
      { name: '数据线数与传输率', args: [['data_line_count', 'transfer_rate']], expected: [2, 3] },
      {
        name: '四类混合',
        args: [['shared_medium', 'one_sender_at_a_time', 'width_bits', 'bandwidth_bps']],
        expected: [0, 1, 2, 3],
      },
      { name: '反序混合', args: [['bandwidth_bps', 'width_bits', 'time_multiplexed', 'shared_medium']], expected: [3, 2, 1, 0] },
      { name: '宽带宽度组合', args: [['bytes_per_second', 'parallel_bits_per_transfer']], expected: [3, 2] },
    ],
    hints: [
      '多个部件共用一组线是共享性；同一时刻只允许一个发送方是分时性。',
      '“一次传送多少位”对应总线宽度；“每秒传送多少”对应总线带宽。',
      '总线带宽 = 总线宽度 × 总线工作频率（并考虑每个周期传送次数）。',
    ],
  },
  quiz: [
    {
      id: 'co-bus-concept-q1',
      stem: '总线最本质的特点是？',
      options: ['专用性强', '多个部件共享', '只能连接两个部件', '不需要分时'],
      answer: 1,
      explain: '总线是多个部件共享的一组公共信号线；正因为共享，才必须分时使用，同一时刻只允许一个部件发送。',
      syllabusId: 'C-CO-06-01',
    },
    {
      id: 'co-bus-concept-q2',
      stem: '总线宽度指的是？',
      options: ['总线的工作频率', '数据线的位数', '总线的长度', '地址线的条数'],
      answer: 1,
      explain: '总线宽度通常指数据线的位数，它决定一次能并行传送的位数。',
      syllabusId: 'C-CO-06-01',
    },
    {
      id: 'co-bus-concept-q3',
      stem: '已知总线宽度为 32 位、工作频率为 100 MHz，每个时钟周期传送一次数据，则总线带宽约为？',
      options: ['32 MB/s', '100 MB/s', '400 MB/s', '3200 MB/s'],
      answer: 2,
      explain: '32 位 = 4 字节，100 MHz 即每秒 100M 次，带宽 = 4 字节 × 100M/s = 400 MB/s。',
      syllabusId: 'C-CO-06-01',
    },
  ],
};