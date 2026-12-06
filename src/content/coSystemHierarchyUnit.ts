import type { UnitContent } from './types';

const STARTER = `// 计算机系统层次结构分类：
//   0 = 硬件层
//   1 = 操作系统层
//   2 = 语言处理/软件层
// solve(items)：items 是系统组成标识数组，返回同长度的类别编号数组。
// 题目只会给出下面列出的标识。
function solve(items) {
  // TODO: 返回每个标识所属的类别编号
  return items.map(() => -1);
}
`;

export const coSystemHierarchyUnit: UnitContent = {
  id: 'co-system-hierarchy',
  title: '计算机系统层次结构',
  course: '计算机组成原理',
  chapter: '计算机系统概述',
  level: 'basic',
  summary:
    '计算机系统由硬件与软件组成，呈层次结构：最底层是硬件（CPU、主存、寄存器、I/O 设备），其上是操作系统层（系统调用、存储管理、设备驱动），再上是语言处理与应用程序层（汇编器、编译器、高级语言）。层次结构逐级抽象，下层为上层提供支撑，上层屏蔽下层细节。',
  syllabus: [
    {
      syllabusId: 'C-CO-01-02',
      text: '计算机系统层次结构',
    },
  ],
  explain: {
    paragraphs: [
      '计算机系统是硬件与软件的有机结合。硬件是看得见、摸得着的物理设备，软件是运行在硬件上的程序与数据。二者相互依存，缺一不可。',
      '从层次结构看，最底层是硬件层：CPU、主存储器、寄存器、I/O 设备等。硬件提供最原始的计算与存储能力，是上层软件运行的物理基础。',
      '硬件之上是操作系统层。操作系统统一管理系统资源，向上通过系统调用提供接口，向下管理 CPU、内存与设备，是应用程序与硬件之间的桥梁。',
      '再向上是语言处理与应用程序层：汇编器把汇编语言翻译成机器语言，编译器把高级语言翻译成机器语言或中间代码，最终由硬件执行。越是上层，抽象程度越高，越接近人的表达习惯。',
      '层次结构的核心思想是逐级抽象：下层为上层提供服务，上层无需了解下层的实现细节。这种分层降低了系统复杂度，使各层可以独立演化。',
    ],
    points: [
      '计算机系统 = 硬件 + 软件，二者相互依存。',
      '硬件层：CPU、主存、寄存器、I/O 设备，是最底层的物理基础。',
      '操作系统层：通过系统调用对外提供接口，向下管理资源。',
      '语言处理/软件层：汇编器、编译器把程序翻译成机器可执行形式。',
      '层次结构逐级抽象，下层支撑上层，上层屏蔽下层细节。',
    ],
  },
  viz: 'array',
  vizData: {
    cells: [0, 1, 2],
    steps: [
      {
        text: '从下到上：硬件层记 0，操作系统层记 1，语言处理/软件层记 2。',
        cells: [],
        highlight: [],
      },
      {
        text: 'CPU、主存、寄存器、I/O 设备属于硬件层，记 0。',
        cells: [0],
        highlight: [0],
      },
      {
        text: '系统调用、存储管理、设备驱动属于操作系统层，记 1。',
        cells: [0, 1],
        highlight: [1],
      },
      {
        text: '汇编器、编译器、高级语言属于语言处理/软件层，记 2。',
        cells: [0, 1, 2],
        highlight: [2],
      },
      {
        text: '层次结构逐级抽象：下层支撑上层，上层隐藏下层细节。',
        cells: [0, 1, 2],
        highlight: [0, 1, 2],
      },
    ],
  },
  exercise: {
    kind: 'function',
    id: 'co-system-hierarchy-01',
    title: '系统组成按层次归类',
    statement:
      '实现 solve(items)。items 是计算机系统组成标识数组，请返回同长度的类别编号数组：' +
      '0 = 硬件层，1 = 操作系统层，2 = 语言处理/软件层。' +
      '硬件层标识：cpu（中央处理器）、main_memory（主存储器）、register（寄存器）、io_device（输入输出设备）。' +
      '操作系统层标识：system_call（系统调用）、virtual_memory_manager（存储管理）、device_driver（设备驱动）。' +
      '语言处理/软件层标识：assembler（汇编器）、compiler（编译器）、high_level_language（高级语言）。' +
      "例如 solve(['cpu','compiler']) 返回 [0,2]。",
    entry: 'solve',
    starter: STARTER,
    language: 'js',
    tests: [
      { name: 'CPU 与编译器', args: [['cpu', 'compiler']], expected: [0, 2] },
      { name: '主存与寄存器', args: [['main_memory', 'register']], expected: [0, 0] },
      { name: '系统调用与设备驱动', args: [['system_call', 'device_driver']], expected: [1, 1] },
      { name: '汇编器与高级语言', args: [['assembler', 'high_level_language']], expected: [2, 2] },
      { name: '存储管理与编译器', args: [['virtual_memory_manager', 'compiler']], expected: [1, 2] },
      { name: 'I/O 设备、系统调用与汇编器', args: [['io_device', 'system_call', 'assembler']], expected: [0, 1, 2] },
      { name: '三项混合', args: [['register', 'device_driver', 'compiler']], expected: [0, 1, 2] },
      { name: '高级语言与主存', args: [['high_level_language', 'main_memory']], expected: [2, 0] },
      { name: '系统调用与 CPU', args: [['system_call', 'cpu']], expected: [1, 0] },
    ],
    hints: [
      '具体物理部件（CPU、主存、寄存器、I/O 设备）归硬件层 0。',
      '资源管理与接口（系统调用、存储管理、设备驱动）归操作系统层 1。',
      '翻译与编程语言工具（汇编器、编译器、高级语言）归语言处理/软件层 2。',
    ],
  },
  quiz: [
    {
      id: 'co-system-hierarchy-q1',
      stem: '在计算机系统层次结构中，位于硬件层之上、为应用程序提供系统调用接口的是？',
      options: ['编译器', '操作系统', '汇编器', '高级语言'],
      answer: 1,
      explain: '操作系统位于硬件层之上，通过系统调用向上提供接口，向下管理系统资源。',
      syllabusId: 'C-CO-01-02',
    },
    {
      id: 'co-system-hierarchy-q2',
      stem: '下列哪一项属于语言处理/软件层？',
      options: ['寄存器', '设备驱动', '编译器', '主存储器'],
      answer: 2,
      explain: '编译器负责把高级语言翻译成机器可执行形式，属于语言处理/软件层；其余属于硬件层或操作系统层。',
      syllabusId: 'C-CO-01-02',
    },
    {
      id: 'co-system-hierarchy-q3',
      stem: '计算机系统采用层次结构的主要目的是？',
      options: [
        '增加硬件成本',
        '逐级抽象、降低复杂度，使各层可独立演化',
        '取消操作系统',
        '让上层直接控制物理电路',
      ],
      answer: 1,
      explain: '层次结构通过逐级抽象隐藏下层细节、降低系统复杂度，各层可独立设计演化。',
      syllabusId: 'C-CO-01-02',
    },
  ],
};