import type { UnitContent } from './types';

const STARTER = `// 控制器有硬布线（组合逻辑）与微程序两种实现：
// - 硬布线控制器用组合逻辑电路，根据指令操作码、时序信号和状态条件直接产生控制信号；
//   速度快、无控制存储器，但电路固定、修改困难，适合 RISC 等精简指令系统。
// - 微程序控制器把控制信号编码成微指令存放在控制存储器 CM 中，按微程序顺序执行；
//   设计规整、易修改扩展，但速度较慢，适合 CISC 等复杂指令系统。
// solve(items)：items 是控制器特征标识数组，返回同长度数组：
//   1 = 硬布线控制器特征，0 = 微程序控制器特征。
// 题目只会给出下面列出的标识。
function solve(items) {
  // TODO: 区分硬布线与微程序控制器特征
  return [-1];
}
`;

export const coHardwiredUnit: UnitContent = {
  id: 'co-hardwired',
  title: '硬布线控制器',
  course: '计算机组成原理',
  chapter: '中央处理器',
  level: 'advanced',
  summary:
    '硬布线控制器又称组合逻辑控制器，用组合逻辑电路根据指令操作码、时序信号与状态条件直接产生控制信号。它无需控制存储器、速度快，但电路固定、设计复杂、修改困难，适合 RISC。微程序控制器把控制信号编码为微指令存放在控制存储器中顺序执行，设计规整、易修改，但速度较慢，适合 CISC。',
  syllabus: [
    {
      syllabusId: 'C-CO-05-06',
      text: '硬布线控制器',
    },
  ],
  explain: {
    paragraphs: [
      '控制器是 CPU 的指挥部件，负责取指令、分析指令并执行指令，其核心任务是按指令要求产生一系列控制信号，协调运算器、存储器、I/O 等部件工作。控制器产生控制信号的实现方式主要有两种：硬布线控制器（组合逻辑控制器）和微程序控制器。',
      '硬布线控制器用组合逻辑电路（门电路）实现控制信号的产生。设计时先分析每条指令在每个机器周期需要完成的微操作，写出控制信号的逻辑表达式，再用与门、或门、非门等组合逻辑电路实现。控制信号的输入是指令操作码（经译码）、时序信号和状态条件（如标志位、中断请求）。',
      '硬布线的优点是速度快：控制信号由组合逻辑即时产生，无需读取控制存储器；缺点是设计复杂、电路一旦制成便难以修改和扩充，指令系统变化就要重新设计电路。因此它适合指令少、格式规整的 RISC 处理器。',
      '微程序控制器则把每条机器指令的执行过程分解为若干微指令，每条微指令包含一组控制信号，所有微指令存放在控制存储器（Control Memory，CM）中。执行指令时按微程序顺序逐条取出微指令并译码产生控制信号。优点是设计规整、易修改扩展，新增指令只需增加微程序；缺点是需要访问控制存储器，速度比硬布线慢，适合指令复杂的 CISC。',
      '两种方式的核心区别可归纳为：硬布线“用电路直接产生控制信号、无控制存储器、快但难改”；微程序“用存储在 CM 中的微指令间接产生控制信号、易改但较慢”。考试常以特征辨析或速度/可修改性比较的形式出现。',
    ],
    points: [
      '硬布线控制器用组合逻辑电路直接产生控制信号。',
      '输入包括指令操作码、时序信号与状态条件。',
      '优点速度快、无需控制存储器；缺点设计复杂、修改困难。',
      '微程序控制器把微指令存放在控制存储器 CM 中顺序执行，易修改但较慢。',
      '硬布线适合 RISC，微程序适合 CISC。',
    ],
  },
  viz: 'array',
  vizData: {
    cells: [1, 1, 0, 0],
    steps: [
      {
        text: '给定四个特征：组合逻辑、无控制存储器、有控制存储器、微指令。',
        cells: [],
        highlight: [],
      },
      {
        text: '用组合逻辑产生控制信号是硬布线特征，记 1。',
        cells: [1],
        highlight: [0],
      },
      {
        text: '没有控制存储器也是硬布线特征，记 1。',
        cells: [1, 1],
        highlight: [1],
      },
      {
        text: '存在控制存储器 CM 是微程序特征，记 0。',
        cells: [1, 1, 0],
        highlight: [2],
      },
      {
        text: '以微指令为单位顺序执行是微程序特征，记 0。',
        cells: [1, 1, 0, 0],
        highlight: [3],
      },
      {
        text: '结果 [1,1,0,0]：硬布线与微程序的核心分工。',
        cells: [1, 1, 0, 0],
        highlight: [0, 1, 2, 3],
      },
    ],
  },
  exercise: {
    kind: 'function',
    id: 'co-hardwired-01',
    title: '区分硬布线与微程序控制器特征',
    statement:
      '实现 solve(items)。items 是控制器特征标识数组，请逐项判断：' +
      '1 表示硬布线（组合逻辑）控制器特征，0 表示微程序控制器特征，返回同长度数组。' +
      '硬布线标识：combinational_logic（组合逻辑产生控制信号）、no_control_store（无控制存储器）、' +
      'fast_speed（速度快）、hard_to_modify（修改困难）、custom_gate_circuit（专用门电路）、risc_oriented（适合 RISC）。' +
      '微程序标识：control_memory（控制存储器 CM）、microinstruction（微指令）、' +
      'microprogram_sequence（微程序顺序执行）、easy_to_extend（易修改扩展）、slower_speed（速度较慢）、cisc_oriented（适合 CISC）。' +
      "例如 solve(['combinational_logic','control_memory']) 返回 [1,0]。",
    entry: 'solve',
    starter: STARTER,
    language: 'js',
    tests: [
      { name: '组合逻辑与控制存储器', args: [['combinational_logic', 'control_memory']], expected: [1, 0] },
      { name: '无控制存储器', args: [['no_control_store']], expected: [1] },
      { name: '速度快与修改困难', args: [['fast_speed', 'hard_to_modify']], expected: [1, 1] },
      { name: '微指令与微程序顺序', args: [['microinstruction', 'microprogram_sequence']], expected: [0, 0] },
      { name: '专用门电路与适合 RISC', args: [['custom_gate_circuit', 'risc_oriented']], expected: [1, 1] },
      { name: '易扩展与较慢', args: [['easy_to_extend', 'slower_speed']], expected: [0, 0] },
      { name: '适合 CISC', args: [['cisc_oriented']], expected: [0] },
      { name: '混合特征', args: [['control_memory', 'fast_speed', 'microinstruction', 'no_control_store']], expected: [0, 1, 0, 1] },
      {
        name: '全部硬布线特征',
        args: [['combinational_logic', 'no_control_store', 'fast_speed', 'hard_to_modify', 'custom_gate_circuit', 'risc_oriented']],
        expected: [1, 1, 1, 1, 1, 1],
      },
      {
        name: '全部微程序特征',
        args: [['control_memory', 'microinstruction', 'microprogram_sequence', 'easy_to_extend', 'slower_speed', 'cisc_oriented']],
        expected: [0, 0, 0, 0, 0, 0],
      },
    ],
    hints: [
      '硬布线关键词：组合逻辑、无 CM、快、难改、专用电路、RISC。',
      '微程序关键词：控制存储器、微指令、顺序执行、易扩展、较慢、CISC。',
      '把硬布线标识放进一个 Set，遍历 items 判断即可。',
    ],
  },
  quiz: [
    {
      id: 'co-hardwired-q1',
      stem: '硬布线控制器产生控制信号的方式是？',
      options: ['从控制存储器读取微指令', '用组合逻辑电路直接产生', '由操作系统软件下发', '通过中断服务程序产生'],
      answer: 1,
      explain: '硬布线（组合逻辑）控制器用组合逻辑电路根据操作码、时序与状态条件直接产生控制信号，无需控制存储器。',
      syllabusId: 'C-CO-05-06',
    },
    {
      id: 'co-hardwired-q2',
      stem: '与微程序控制器相比，硬布线控制器的主要优点是？',
      options: ['设计简单、易于修改扩展', '速度较快', '需要更大的控制存储器', '更适合指令复杂的 CISC'],
      answer: 1,
      explain: '硬布线控制信号由组合逻辑即时产生，速度较快；但设计复杂、修改困难，更适合 RISC。',
      syllabusId: 'C-CO-05-06',
    },
    {
      id: 'co-hardwired-q3',
      stem: '微程序控制器中存放微指令的部件是？',
      options: ['通用寄存器', '控制存储器 CM', 'Cache', '主存'],
      answer: 1,
      explain: '微程序控制器把微指令存放在控制存储器（CM）中，执行时按微程序顺序取出并译码。',
      syllabusId: 'C-CO-05-06',
    },
  ],
};