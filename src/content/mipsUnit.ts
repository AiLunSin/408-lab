import type { UnitContent } from './types';

const STARTER = `// 由主频与 CPI 计算 MIPS 与程序执行时间。
// 参数：freqMHz 为主频（MHz）；cpi 为平均每条指令的时钟周期数；
//       instrCount 为指令条数。
// 返回 [MIPS, timeMs]：
//   MIPS = freqMHz / cpi；
//   timeMs = instrCount * cpi / (freqMHz * 1000)；
// 两项结果均四舍五入取整。
function solve(freqMHz, cpi, instrCount) {
  // TODO: 分别套用 MIPS 与执行时间公式并取整
  return [0, 0];
}
`;

export const mipsUnit: UnitContent = {
  id: 'co-mips',
  title: 'MIPS、MFLOPS 与执行时间计算',
  course: '计算机组成原理',
  chapter: '计算机系统概述',
  level: 'advanced',
  summary:
    'MIPS 表示每秒执行多少百万条指令，MIPS = 主频(MHz)/CPI。程序执行时间 = 指令数×CPI/主频，计算时统一单位并注意 MHz 与 10⁶ 的换算。',
  syllabus: [
    {
      syllabusId: 'C-CO-01-08',
      text: 'MIPS、MFLOPS、FLOPS 等性能指标的计算',
    },
  ],
  explain: {
    paragraphs: [
      'MIPS（Million Instructions Per Second）表示处理器每秒执行多少百万条指令。若主频以 MHz 为单位，则 MIPS = 主频(MHz) / CPI；若主频以 GHz 给出，则 MIPS = 主频(GHz)×1000 / CPI。CPI 是平均每条指令所需的时钟周期数（Cycles Per Instruction）。',
      '程序执行时间 = 指令条数 × CPI / 主频。主频用 Hz 时结果单位为秒；若主频用 MHz，则需除以 10⁶。例如 1 GHz、CPI=2、10⁷ 条指令：时间 = 10⁷×2 / 10⁹ = 0.02 s = 20 ms。',
      'MIPS 只反映指令执行速度，不反映单条指令完成的功能强弱，因此不同指令集的 MIPS 不能直接比较。FLOPS 表示每秒浮点运算次数，MFLOPS 为其百万倍；科学计算常用 FLOPS 衡量性能，而整数/控制密集型程序更关注 MIPS 或实际运行时间。',
      '性能公式可统一写成：执行时间 = 指令数 × CPI / 时钟频率。提高主频、降低 CPI、减少指令数都能缩短执行时间。注意“主频提高一倍”只有在 CPI 与指令数不变时才会使执行时间减半。',
      '易错点：单位混用，如把 MHz 当成 Hz 直接代入；把 MIPS 公式写成主频×CPI；计算毫秒时忘记乘/除 1000；把 MFLOPS 与 MIPS 当成同一指标。',
    ],
    points: [
      'MIPS = 主频(MHz) / CPI。',
      '执行时间 = 指令数 × CPI / 主频。',
      '主频为 MHz 时，毫秒耗时 = 指令数×CPI / (MHz×1000)。',
      'MIPS 不能跨指令集直接比较；FLOPS 衡量浮点性能。',
    ],
  },
  viz: 'array',
  vizData: {
    cells: [1000, 2, 10000000, 500, 20],
    steps: [
      { text: '主频 1000 MHz、CPI=2、指令数 10⁷。', cells: [1000, 2, 10000000, 0, 0], highlight: [0, 1, 2] },
      { text: 'MIPS = 1000 / 2 = 500，即每秒 5 亿条指令。', cells: [1000, 2, 10000000, 500, 0], highlight: [3] },
      { text: '执行时间 = 10⁷×2 / 10⁹ s = 0.02 s = 20 ms。', cells: [1000, 2, 10000000, 500, 20], highlight: [4] },
      { text: '若主频提高到 2000 MHz 且 CPI 不变，MIPS 变为 1000，执行时间降为 10 ms。', cells: [2000, 2, 10000000, 1000, 10], highlight: [0, 3, 4] },
    ],
  },
  exercise: {
    kind: 'function',
    id: 'co-mips-01',
    title: '计算 MIPS 与程序执行时间',
    statement:
      '实现 solve(freqMHz, cpi, instrCount)：freqMHz 为主频（MHz），cpi 为平均 CPI，instrCount 为指令条数。返回 [MIPS, timeMs]，其中 MIPS=freqMHz/cpi，timeMs=instrCount×cpi/(freqMHz×1000)，两项均四舍五入取整。',
    entry: 'solve',
    starter: STARTER,
    language: 'js',
    tests: [
      { name: '1 GHz、CPI=2、10⁷ 条指令', args: [1000, 2, 10000000], expected: [500, 20] },
      { name: '2 GHz、CPI=4、8×10⁶ 条指令', args: [2000, 4, 8000000], expected: [500, 16] },
      { name: '500 MHz、CPI=1、2×10⁶ 条指令', args: [500, 1, 2000000], expected: [500, 4] },
      { name: '800 MHz、CPI=2、4×10⁶ 条指令', args: [800, 2, 4000000], expected: [400, 10] },
      { name: '100 MHz、CPI=5、10⁶ 条指令', args: [100, 5, 1000000], expected: [20, 50] },
      { name: '2.5 GHz、CPI=4、10⁷ 条指令', args: [2500, 4, 10000000], expected: [625, 16] },
      { name: '非整毫秒需四舍五入', args: [1200, 3, 1000000], expected: [400, 3] },
    ],
    hints: [
      'MIPS = freqMHz / cpi，这里 freqMHz 已经以百万周期/秒为单位。',
      '执行时间（秒）= instrCount * cpi / (freqMHz * 1e6)。',
      '转成毫秒要再乘 1000，即除以 freqMHz * 1000。',
      '两项都用 Math.round 取整；不要把 MIPS 写成 freqMHz * cpi。',
    ],
  },
  quiz: [
    {
      id: 'q1',
      stem: '主频为 2 GHz、平均 CPI 为 4 时，MIPS 约为？',
      options: ['2000', '500', '8000', '250'],
      answer: 1,
      explain: '2 GHz = 2000 MHz，MIPS = 2000/4 = 500。',
      syllabusId: 'C-CO-01-08',
    },
    {
      id: 'q2',
      stem: '程序执行时间的正确计算公式是？',
      options: ['指令数 × CPI × 主频', '指令数 × CPI / 主频', '主频 / (指令数 × CPI)', 'CPI / (指令数 × 主频)'],
      answer: 1,
      explain: '总时钟周期数=指令数×CPI，再除以主频得到执行时间。',
      syllabusId: 'C-CO-01-08',
    },
    {
      id: 'q3',
      stem: '在其他条件不变时，下列哪种做法一定能缩短程序执行时间？',
      options: ['只提高 MIPS 的数值', '降低 CPI', '增大指令条数', '把 MHz 写成 Hz'],
      answer: 1,
      explain: '执行时间=指令数×CPI/主频，降低 CPI 会直接减少所需时钟周期数。',
      syllabusId: 'C-CO-01-08',
    },
  ],
};