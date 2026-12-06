import type { UnitContent } from './types';

const STARTER = `// 计算一条指令的执行时间（纳秒）：
//   clockPeriodNs        一个时钟周期的长度（ns）
//   clocksPerMachineCycle  一个机器周期包含的时钟周期数
//   machineCycles        一条指令包含的机器周期数
// 返回：指令执行时间（ns）= clockPeriodNs * clocksPerMachineCycle * machineCycles
function solve(clockPeriodNs, clocksPerMachineCycle, machineCycles) {
  // TODO: 按时序层次逐级相乘，注意时钟周期 -> 机器周期 -> 指令周期
  return -1;
}
`;

export const coClockCycleUnit: UnitContent = {
  id: 'co-clock-cycle-timing',
  title: '机器周期、时钟周期与时序控制',
  course: '计算机组成原理',
  chapter: '中央处理器',
  level: 'basic',
  summary:
    'CPU 执行指令需要按时间顺序分步完成，最小的时序单位是时钟周期，若干时钟周期组成一个机器周期，若干机器周期组成一条指令的指令周期。时钟频率决定时钟周期长度，不同指令的机器周期数可以不同，因此指令周期长度是可变的。',
  syllabus: [
    {
      syllabusId: 'C-CO-05-04',
      text: '机器周期、时钟周期与时序控制',
    },
  ],
  explain: {
    paragraphs: [
      'CPU 内部各部件必须按统一的节拍协调工作，这个节拍由时钟信号产生。时钟信号的一个完整高低电平变化所占的时间称为时钟周期（又称节拍），它是 CPU 中最基本的时序单位。',
      '时钟周期与时钟频率互为倒数：若时钟频率为 f，则时钟周期 T = 1/f。例如主频 1 GHz 对应时钟周期 1 ns；主频越高，时钟周期越短，单位时间内可完成的节拍越多。',
      '机器周期（CPU 周期）是完成一个基本操作所需的时间，通常包含若干个时钟周期。例如取指令、读存储器、写存储器、执行加法等基本操作可以各用一个机器周期，而一个机器周期内又分成多个节拍完成微操作。',
      '指令周期是取出并执行一条指令所需的全部时间，由若干机器周期组成。不同指令的功能不同，所需机器周期数也不同，所以指令周期长度可变：简单指令可能只需 2 个机器周期，复杂指令可能需要更多。',
      '时序控制的任务就是由控制单元按时钟节拍产生一系列控制信号，使取指、译码、执行、访存、写回等步骤按序进行。计算执行时间时，可按“时钟周期 → 机器周期 → 指令周期”逐级相乘：指令时间 = 时钟周期 × 每机器周期时钟数 × 机器周期数。',
    ],
    points: [
      '时钟周期是最小时序单位，时钟频率与时钟周期互为倒数（T = 1/f）。',
      '机器周期由若干时钟周期组成，用于完成一个基本操作。',
      '指令周期由若干机器周期组成，是取指并执行一条指令的总时间。',
      '不同指令的机器周期数可不同，因此指令周期长度可变。',
      '指令执行时间 = 时钟周期 × 每机器周期时钟数 × 机器周期数。',
    ],
  },
  viz: 'array',
  vizData: {
    cells: [2, 2, 2, 2],
    steps: [
      {
        text: '假设时钟周期为 2 ns，一个机器周期含 4 个时钟周期。',
        cells: [2, 2, 2, 2],
        highlight: [0, 1, 2, 3],
      },
      {
        text: '4 个时钟周期组成 1 个机器周期：2 ns × 4 = 8 ns。',
        cells: [8],
        highlight: [0],
      },
      {
        text: '若一条指令含 3 个机器周期，则指令周期为 8 ns × 3 = 24 ns。',
        cells: [24],
        highlight: [0],
      },
      {
        text: '指令周期由机器周期组成，机器周期又由时钟周期组成。',
        cells: [2, 8, 24],
        highlight: [0, 1, 2],
      },
      {
        text: '不同指令机器周期数不同，所以指令周期长度是可变的。',
        cells: [16, 24, 40],
        highlight: [0, 1, 2],
      },
    ],
  },
  exercise: {
    kind: 'function',
    id: 'co-clock-cycle-01',
    title: '按时序层次计算指令执行时间',
    statement:
      '实现 solve(clockPeriodNs, clocksPerMachineCycle, machineCycles)。' +
      'clockPeriodNs 是一个时钟周期的长度（单位 ns），clocksPerMachineCycle 是一个机器周期包含的时钟周期数，' +
      'machineCycles 是一条指令包含的机器周期数。请返回该指令的执行时间（单位 ns），' +
      '计算公式为：clockPeriodNs × clocksPerMachineCycle × machineCycles。' +
      '例如 solve(2, 4, 3) 返回 24，因为 2 ns × 4 × 3 = 24 ns。',
    entry: 'solve',
    starter: STARTER,
    language: 'js',
    tests: [
      { name: '2ns 时钟、4 拍/机器周期、3 机器周期', args: [2, 4, 3], expected: 24 },
      { name: '1ns 时钟、1 拍/机器周期、5 机器周期', args: [1, 1, 5], expected: 5 },
      { name: '0.5ns 时钟、4 拍/机器周期、2 机器周期', args: [0.5, 4, 2], expected: 4 },
      { name: '10ns 时钟、2 拍/机器周期、6 机器周期', args: [10, 2, 6], expected: 120 },
      { name: '2.5ns 时钟、4 拍/机器周期、1 机器周期', args: [2.5, 4, 1], expected: 10 },
      { name: '1ns 时钟、5 拍/机器周期、4 机器周期', args: [1, 5, 4], expected: 20 },
      { name: '4ns 时钟、3 拍/机器周期、2 机器周期', args: [4, 3, 2], expected: 24 },
      { name: '0.2ns 时钟、5 拍/机器周期、3 机器周期', args: [0.2, 5, 3], expected: 3 },
      { name: '3ns 时钟、2 拍/机器周期、7 机器周期', args: [3, 2, 7], expected: 42 },
    ],
    hints: [
      '先算一个机器周期的时间：clockPeriodNs × clocksPerMachineCycle。',
      '再乘以一条指令的机器周期数得到指令周期。',
      '时钟频率越高，时钟周期越短，但本题直接给定时钟周期，无需再取倒数。',
    ],
  },
  quiz: [
    {
      id: 'co-clock-cycle-q1',
      stem: '下列关于时钟周期与机器周期的说法，正确的是？',
      options: [
        '机器周期是最小时序单位，时钟周期由多个机器周期组成',
        '时钟周期是最小时序单位，一个机器周期通常包含若干时钟周期',
        '时钟周期与机器周期完全相等，只是名称不同',
        '指令周期一定等于一个时钟周期',
      ],
      answer: 1,
      explain: '时钟周期是 CPU 最小时序单位，机器周期用于完成一个基本操作，通常由若干时钟周期组成；指令周期又由若干机器周期组成。',
      syllabusId: 'C-CO-05-04',
    },
    {
      id: 'co-clock-cycle-q2',
      stem: '若时钟频率为 2 GHz，则一个时钟周期约为？',
      options: ['2 ns', '0.5 ns', '1 ns', '0.2 ns'],
      answer: 1,
      explain: '时钟周期 T = 1/f = 1 / (2×10⁹ Hz) = 0.5×10⁻⁹ s = 0.5 ns。',
      syllabusId: 'C-CO-05-04',
    },
    {
      id: 'co-clock-cycle-q3',
      stem: '一条指令含 2 个机器周期，每个机器周期含 4 个时钟周期，时钟周期为 1 ns，该指令周期为？',
      options: ['2 ns', '4 ns', '6 ns', '8 ns'],
      answer: 3,
      explain: '指令周期 = 1 ns × 4 × 2 = 8 ns。按时钟周期→机器周期→指令周期逐级相乘即可。',
      syllabusId: 'C-CO-05-04',
    },
  ],
};