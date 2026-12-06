import type { UnitContent } from './types';

const STARTER = `// 多体交叉存储器：
// m 个模块，每个模块存取周期为 T，总线传输周期为 r；连续读取 n 个字。
// 充分流水条件：m * r >= T，此时总时间 = T + (n-1) * r；
// 否则退化为顺序访问，总时间 = n * T。
// 参数：m 模块数，T 存取周期，r 总线周期，n 读取字数。返回总时间。
function solve(m, T, r, n) {
  // TODO: 先判断能否充分流水，再套用对应公式
  return n * T;
}
`;

export const multiModuleMemoryUnit: UnitContent = {
  id: 'co-multi-module-memory',
  title: '多模块存储器与交叉存取',
  course: '计算机组成原理',
  chapter: '存储系统',
  level: 'advanced',
  summary:
    '多体交叉存储器把主存分成 m 个独立模块，每个模块存取周期 T、总线传送周期 r。低位地址交叉分配使连续地址落在相邻模块，可流水线式并行存取：连续读 n 个字的时间为 T + (n−1)r，前提是 m·r ≥ T；否则退化为顺序访问 n·T。',
  syllabus: [
    {
      syllabusId: 'C-CO-03-09',
      text: '多模块存储器（单体多字、多体交叉）的组织与连续存取时间计算',
    },
  ],
  explain: {
    paragraphs: [
      '提高主存带宽的一种方法是用多个存储模块并行工作，称为多模块存储器。常见两类：单体多字存储器与多体交叉存储器。',
      '单体多字存储器把 m 个存储字放在同一个模块中，一次读写可并行取出 m 个字，前提是这些字地址连续且对齐。它实现简单，但遇到跨字或非连续访问时并行性下降。',
      '多体交叉（低位交叉）存储器把主存分为 m 个独立模块，地址的低位用于选择模块号。这样连续地址被分散到不同模块，各模块可以错开时间启动存取，实现“流水线”式并行：第一个字需要完整存取周期 T 才能取出，之后每隔总线周期 r 就能再取出下一个模块的字。',
      '因此在能充分流水的条件下，连续读取 n 个字所需时间为 T + (n−1)r，而顺序访问同样 n 个字需要 n·T。当 n 较大时，交叉存取把时间从约 n·T 降到了约 n·r，大幅提升带宽。',
      '充分流水的条件是模块数 m 要够多：m·r ≥ T，即 m 个模块轮流启动一圈的时间 m·r 不短于一次存取周期 T，才能保证每个模块在下一轮启动时已准备好。若 m·r < T，模块来不及准备，只能退化为顺序访问，时间为 n·T。',
    ],
    points: [
      'm 个模块，模块存取周期 T，总线传送周期 r。',
      '充分流水条件：m·r ≥ T。',
      '满足流水时，连续读 n 字时间 = T + (n−1)r。',
      '不满足流水时退化为顺序访问，时间 = n·T。',
      '交叉存取显著缩短连续地址的读取时间、提高存储带宽。',
    ],
  },
  viz: 'array',
  vizData: {
    cells: [4, 200, 50, 4, 350],
    steps: [
      {
        text: '4 个模块，存取周期 T=200ns，总线周期 r=50ns，连续读 4 个字。',
        cells: [4, 200, 50, 4, 0],
        highlight: [0, 1, 2, 3],
      },
      {
        text: '首字 200ns 后取出，之后每 50ns 出一个字。',
        cells: [4, 200, 50, 4, 0],
        highlight: [1, 2],
      },
      {
        text: '总时间 = T + (4−1)×r = 200 + 150 = 350ns。',
        cells: [4, 200, 50, 4, 350],
        highlight: [4],
      },
      {
        text: '对比顺序访问：4×200 = 800ns，交叉存取快一倍多。',
        cells: [4, 200, 50, 4, 350],
        highlight: [3, 4],
      },
    ],
  },
  exercise: {
    kind: 'function',
    id: 'co-multi-module-memory-01',
    title: '计算多体交叉存储器的连续读取时间',
    statement:
      '实现 solve(m, T, r, n)：m 为模块数，T 为每模块存取周期，r 为总线传输周期，n 为连续读取的字数。若满足充分流水条件 m·r ≥ T，返回 T + (n−1)·r；否则返回顺序访问时间 n·T。',
    entry: 'solve',
    starter: STARTER,
    language: 'js',
    tests: [
      { name: 'm=4,T=200,r=50,n=4（刚好流水）', args: [4, 200, 50, 4], expected: 350 },
      { name: 'm=4,T=200,r=50,n=8', args: [4, 200, 50, 8], expected: 550 },
      { name: 'm=1,T=100,r=100,n=5（刚好流水）', args: [1, 100, 100, 5], expected: 500 },
      { name: 'm=8,T=400,r=50,n=8', args: [8, 400, 50, 8], expected: 750 },
      { name: 'm=8,T=400,r=50,n=16', args: [8, 400, 50, 16], expected: 1150 },
      { name: 'm=2,T=100,r=50,n=2', args: [2, 100, 50, 2], expected: 150 },
      { name: 'm=1,T=200,r=50,n=5（不能流水）', args: [1, 200, 50, 5], expected: 1000 },
    ],
    hints: [
      '先比较 m×r 与 T：m×r ≥ T 才能充分流水。',
      '充分流水时时间 = T + (n−1)×r。',
      '不能流水时按顺序访问 = n×T。',
      '注意 m=1 时 m×r=r，通常小于 T，会退化为顺序访问。',
    ],
  },
  quiz: [
    {
      id: 'co-multi-module-memory-q1',
      stem: '多体交叉存储器能实现流水式并行访问的充分条件是？',
      options: ['m < T/r', 'm·r ≥ T', 'r ≥ T', 'm ≤ n'],
      answer: 1,
      explain: '模块数 m 与总线周期 r 的乘积 m·r 不小于存取周期 T（m·r ≥ T）时，各模块才能轮转准备就绪、充分流水。',
      syllabusId: 'C-CO-03-09',
    },
    {
      id: 'co-multi-module-memory-q2',
      stem: '4 个模块交叉存储，存取周期 T=200ns，总线周期 r=50ns，连续读 4 个字需多少时间？',
      options: ['800ns', '350ns', '200ns', '150ns'],
      answer: 1,
      explain: 'm·r=200≥T=200，满足流水，时间 = T+(n−1)r = 200+3×50 = 350ns。',
      syllabusId: 'C-CO-03-09',
    },
    {
      id: 'co-multi-module-memory-q3',
      stem: '与单体多字相比，多体交叉存储器的主要优点是？',
      options: [
        '不需要地址译码',
        '可对不同模块的连续地址实现流水并行访问',
        '只能存取一个固定的字',
        '存储容量一定更大',
      ],
      answer: 1,
      explain: '低位交叉把连续地址分散到不同模块，各模块错开启动，从而流水式并行存取，缩短连续读取时间。',
      syllabusId: 'C-CO-03-09',
    },
  ],
};