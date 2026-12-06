import type { UnitContent } from './types';

const STARTER = `// 控制器实现方式特性归类：
//   0 = 硬布线控制器（组合逻辑/随机逻辑实现）
//   1 = 微程序控制器（控制存储器 + 微指令实现）
// solve(items)：items 为特性标识数组，返回同长度类别编号数组。
function solve(items) {
  // TODO: 按特性标识归类为 0/1
  return items.map(() => -1);
}
`;

export const coHardwiredMicroCompareUnit: UnitContent = {
  id: 'co-hardwired-micro-compare',
  title: '硬布线与微程序控制比较',
  course: '计算机组成原理',
  chapter: '中央处理器',
  level: 'basic',
  summary:
    '控制器按实现方式分为硬布线和微程序两种。硬布线控制器用组合逻辑电路（随机逻辑）直接产生控制信号，速度快但设计复杂、修改困难，常用于 RISC；微程序控制器把控制信号编成微指令存入控制存储器，通过取微指令产生控制信号，速度稍慢但规整、易修改和扩展，常用于 CISC。',
  syllabus: [
    {
      syllabusId: 'C-CO-05-09',
      text: '硬布线与微程序控制比较',
    },
  ],
  explain: {
    paragraphs: [
      '控制器的核心任务是按指令要求产生一系列控制信号，协调各部件工作。按控制信号的产生方式，控制器可分为硬布线控制器和微程序控制器两大类。',
      '硬布线控制器又称组合逻辑控制器，它用组合逻辑电路（随机逻辑）根据指令操作码、时序信号等直接产生控制信号。其优点是速度快，因为控制信号由硬件电路直接产生，没有逐条读取控制信息的开销。',
      '硬布线控制器的缺点是设计复杂、灵活性差：一旦指令系统或控制逻辑改变，就需要重新设计和改动电路，修改困难。它适合指令系统较简单、追求高速度的 RISC 架构。',
      '微程序控制器把每条机器指令的执行分解为若干微指令，将微指令的控制信号编成代码存入控制存储器（CS）。执行时逐条取出微指令，产生相应的控制信号。其优点是规整、易于设计、修改和扩展，改变指令只需修改微程序。',
      '微程序控制器的缺点是速度稍慢，因为每条微指令都要访问控制存储器。它适合指令系统复杂、变化较多的 CISC 架构。二者的根本权衡是“速度”与“灵活性/可修改性”之间的取舍。',
    ],
    points: [
      '硬布线控制器：组合逻辑/随机逻辑直接产生控制信号。',
      '硬布线优点速度快，缺点设计复杂、修改困难。',
      '微程序控制器：控制信号编成微指令存入控制存储器，逐条取出执行。',
      '微程序优点规整、易修改扩展，缺点速度稍慢。',
      '硬布线常用于 RISC；微程序常用于 CISC。',
    ],
  },
  viz: 'array',
  vizData: {
    cells: [0, 1],
    steps: [
      {
        text: '硬布线记 0，微程序记 1。',
        cells: [0, 1],
        highlight: [0, 1],
      },
      {
        text: '组合逻辑直接产生控制信号、速度快 → 硬布线，记 0。',
        cells: [0, 1],
        highlight: [0],
      },
      {
        text: '控制信号编成微指令存入控制存储器、易修改 → 微程序，记 1。',
        cells: [0, 1],
        highlight: [1],
      },
      {
        text: '硬布线(0)偏 RISC 高速；微程序(1)偏 CISC 灵活。',
        cells: [0, 1],
        highlight: [0, 1],
      },
    ],
  },
  exercise: {
    kind: 'function',
    id: 'co-hardwired-micro-compare-01',
    title: '控制器实现方式特性归类',
    statement:
      '实现 solve(items)。items 是控制器特性标识数组，请返回同长度的类别编号数组：' +
      '0 = 硬布线控制器，1 = 微程序控制器。' +
      '硬布线特性：combinational_logic、hardwired、fast_speed、difficult_to_modify、risc_common、random_logic。' +
      '微程序特性：microprogram、control_store、microinstruction、easy_to_modify、slower_speed、cisc_common。' +
      "例如 solve(['hardwired','microprogram']) 返回 [0,1]。",
    entry: 'solve',
    starter: STARTER,
    language: 'js',
    tests: [
      { name: '硬布线与微程序', args: [['hardwired', 'microprogram']], expected: [0, 1] },
      { name: '速度快与速度稍慢', args: [['fast_speed', 'slower_speed']], expected: [0, 1] },
      { name: '难修改与易修改', args: [['difficult_to_modify', 'easy_to_modify']], expected: [0, 1] },
      { name: '组合逻辑与控制存储器', args: [['combinational_logic', 'control_store']], expected: [0, 1] },
      { name: 'RISC 与 CISC', args: [['risc_common', 'cisc_common']], expected: [0, 1] },
      { name: '微指令与随机逻辑', args: [['microinstruction', 'random_logic']], expected: [1, 0] },
      { name: '三项混合', args: [['hardwired', 'microinstruction', 'fast_speed']], expected: [0, 1, 0] },
      { name: '控制存储器与组合逻辑', args: [['control_store', 'combinational_logic']], expected: [1, 0] },
      { name: '易修改与难修改', args: [['easy_to_modify', 'difficult_to_modify']], expected: [1, 0] },
    ],
    hints: [
      '组合逻辑/随机逻辑、速度快、难修改、RISC → 硬布线 0。',
      '控制存储器、微指令、易修改、速度稍慢、CISC → 微程序 1。',
      '抓住“速度换灵活性”这一核心权衡。',
    ],
  },
  quiz: [
    {
      id: 'co-hardwired-micro-compare-q1',
      stem: '硬布线控制器产生控制信号的方式是？',
      options: [
        '从控制存储器逐条读取微指令',
        '由组合逻辑电路直接产生',
        '由操作系统软件解释执行',
        '由中断向量表查表产生',
      ],
      answer: 1,
      explain: '硬布线控制器又称组合逻辑控制器，用组合逻辑电路（随机逻辑）直接产生控制信号，速度快。',
      syllabusId: 'C-CO-05-09',
    },
    {
      id: 'co-hardwired-micro-compare-q2',
      stem: '与硬布线控制器相比，微程序控制器的主要优点是？',
      options: [
        '速度更快',
        '不需要控制存储器',
        '规整、易于设计修改和扩展',
        '完全不消耗时钟周期',
      ],
      answer: 2,
      explain: '微程序控制器把控制信号编成微指令存入控制存储器，结构规整、便于设计修改和扩展，但速度比硬布线稍慢。',
      syllabusId: 'C-CO-05-09',
    },
    {
      id: 'co-hardwired-micro-compare-q3',
      stem: '下列对应关系正确的是？',
      options: [
        '硬布线 → CISC、易修改',
        '微程序 → RISC、速度最快',
        '硬布线 → RISC、速度快但难修改',
        '微程序 → 不需要微指令',
      ],
      answer: 2,
      explain: '硬布线控制器速度快但设计复杂、修改困难，常用于指令简单的 RISC；微程序控制器规整、易修改，常用于 CISC。',
      syllabusId: 'C-CO-05-09',
    },
  ],
};