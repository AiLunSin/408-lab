import type { UnitContent } from './types';

const STARTER = `// 指令集体系结构（ISA）是软件与硬件的接口：
// 它规定“程序员可见”的机器属性，而不规定具体的微架构实现。
// solve(items)：items 是特性标识字符串数组，逐项判断是否属于 ISA（可见）。
// 属于 ISA 返回 1，属于微架构实现细节返回 0，结果顺序与输入一致。
// 可见（ISA）：'instruction_format' 指令格式、'addressing_mode' 寻址方式、
//   'gpr_count' 通用寄存器数量与位数、'data_type' 数据类型、
//   'pc' 程序计数器、'condition_code' 条件码、'io_addressing' I/O 编址方式。
// 不可见（微架构）：'cache_size' Cache 容量、'pipeline_depth' 流水线级数、
//   'controller_type' 硬布线/微程序控制器、'clock_freq' 主频、'cache_mapping' Cache 映射方式。
function solve(items) {
  // TODO: 按可见性分类并输出 1/0 数组
  return [-1];
}
`;


export const coIsaUnit: UnitContent = {
  id: 'co-isa',
  title: '指令集体系结构 ISA',
  course: '计算机组成原理',
  chapter: '指令系统',
  level: 'advanced',
  summary:
    '指令集体系结构（ISA）是软件与硬件之间的约定接口，规定机器指令格式、寻址方式、寄存器、数据类型、程序计数器、条件码、I/O 编址方式等程序员可见的机器属性；而 Cache 容量、流水线级数、控制器实现方式、主频等属于微架构细节，不属于 ISA。同一 ISA 可以有多种不同的微架构实现。',
  syllabus: [
    {
      syllabusId: 'C-CO-04-08',
      text: '指令集体系结构 ISA',
    },
  ],
  explain: {
    paragraphs: [
      '指令集体系结构（Instruction Set Architecture，ISA）是计算机软件与硬件之间的接口规范。它回答“程序员能看到什么”：有哪些指令、指令如何编码、支持哪些寻址方式、有多少个通用寄存器、支持哪些数据类型、I/O 如何编址等。编译器只需面向 ISA 生成代码，不必关心底层电路如何实现。',
      'ISA 规定的内容是“机器级程序员可见”的部分：指令格式与操作码、寻址方式、通用寄存器的数量与位宽、数据类型与表示、程序计数器 PC、条件码/标志位、I/O 编址方式（统一编址或独立编址）、异常与中断的响应约定等。',
      '微架构（microarchitecture）则是 ISA 的具体硬件实现：流水线级数与超标量宽度、Cache 的容量/组织/映射方式、控制器采用硬布线还是微程序、主频、分支预测策略等。这些细节对软件透明，不属于 ISA。同一套 ISA（如 x86-64）可以由不同厂商、不同代际的微架构实现，性能不同但都能运行相同的机器码。',
      '区分 ISA 与微架构的意义在于可移植性：只要 ISA 相同，目标代码就能在不同实现上运行；而微架构决定性能、功耗与成本。考试中常见的陷阱是把“Cache 大小”“流水线深度”当成 ISA 的内容，实际上它们属于微架构。',
      '补充：指令字长可以是变长或定长，这属于 ISA 的指令格式约定；而取指需要几个时钟周期、是否采用流水线，则是微架构问题。',
    ],
    points: [
      'ISA 是软硬件接口，规定程序员可见的机器属性。',
      '属于 ISA：指令格式、寻址方式、寄存器、数据类型、PC、条件码、I/O 编址。',
      '不属于 ISA：Cache 容量与映射、流水线级数、控制器类型、主频。',
      '同一 ISA 可有多种微架构实现，机器码兼容但性能不同。',
      '变长/定长指令字长属于 ISA；取指节拍与流水实现属于微架构。',
    ],
  },
  viz: 'array',
  vizData: {
    cells: [1, 1, 0, 0],
    steps: [
      {
        text: '给定四项特性，需要判断哪些属于 ISA。',
        cells: [],
        highlight: [],
      },
      {
        text: '指令格式 instruction_format 是软件可见约定，属于 ISA，记 1。',
        cells: [1],
        highlight: [0],
      },
      {
        text: '寻址方式 addressing_mode 属于 ISA，记 1。',
        cells: [1, 1],
        highlight: [1],
      },
      {
        text: 'Cache 容量 cache_size 属于微架构实现细节，记 0。',
        cells: [1, 1, 0],
        highlight: [2],
      },
      {
        text: '流水线级数 pipeline_depth 属于微架构，记 0。',
        cells: [1, 1, 0, 0],
        highlight: [3],
      },
      {
        text: '结果 [1,1,0,0]：ISA 规定接口，微架构决定实现。',
        cells: [1, 1, 0, 0],
        highlight: [0, 1, 2, 3],
      },
    ],
  },
  exercise: {
    kind: 'function',
    id: 'co-isa-01',
    title: '判断特性属于 ISA 还是微架构',
    statement:
      '实现 solve(items)。items 是由特性标识组成的字符串数组，请逐项判断它是否属于 ISA，' +
      '属于返回 1，属于微架构实现细节返回 0，返回值顺序与输入一致。' +
      '属于 ISA 的标识：instruction_format（指令格式）、addressing_mode（寻址方式）、' +
      'gpr_count（通用寄存器数量与位宽）、data_type（数据类型）、pc（程序计数器）、' +
      'condition_code（条件码）、io_addressing（I/O 编址方式）。' +
      '属于微架构的标识：cache_size（Cache 容量）、pipeline_depth（流水线级数）、' +
      'controller_type（控制器实现方式）、clock_freq（主频）、cache_mapping（Cache 映射方式）。' +
      "例如 solve(['instruction_format','cache_size']) 返回 [1,0]。",
    entry: 'solve',
    starter: STARTER,
    language: 'js',
    tests: [
      { name: '指令格式与 Cache 容量', args: [['instruction_format', 'cache_size']], expected: [1, 0] },
      { name: '寻址方式与寄存器', args: [['addressing_mode', 'gpr_count']], expected: [1, 1] },
      { name: '微架构三项', args: [['pipeline_depth', 'controller_type', 'clock_freq']], expected: [0, 0, 0] },
      { name: '数据类型与 PC', args: [['data_type', 'pc']], expected: [1, 1] },
      { name: '条件码与 I/O 编址', args: [['condition_code', 'io_addressing']], expected: [1, 1] },
      { name: 'Cache 映射方式', args: [['cache_mapping']], expected: [0] },
      { name: '混合顺序', args: [['clock_freq', 'instruction_format', 'cache_mapping', 'pc']], expected: [0, 1, 0, 1] },
      { name: '全部可见特性', args: [['instruction_format', 'addressing_mode', 'gpr_count', 'data_type', 'pc', 'condition_code', 'io_addressing']], expected: [1, 1, 1, 1, 1, 1, 1] },
      { name: '全部微架构特性', args: [['cache_size', 'pipeline_depth', 'controller_type', 'clock_freq', 'cache_mapping']], expected: [0, 0, 0, 0, 0] },
    ],
    hints: [
      '把可见特性放进一个 Set，遍历 items 用 has 判断即可。',
      '规定 7 个可见标识与 5 个微架构标识；题目只使用这些标识。',
      '返回 items.map(x => visible.has(x) ? 1 : 0)。',
    ],
  },
  quiz: [
    {
      id: 'co-isa-q1',
      stem: '下列哪一项属于指令集体系结构（ISA）规定的内容？',
      options: ['Cache 的容量', '流水线的级数', '通用寄存器的数量与位宽', '主频'],
      answer: 2,
      explain: '通用寄存器的数量与位宽对程序员可见，属于 ISA；Cache 容量、流水线级数、主频属于微架构实现。',
      syllabusId: 'C-CO-04-08',
    },
    {
      id: 'co-isa-q2',
      stem: '关于 ISA 与微架构的关系，正确的是？',
      options: ['同一 ISA 只能有一种微架构实现', 'ISA 相同则性能一定相同', '同一 ISA 可有多种微架构实现，机器码保持兼容', '微架构决定指令格式'],
      answer: 2,
      explain: 'ISA 是接口约定，微架构是实现方式；同一 ISA 可由不同微架构实现，性能不同但机器码兼容。',
      syllabusId: 'C-CO-04-08',
    },
    {
      id: 'co-isa-q3',
      stem: '下列哪一项通常不属于 ISA 的内容？',
      options: ['寻址方式', '条件码', 'I/O 编址方式', 'Cache 映射方式'],
      answer: 3,
      explain: 'Cache 映射方式是微架构细节，对程序员透明；寻址方式、条件码、I/O 编址方式都属于 ISA。',
      syllabusId: 'C-CO-04-08',
    },
  ],
};