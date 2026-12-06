import type { UnitContent } from './types';

const STARTER = `// 总线事务周期计算：
//   'read' / 'write' 各占 1 个总线周期；
//   'burstN' 表示突发传送 N 个数据，占 1 个地址周期 + N 个数据周期。
// solve(ops)：ops 为事务标识数组，返回所需总线周期总数。
function solve(ops) {
  // TODO: 逐个事务累加总线周期
  return -1;
}
`;

export const coBusTransactionUnit: UnitContent = {
  id: 'co-bus-transaction',
  title: '总线事务与总线周期',
  course: '计算机组成原理',
  chapter: '总线',
  level: 'basic',
  summary:
    '总线事务是主设备与从设备之间一次完整的数据传送过程，通常由地址阶段和数据阶段组成。完成一次总线事务所需的时间称为总线周期。单个读事务或写事务一般各占 1 个总线周期；突发传送先送 1 个地址周期，再连续传送 N 个数据周期。理解总线周期有助于分析总线带宽与系统性能。',
  syllabus: [
    {
      syllabusId: 'C-CO-06-04',
      text: '总线事务与总线周期',
    },
  ],
  explain: {
    paragraphs: [
      '总线事务（bus transaction）是总线上一次完整的数据交换过程，包括主设备发出地址、从设备响应、数据在总线上传送等环节。一次总线事务通常划分为地址阶段和数据阶段。',
      '地址阶段由主设备给出要访问的从设备地址和操作类型；数据阶段完成实际的数据读出或写入。完成一次总线事务所占用的时间称为总线周期（bus cycle）。',
      '对于普通的单个读事务或写事务，地址与数据无法重叠，通常各占 1 个总线周期。若有多个独立事务，则需要逐个累加。',
      '突发传送（burst transfer）只发送一次首地址，随后连续传送多个数据。它占 1 个地址周期加上 N 个数据周期；相比 N 次独立事务，省去了重复的地址阶段，因而能提高总线利用率。',
      '计算总线周期总数时，关键是区分“事务个数”与“数据个数”：burstN 只算 1 次地址开销，但要计 N 个数据周期。这也是总线带宽分析中的常见考点。',
    ],
    points: [
      '总线事务是一次完整的数据传送过程，含地址阶段与数据阶段。',
      '完成一次总线事务的时间称为总线周期。',
      '单个读事务、写事务通常各占 1 个总线周期。',
      'burstN 突发传送占 1 个地址周期 + N 个数据周期。',
      '突发传送省去重复地址阶段，可提高总线利用率。',
    ],
  },
  viz: 'array',
  vizData: {
    cells: [1, 1, 5],
    steps: [
      {
        text: '依次考察 read、write、burst4 三个事务。',
        cells: [1, 1, 5],
        highlight: [0, 1, 2],
      },
      {
        text: 'read 事务：1 个地址/数据合并周期，记 1。',
        cells: [1, 0, 0],
        highlight: [0],
      },
      {
        text: 'write 事务：同样占 1 个总线周期，记 1。',
        cells: [1, 1, 0],
        highlight: [1],
      },
      {
        text: 'burst4：1 个地址周期 + 4 个数据周期，共 5 个。',
        cells: [1, 1, 5],
        highlight: [2],
      },
      {
        text: '合计 1 + 1 + 5 = 7 个总线周期。',
        cells: [7],
        highlight: [0],
      },
    ],
  },
  exercise: {
    kind: 'function',
    id: 'co-bus-transaction-01',
    title: '总线周期总数计算',
    statement:
      '实现 solve(ops)。ops 是总线事务标识数组：' +
      "'read' 读事务占 1 个总线周期，'write' 写事务占 1 个总线周期，" +
      "'burstN' 突发传送 N 个数据，占 1 个地址周期 + N 个数据周期。" +
      "返回所有事务所需的总线周期总数。例如 solve(['read','write','burst4']) 返回 7。",
    entry: 'solve',
    starter: STARTER,
    language: 'js',
    tests: [
      { name: '读加写', args: [['read', 'write']], expected: 2 },
      { name: '单次读', args: [['read']], expected: 1 },
      { name: '突发 4 个数据', args: [['burst4']], expected: 5 },
      { name: '读加突发 2', args: [['read', 'burst2']], expected: 4 },
      { name: '读写突发混合', args: [['read', 'write', 'burst4']], expected: 7 },
      { name: '两次突发', args: [['burst3', 'burst5']], expected: 10 },
      { name: '写加突发 8', args: [['write', 'burst8']], expected: 10 },
      { name: '突发 1 个数据', args: [['burst1']], expected: 2 },
      { name: '空事务序列', args: [[]], expected: 0 },
    ],
    hints: [
      'read、write 直接累加 1。',
      "burstN 先取出 N，再累加 1 + N。",
      '最后把所有事务的周期数求和，空序列返回 0。',
    ],
  },
  quiz: [
    {
      id: 'co-bus-transaction-q1',
      stem: '一次总线事务通常包含的两个阶段是？',
      options: ['取指阶段与执行阶段', '地址阶段与数据阶段', '传输阶段与校验阶段', '同步阶段与异步阶段'],
      answer: 1,
      explain: '总线事务一般由地址阶段和数据阶段组成：地址阶段给出访问地址与操作类型，数据阶段完成数据传送。',
      syllabusId: 'C-CO-06-04',
    },
    {
      id: 'co-bus-transaction-q2',
      stem: '突发传送 burst8 占用的总线周期数是？',
      options: ['1', '8', '9', '16'],
      answer: 2,
      explain: '突发传送只发送一次首地址，占 1 个地址周期，再连续传送 8 个数据周期，共 1 + 8 = 9 个总线周期。',
      syllabusId: 'C-CO-06-04',
    },
    {
      id: 'co-bus-transaction-q3',
      stem: '突发传送相比多次独立读事务的主要优势是？',
      options: [
        '完全不需要地址阶段',
        '省去重复的地址阶段，提高总线利用率',
        '每个数据都能并行传送',
        '不需要数据阶段',
      ],
      answer: 1,
      explain: '突发传送只在开始时发送一次首地址，后续数据连续传送，省去了重复地址开销，从而提升总线利用率。',
      syllabusId: 'C-CO-06-04',
    },
  ],
};