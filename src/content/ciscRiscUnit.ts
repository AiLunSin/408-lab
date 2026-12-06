import type { UnitContent } from './types';

const STARTER = `// 同一段程序分别用 CISC 和 RISC 实现：
// nCisc/cpiCisc/tCisc 为 CISC 的指令数、平均 CPI、时钟周期（ns）；
// nRisc/cpiRisc/tRisc 为 RISC 的指令数、平均 CPI、时钟周期（ns）。
// 返回 [CISC 执行时间, RISC 执行时间, 更快的实现]：
// 更快的实现 0 表示相同，1 表示 CISC，2 表示 RISC。
function solve(nCisc, cpiCisc, tCisc, nRisc, cpiRisc, tRisc) {
  // TODO: 用 CPU 时间 = 指令数 × CPI × 时钟周期 计算并比较
  return [0, 0, 0];
}
`;

export const ciscRiscUnit: UnitContent = {
  id: 'co-cisc-risc',
  title: 'CISC 与 RISC 指令系统',
  course: '计算机组成原理',
  chapter: '指令系统',
  level: 'basic',
  summary:
    'CISC 追求用复杂指令完成更多功能，指令多、格式变长、寻址方式丰富；RISC 追求精简与规整，指令少而定长、采用 load/store 访存、寄存器多、多用硬布线控制，更适合流水线。两者不是绝对优劣，需结合指令数、CPI、时钟周期综合评价。',
  syllabus: [
    {
      syllabusId: 'C-CO-04-06',
      text: 'CISC 与 RISC',
    },
  ],
  explain: {
    paragraphs: [
      'CISC（复杂指令集计算机）的设计思路是“让指令做更多的事”：指令数量多、格式不固定、长度可变，寻址方式丰富，很多指令可以直接访问内存，一条指令常常能完成一串操作。x86 是典型的 CISC 架构。复杂指令便于编写紧凑的程序，但译码和控制逻辑复杂。',
      'RISC（精简指令集计算机）的设计思路是“把指令做简单”：指令数量少、长度固定、格式规整，寻址方式少，只有 load/store 类指令能访问内存，其余运算都在寄存器之间进行。RISC 通常提供更多通用寄存器，并倾向于使用硬布线控制。ARM、MIPS、RISC-V 都是典型 RISC。',
      '评价两种架构不能只看单条指令。程序的总执行时间可用 CPU 时间 = 指令数 × 平均 CPI × 时钟周期 计算。RISC 单条指令简单，平均 CPI 低、时钟周期短，但完成同一任务往往需要更多指令；CISC 单条指令功能强、指令数少，但 CPI 较高、时钟周期可能更长。最终谁更快，要把三个因子乘起来比较。',
      '实现方式上，CISC 常用微程序控制，把复杂指令拆成微操作序列，便于扩展和维护；RISC 多用硬布线控制，速度更快，同时定长指令和简单寻址让取指、译码、流水线都更规整，因此 RISC 天然更适合深度流水线。',
      '两者并非互相取代：CISC 代码密度高、兼容性好；RISC 在功耗、面积和流水线效率上通常更占优。现代处理器常互相借鉴，例如 CISC 内部把复杂指令译成类 RISC 的微操作再执行。',
    ],
    points: [
      'CISC：指令多、变长、寻址方式多，可直接访存，常用微程序控制。',
      'RISC：指令少、定长、寻址简单，只有 load/store 访存，寄存器多。',
      'CPU 时间 = 指令数 × CPI × 时钟周期，需综合三者比较。',
      'RISC 定长指令、简单寻址，更适合流水线。',
      '典型代表：x86 属 CISC，ARM/MIPS/RISC-V 属 RISC。',
    ],
  },
  viz: 'array',
  vizData: {
    cells: [100, 4, 2, 140, 2, 2],
    steps: [
      {
        text: 'CISC 完成该程序需 100 条指令，平均 CPI 为 4，时钟周期 2ns。',
        cells: [100, 4, 2, 140, 2, 2],
        highlight: [0, 1, 2],
      },
      {
        text: 'CISC 执行时间 = 100 × 4 × 2 = 800ns。',
        cells: [800, 4, 2, 140, 2, 2],
        highlight: [0],
      },
      {
        text: 'RISC 指令更简单但条数更多：140 条指令，CPI 为 2，时钟周期 2ns。',
        cells: [800, 4, 2, 140, 2, 2],
        highlight: [3, 4, 5],
      },
      {
        text: 'RISC 执行时间 = 140 × 2 × 2 = 560ns，比 CISC 更短。',
        cells: [800, 4, 2, 560, 2, 2],
        highlight: [3],
      },
      {
        text: '结论：不能只看指令条数，要比较 指令数 × CPI × 时钟周期 的总乘积。',
        cells: [800, 4, 2, 560, 2, 2],
        highlight: [0, 3],
      },
    ],
  },
  exercise: {
    kind: 'function',
    id: 'co-cisc-risc-01',
    title: '比较 CISC 与 RISC 的执行时间',
    statement:
      '实现 solve(nCisc, cpiCisc, tCisc, nRisc, cpiRisc, tRisc)。nCisc、nRisc 分别为两种实现完成同一程序所需的指令数，cpiCisc、cpiRisc 为平均 CPI，tCisc、tRisc 为时钟周期（单位 ns）。按 CPU 时间 = 指令数 × CPI × 时钟周期 计算，返回 [CISC 执行时间, RISC 执行时间, 更快的实现]，其中更快的实现：0 表示两者相同，1 表示 CISC 更快，2 表示 RISC 更快。',
    entry: 'solve',
    starter: STARTER,
    language: 'js',
    tests: [
      { name: 'RISC 指令更多但 CPI 更低', args: [100, 4, 2, 140, 2, 2], expected: [800, 560, 2] },
      { name: '两者完全相同则打平', args: [100, 1, 1, 100, 1, 1], expected: [100, 100, 0] },
      { name: 'RISC 时钟周期更短再次胜出', args: [10, 5, 3, 30, 2, 2], expected: [150, 120, 2] },
      { name: 'CISC 指令数少且不慢于 RISC', args: [50, 2, 4, 40, 3, 4], expected: [400, 480, 1] },
      { name: 'CISC 指令数退化为 0 时仍有意义', args: [0, 3, 2, 10, 2, 2], expected: [0, 40, 1] },
      { name: '指令数与周期都相同', args: [20, 4, 1, 20, 4, 1], expected: [80, 80, 0] },
    ],
    hints: [
      '执行时间 = 指令数 × CPI × 时钟周期，三者要一起乘。',
      '分别计算 ciscTime 与 riscTime，再比较大小。',
      '相等时返回 0，CISC 更小返回 1，RISC 更小返回 2。',
    ],
  },
  quiz: [
    {
      id: 'co-cisc-risc-q1',
      stem: '下列哪一项是 RISC 架构的典型特征？',
      options: [
        '指令数量多且长度可变',
        '只有 load/store 指令可以访问内存',
        '大量使用微程序实现复杂指令',
        '寻址方式种类繁多',
      ],
      answer: 1,
      explain: 'RISC 采用 load/store 结构，只有取数和存数指令访问内存，运算在寄存器之间完成；其余选项更接近 CISC。',
      syllabusId: 'C-CO-04-06',
    },
    {
      id: 'co-cisc-risc-q2',
      stem: '为什么 RISC 通常更适合深度流水线？',
      options: [
        'RISC 指令数量更多',
        'RISC 一定要使用微程序控制',
        'RISC 指令定长、格式规整、寻址简单',
        'RISC 不需要寄存器',
      ],
      answer: 2,
      explain: '定长指令和简单寻址使取指、译码、执行各阶段时间更均衡，流水线设计更规整，冲突处理也更简单。',
      syllabusId: 'C-CO-04-06',
    },
    {
      id: 'co-cisc-risc-q3',
      stem: '比较 CISC 与 RISC 性能时，正确的评价方式是？',
      options: [
        '只比较单条指令的执行时间',
        '只比较指令条数，条数少一定更快',
        '综合指令数、平均 CPI 与时钟周期计算 CPU 时间',
        '只比较时钟频率高低',
      ],
      answer: 2,
      explain: 'CPU 时间 = 指令数 × CPI × 时钟周期。RISC 指令数可能更多但 CPI 与周期更小，必须把三者乘起来综合比较。',
      syllabusId: 'C-CO-04-06',
    },
  ],
};