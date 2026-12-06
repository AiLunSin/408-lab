import type { UnitContent } from './types';

const STARTER = `// 检测流水线中的数据冒险（RAW：先写后读）。
// instructions: 指令数组，每条形如 { read: ['r1', ...], write: ['r2', ...] }。
// distance: 最大检查间隔；只有 j - i <= distance 的指令对才可能重叠。
// 返回所有冲突三元组 [i, j, reg]：i < j，j - i <= distance，
// 且 reg 同时出现在 instructions[i].write 与 instructions[j].read 中。
// 结果按 i 升序、j 升序、reg 字典序排列。
function solve(instructions, distance) {
  // TODO: 双重循环扫描指令对，求 write 与 read 的交集
  return [];
}
`;

export const pipelineHazardUnit: UnitContent = {
  id: 'co-pipeline-hazard',
  title: '流水线数据冒险检测（RAW）',
  course: '计算机组成原理',
  chapter: '中央处理器',
  level: 'advanced',
  summary:
    '流水线冒险分三类：结构冒险（资源争用）、数据冒险（相关指令的数据依赖）、控制冒险（分支转移）。数据冒险中 RAW（写后读）最常见：后面的指令要读前面指令尚未写回的结果。检测 RAW 就是找指令对 (i, j)，i < j，且 i 写、j 读同一寄存器；在流水线中只有间隔足够近的指令对才会真正冲突。',
  syllabus: [
    {
      syllabusId: 'C-CO-05-12',
      text: '流水线冒险（结构/数据/控制相关）',
    },
  ],
  explain: {
    paragraphs: [
      '指令流水线把一条指令的执行过程分成若干阶段（如取指、译码、执行、访存、写回），让多条指令的不同阶段重叠进行，从而提高吞吐率。但重叠会带来冒险（相关），使流水线不得不停顿或采取额外措施。流水线冒险通常分为结构冒险、数据冒险和控制冒险三类。',
      '结构冒险（资源冲突）是指多条指令在同一时钟周期争用同一硬件资源，例如取指和访存同时访问存储器、或两条指令同时使用同一个运算部件。解决办法是分离指令 Cache 与数据 Cache、增加资源或让指令排队。',
      '数据冒险是指令之间存在数据依赖：后一条指令需要使用前一条指令尚未产生的结果。按读写顺序可分为 RAW（写后读，真相关）、WAR（读后写，反相关）和 WAW（写后写，输出相关）。流水线中最关键、最常见的是 RAW，例如 add r1, r2, r3 后紧跟 sub r4, r1, r5，sub 要读 r1，而 add 的结果可能还没写回。',
      '控制冒险由分支转移指令引起：转移是否发生、转移到哪里要到执行阶段甚至更晚才知道，流水线可能已经取入了错误的指令。常用处理手段包括停顿、分支预测、延迟槽等；数据冒险常用转发（旁路）和插入停顿解决。',
      '本单元只检测 RAW。给定指令序列，每条指令用 read 表示它读取的寄存器集合、write 表示它写出的寄存器集合；给定最大间隔 distance，检查所有 i < j 且 j - i <= distance 的指令对，若某寄存器同时出现在 instructions[i].write 和 instructions[j].read 中，就输出冲突三元组 [i, j, reg]。结果按 i、j、reg 升序排列。',
    ],
    points: [
      '三类冒险：结构冒险（资源争用）、数据冒险（数据依赖）、控制冒险（分支）。',
      'RAW 是写后读真相关：后一条指令读前一条尚未写回的结果。',
      'WAR 是读后写、WAW 是写后写。',
      '数据冒险可用转发/旁路或停顿解决；控制冒险可用分支预测/延迟槽。',
      '本单元只检测 RAW，条件为 i 写、j 读同一寄存器且间隔不超过 distance。',
    ],
  },
  viz: 'array',
  vizData: {
    cells: [1, 1, 0],
    steps: [
      {
        text: '两条指令：指令 0 写 r1，指令 1 读 r1；distance = 1 表示检查相邻指令。',
        cells: [0, 0, 0],
        highlight: [],
      },
      {
        text: '指令 0 的 write 集合包含 r1，指令 1 的 read 集合也包含 r1。',
        cells: [1, 1, 0],
        highlight: [0, 1],
      },
      {
        text: '存在 RAW 数据冒险，记录三元组 [0, 1, r1]。',
        cells: [1, 1, 1],
        highlight: [2],
      },
      {
        text: '若两条指令间隔超过 distance，则不认为会重叠冲突。',
        cells: [1, 1, 0],
        highlight: [0, 1],
      },
    ],
  },
  exercise: {
    kind: 'function',
    id: 'co-pipeline-hazard-01',
    title: '检测指令序列中的 RAW 数据冒险',
    statement:
      '实现 solve(instructions, distance)。instructions 中每条指令形如 { read: [...], write: [...] }，列出读取/写出的寄存器名。检查所有 i < j 且 j - i <= distance 的指令对：若某寄存器同时出现在 instructions[i].write 与 instructions[j].read 中，就输出 [i, j, reg]。结果按 i 升序、j 升序、寄存器名升序排列；没有冲突返回空数组。只需考虑 RAW，不考虑 WAR/WAW。',
    entry: 'solve',
    starter: STARTER,
    language: 'js',
    tests: [
      {
        name: '相邻指令写后读',
        args: [[{ read: [], write: ['r1'] }, { read: ['r1'], write: [] }], 1],
        expected: [[0, 1, 'r1']],
      },
      {
        name: '相邻但无数据依赖',
        args: [
          [{ read: ['r0'], write: ['r1'] }, { read: ['r2'], write: ['r3'] }],
          1,
        ],
        expected: [],
      },
      {
        name: 'distance=1 时不检测间隔 2 的冲突',
        args: [[{ read: [], write: ['r1'] }, { read: [], write: [] }, { read: ['r1'], write: [] }], 1],
        expected: [],
      },
      {
        name: 'distance=2 时可检测到间隔 2 的冲突',
        args: [[{ read: [], write: ['r1'] }, { read: [], write: [] }, { read: ['r1'], write: [] }], 2],
        expected: [[0, 2, 'r1']],
      },
      {
        name: '多条寄存器冲突按名字排序',
        args: [[{ read: [], write: ['r2', 'r1'] }, { read: ['r1', 'r2'], write: [] }], 1],
        expected: [
          [0, 1, 'r1'],
          [0, 1, 'r2'],
        ],
      },
      {
        name: '连续两条依赖链',
        args: [
          [{ read: [], write: ['r1'] }, { read: ['r1'], write: ['r2'] }, { read: ['r2'], write: [] }],
          1,
        ],
        expected: [
          [0, 1, 'r1'],
          [1, 2, 'r2'],
        ],
      },
    ],
    hints: [
      '外层枚举 i，内层枚举 j，满足 j = i+1 到 i+distance 且不越界。',
      '取 instructions[i].write 与 instructions[j].read 的交集。',
      '同一对指令可能有多个冲突寄存器，按名字升序输出。',
      '整体结果按 i、j、寄存器名排序。',
    ],
  },
  quiz: [
    {
      id: 'co-pipeline-hazard-q1',
      stem: '后一条指令读取前一条指令尚未写回的结果，这种数据冒险称为？',
      options: ['WAR（读后写）', 'WAW（写后写）', 'RAW（写后读）', '结构冒险'],
      answer: 2,
      explain: 'RAW 是先写后读，即真数据相关；后一条指令要读前面指令产生但尚未写回的值。',
      syllabusId: 'C-CO-05-12',
    },
    {
      id: 'co-pipeline-hazard-q2',
      stem: '转发（旁路）技术主要用于解决哪类流水线冒险？',
      options: ['结构冒险', '数据冒险', '控制冒险', '中断冒险'],
      answer: 1,
      explain: '转发把前一条指令刚产生的结果直接送给后续指令，避免等待写回，主要解决数据冒险。',
      syllabusId: 'C-CO-05-12',
    },
    {
      id: 'co-pipeline-hazard-q3',
      stem: '分支预测主要用于缓解哪类冒险？',
      options: ['控制冒险', '数据冒险', '结构冒险', 'Cache 缺失'],
      answer: 0,
      explain: '分支转移导致取指方向不确定，分支预测用于缓解控制冒险，减少流水线停顿。',
      syllabusId: 'C-CO-05-12',
    },
  ],
};