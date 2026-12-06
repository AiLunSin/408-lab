import type { UnitContent } from './types';

const STARTER = `// 高级语言程序到机器级可执行代码通常经历四个阶段：
//   0 = 预处理：展开头文件、宏替换、条件编译，输出 .i 文件；
//   1 = 编译：词法/语法/语义分析并优化，翻译成汇编语言，输出 .s 文件；
//   2 = 汇编：把汇编语言翻译成机器指令，输出可重定位目标文件 .o；
//   3 = 链接：合并多个目标文件与库，重定位符号地址，输出可执行文件。
// solve(tokens)：tokens 是阶段动作/产物标识数组，返回同长度阶段编号数组。
// 题目只会给出下面列出的标识。
function solve(tokens) {
  // TODO: 返回每个动作/产物所属的阶段编号
  return [-1];
}
`;

export const coHl2MachineUnit: UnitContent = {
  id: 'co-hl2machine',
  title: '高级语言与机器级代码的对应',
  course: '计算机组成原理',
  chapter: '指令系统',
  level: 'advanced',
  summary:
    '高级语言程序到机器级可执行代码一般经历预处理、编译、汇编、链接四个阶段：预处理展开头文件与宏，编译把高级语言翻译成汇编语言，汇编把汇编语言翻译成机器指令并生成可重定位目标文件，链接把多个目标文件与库合并、重定位符号后生成可执行文件。',
  syllabus: [
    {
      syllabusId: 'C-CO-04-07',
      text: '高级语言与机器级代码对应',
    },
  ],
  explain: {
    paragraphs: [
      '高级语言程序不能直接被硬件执行，需要经过一套翻译工具链转换为机器级目标代码。典型的四阶段流程是：预处理（preprocessing）→ 编译（compilation）→ 汇编（assembly）→ 链接（linking）。理解每个阶段的输入输出与职责，是分析“程序如何变成机器指令”的基础。',
      '预处理阶段处理以 # 开头的预处理指令：用 #include 把头文件内容展开插入源文件，用 #define 做宏替换，处理条件编译 #if/#ifdef 等，并删除注释。预处理器的输出仍是源程序形态，通常得到扩展名为 .i 的文件。',
      '编译阶段对预处理后的源程序进行词法分析、语法分析、语义分析与优化，最终生成汇编语言程序（.s 文件）。汇编语言是机器指令的符号化表示，用助记符表示操作码、用符号表示地址，仍然不是机器可执行的二进制码。',
      '汇编阶段由汇编器（assembler）把汇编语言翻译成机器语言指令，生成可重定位目标文件（.o 或 .obj）。目标文件包含机器码、数据、符号表与重定位信息，但其中的外部符号地址和最终装载地址尚未确定。',
      '链接阶段由链接器（linker）把一个或多个目标文件与库函数（如 printf）合并，完成符号解析与地址重定位，生成可执行文件（如 a.out 或 .exe）。之后加载器把可执行文件装入内存，程序才能运行。',
      '编译器面向指令集体系结构（ISA）生成指令，并遵循应用二进制接口（ABI）约定寄存器使用、参数传递和栈帧布局。同一段 C 代码可在不同 ISA 上编译出不同的机器指令序列，但语义一致。',
    ],
    points: [
      '四阶段顺序：预处理 → 编译 → 汇编 → 链接。',
      '预处理：展开头文件与宏、条件编译，输出 .i。',
      '编译：高级语言翻译成汇编语言，输出 .s。',
      '汇编：汇编语言翻译成机器指令，输出可重定位目标文件 .o。',
      '链接：合并目标文件与库、重定位符号，生成可执行文件。',
    ],
  },
  viz: 'array',
  vizData: {
    cells: [0, 1, 2, 3],
    steps: [
      {
        text: '给定四个动作：宏展开、生成汇编、汇编成目标文件、生成可执行文件。',
        cells: [],
        highlight: [],
      },
      {
        text: '宏展开属于预处理阶段，记 0。',
        cells: [0],
        highlight: [0],
      },
      {
        text: '生成汇编代码属于编译阶段，记 1。',
        cells: [0, 1],
        highlight: [1],
      },
      {
        text: '汇编成目标文件属于汇编阶段，记 2。',
        cells: [0, 1, 2],
        highlight: [2],
      },
      {
        text: '生成可执行文件属于链接阶段，记 3。',
        cells: [0, 1, 2, 3],
        highlight: [3],
      },
      {
        text: '结果 [0,1,2,3]：预处理 → 编译 → 汇编 → 链接。',
        cells: [0, 1, 2, 3],
        highlight: [0, 1, 2, 3],
      },
    ],
  },
  exercise: {
    kind: 'function',
    id: 'co-hl2machine-01',
    title: '判断动作所属的编译阶段',
    statement:
      '实现 solve(tokens)。tokens 是编译流程中的动作或产物标识数组，请返回同长度阶段编号数组：' +
      '0 = 预处理，1 = 编译，2 = 汇编，3 = 链接。' +
      '预处理标识：expand_macro（宏展开）、include_header（展开头文件）、conditional_compile（条件编译）。' +
      '编译标识：syntax_analysis（语法分析）、generate_assembly（生成汇编代码）、optimize_code（代码优化）、' +
      'semantic_check（语义检查）。' +
      '汇编标识：assemble_to_object（汇编成目标文件）、translate_mnemonic（助记符转机器码）。' +
      '链接标识：resolve_symbol（解析外部符号）、relocate_address（重定位地址）、' +
      'link_library（链接库函数）、produce_executable（生成可执行文件）。' +
      "例如 solve(['expand_macro','produce_executable']) 返回 [0,3]。",
    entry: 'solve',
    starter: STARTER,
    language: 'js',
    tests: [
      { name: '宏展开与生成可执行文件', args: [['expand_macro', 'produce_executable']], expected: [0, 3] },
      { name: '头文件展开与条件编译', args: [['include_header', 'conditional_compile']], expected: [0, 0] },
      { name: '生成汇编与代码优化', args: [['generate_assembly', 'optimize_code']], expected: [1, 1] },
      { name: '语法分析与语义检查', args: [['syntax_analysis', 'semantic_check']], expected: [1, 1] },
      { name: '汇编成目标文件与助记符转换', args: [['assemble_to_object', 'translate_mnemonic']], expected: [2, 2] },
      { name: '解析符号与重定位', args: [['resolve_symbol', 'relocate_address']], expected: [3, 3] },
      { name: '链接库函数', args: [['link_library']], expected: [3] },
      {
        name: '完整流水线动作',
        args: [['expand_macro', 'optimize_code', 'assemble_to_object', 'link_library']],
        expected: [0, 1, 2, 3],
      },
      {
        name: '四阶段混合',
        args: [['include_header', 'syntax_analysis', 'translate_mnemonic', 'resolve_symbol', 'conditional_compile']],
        expected: [0, 1, 2, 3, 0],
      },
    ],
    hints: [
      '预处理关注头文件、宏、条件编译；编译关注分析、优化、生成汇编。',
      '汇编把助记符变成机器码并得到 .o；链接处理符号、重定位、库与可执行文件。',
      '用四个 Set 分别存放各阶段标识，遍历 tokens 查表。',
    ],
  },
  quiz: [
    {
      id: 'co-hl2machine-q1',
      stem: '把高级语言翻译成汇编语言发生在哪个阶段？',
      options: ['预处理', '编译', '汇编', '链接'],
      answer: 1,
      explain: '编译阶段完成词法、语法、语义分析与优化，并生成汇编语言程序（.s）。',
      syllabusId: 'C-CO-04-07',
    },
    {
      id: 'co-hl2machine-q2',
      stem: '宏展开、头文件包含和条件编译属于哪个阶段？',
      options: ['预处理', '编译', '汇编', '链接'],
      answer: 0,
      explain: '这些以 # 开头的处理由预处理器完成，输出预处理后的源程序（.i）。',
      syllabusId: 'C-CO-04-07',
    },
    {
      id: 'co-hl2machine-q3',
      stem: '将多个目标文件与库函数合并、完成符号解析与地址重定位的是？',
      options: ['预处理器', '编译器', '汇编器', '链接器'],
      answer: 3,
      explain: '链接器把目标文件与库合并，解析外部符号并重定位地址，最终生成可执行文件。',
      syllabusId: 'C-CO-04-07',
    },
  ],
};