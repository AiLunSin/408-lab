import type { UnitContent } from './types';

const STARTER = `// CPU 执行时间：T = 指令条数 I × 平均 CPI × 时钟周期 T0，其中 T0 = 1 / 主频 f。
// 参数：clockHz 为主频（Hz）；cpi 为平均每条指令的时钟周期数；
//       instructionCount 为程序指令条数。
// 返回：程序执行时间，单位为微秒（μs）。
function solve(clockHz, cpi, instructionCount) {
  // TODO: 先求时钟周期，再乘指令条数与 CPI，最后换算成微秒
  return (instructionCount / clockHz) * 1e6;
}
`;

export const cpuTimeUnit: UnitContent = {
  id: 'co-cpu-time',
  title: '主频、时钟周期与 CPI',
  course: '计算机组成原理',
  chapter: '计算机系统概述',
  level: 'basic',
  summary:
    '主频 f 决定时钟周期 T0 = 1/f。程序执行时间 T = 指令条数 I × 平均 CPI × T0 = I × CPI / f。主频越高、CPI 越小、指令越少，程序执行越快；三者不能只看其一。',
  syllabus: [{ syllabusId: 'C-CO-01-07', text: '主频、时钟周期、CPI' }],
  explain: {
    paragraphs: [
      '主频（时钟频率）f 表示 CPU 每秒产生多少个时钟周期，单位是 Hz。一个时钟周期的时间 T0 = 1/f，例如主频 1 GHz 时，T0 = 1/(10⁹ Hz) = 1 ns。',
      'CPI（Cycles Per Instruction）表示平均执行一条指令需要多少个时钟周期。不同指令的 CPI 不同，程序的平均 CPI 由各类指令的比例加权得到：CPI = Σ(第 i 类指令比例 × 该类 CPI)。',
      '程序执行时间的基本公式是 T = I × CPI × T0 = I × CPI / f，其中 I 是程序中执行的指令条数。它说明性能由“指令数、每条指令周期数、时钟周期”三个因素共同决定。',
      '不能只看主频比较性能：A 机主频 2 GHz、CPI=4，B 机主频 1 GHz、CPI=1，执行同一程序时 B 反而更快。主频只决定单个周期的长短，还要看完成一条指令需要几个周期。',
      '单位换算是计算题的高频易错点：I×CPI/f 得到的时间单位是秒；乘以 10⁶ 得微秒，乘以 10⁹ 得纳秒。做题时先把主频写成 Hz，再统一单位，可避免数量级错误。',
    ],
    points: [
      '时钟周期 T0 = 1/f，主频 1 GHz 对应 1 ns。',
      '执行时间 T = I × CPI × T0。',
      '等价形式 T = I × CPI / f。',
      '性能由主频、CPI、指令数共同决定，不能只看主频。',
    ],
  },
  viz: 'array',
  vizData: {
    cells: [1, 2, 1, 2],
    steps: [
      { text: '设主频 1 GHz（主频=1）、平均 CPI=2、共执行 10 亿条指令（指令数=1）。', cells: [1, 2, 1, 0], highlight: [0, 1, 2] },
      { text: '时钟周期 T0 = 1/1 GHz = 1 ns。', cells: [1, 2, 1, 0], highlight: [0] },
      { text: '每条指令耗时 2 个周期，即 2 ns。', cells: [1, 2, 1, 0], highlight: [1] },
      { text: '总时间 = 10⁹ × 2 ns = 2 s，换算为 2×10⁶ μs。', cells: [1, 2, 1, 2], highlight: [3] },
    ],
  },
  exercise: {
    kind: 'function',
    id: 'co-cpu-time-01',
    title: '计算程序执行时间',
    statement:
      '实现 solve(clockHz, cpi, instructionCount)：clockHz 为主频（Hz），cpi 为平均 CPI，instructionCount 为执行指令条数。返回程序执行时间，单位为微秒（μs），按 T = I×CPI/f 计算后乘以 10⁶。',
    entry: 'solve',
    starter: STARTER,
    language: 'js',
    tests: [
      { name: '1GHz、CPI=2、10 亿条', args: [1e9, 2, 1e9], expected: 2e6 },
      { name: '2GHz、CPI=1.5、30 亿条', args: [2e9, 1.5, 3e9], expected: 2.25e6 },
      { name: '3.2GHz、CPI=4、800 万条', args: [3.2e9, 4, 8e6], expected: 10000 },
      { name: '1MHz、CPI=10、1000 条', args: [1e6, 10, 1000], expected: 10000 },
      { name: '500MHz、CPI=2、500 万条', args: [500e6, 2, 5e6], expected: 20000 },
    ],
    hints: [
      '时钟周期 T0 = 1 / clockHz。',
      '总时间（秒）= instructionCount * cpi * T0。',
      '也可写成 instructionCount * cpi / clockHz。',
      '秒换算微秒要乘以 1e6。',
    ],
  },
  quiz: [
    {
      id: 'q1',
      stem: '主频为 2 GHz 的 CPU，一个时钟周期是多少？',
      options: ['2 ns', '1 ns', '0.5 ns', '0.2 ns'],
      answer: 2,
      explain: 'T0 = 1/f = 1/(2×10⁹ Hz) = 0.5×10⁻⁹ s = 0.5 ns。',
      syllabusId: 'C-CO-01-07',
    },
    {
      id: 'q2',
      stem: '程序执行时间 T 的正确表达式（I 为指令数，CPI 为平均周期数，f 为主频）是？',
      options: ['I × CPI × f', 'I × CPI / f', 'I / (CPI × f)', 'CPI / (I × f)'],
      answer: 1,
      explain: '每条指令需 CPI 个周期，每个周期 1/f 秒，因此 T = I × CPI × (1/f) = I×CPI/f。',
      syllabusId: 'C-CO-01-07',
    },
    {
      id: 'q3',
      stem: 'A 机主频 2 GHz、CPI=4，B 机主频 1 GHz、CPI=1，执行同样 10⁹ 条指令，哪台更快？',
      options: ['A 机更快', 'B 机更快', '一样快', '无法比较'],
      answer: 1,
      explain: 'A 机 T = 10⁹×4/2×10⁹ = 2 s；B 机 T = 10⁹×1/10⁹ = 1 s，B 机更快，说明不能只看主频。',
      syllabusId: 'C-CO-01-07',
    },
  ],
};