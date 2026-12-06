import type { UnitContent } from './types';

const STARTER = `// 指令类型归类：
//   0 = 数据传送  1 = 算术逻辑  2 = 移位  3 = 转移/控制  4 = 输入输出  5 = 系统
// solve(items)：items 为指令助记符数组，返回同长度类型编号数组。
function solve(items) {
  // TODO: 按助记符归类为 0~5
  return items.map(() => -1);
}
`;

export const coInstructionTypeUnit: UnitContent = {
  id: 'co-instruction-type',
  title: '指令类型：数据传送 / 算术逻辑 / 移位 / 转移控制 / 输入输出 / 系统',
  course: '计算机组成原理',
  chapter: '指令系统',
  level: 'basic',
  summary:
    '指令按功能可分为若干类型：数据传送类（MOV、LOAD、STORE、PUSH、POP、XCHG）完成数据在寄存器与存储器之间的移动；算术逻辑类（ADD、SUB、MUL、DIV、AND、OR、CMP）完成运算与比较；移位类（SHL、SHR、SAL、SAR、ROL）完成位移动；转移/控制类（JMP、JZ、CALL、RET、LOOP）改变程序执行流程；输入输出类（IN、OUT）与外部设备交换数据；系统类（HLT、INT、IRET、WAIT）用于停机、中断等系统控制。',
  syllabus: [
    {
      syllabusId: 'C-CO-04-05',
      text: '指令类型（数据传送 / 算术逻辑 / 移位 / 转移控制 / 输入输出 / 系统）',
    },
  ],
  explain: {
    paragraphs: [
      '一条指令通常由操作码和地址码组成，操作码指明“做什么”，地址码指明“对谁做”。按所完成的功能，指令可归纳为六大类型，这也是分析指令系统与编写程序的基础。',
      '数据传送类指令完成数据在寄存器、存储器、I/O 端口之间的搬移，如 MOV、LOAD、STORE、PUSH、POP、XCHG，它们不改变数据的值，只改变其存放位置。',
      '算术逻辑类指令完成加、减、乘、除等算术运算以及与、或、非、异或、比较等逻辑运算，如 ADD、SUB、MUL、DIV、AND、OR、CMP，是运算器的核心操作。',
      '移位类指令对数据进行左移、右移、算术移位或循环移位，如 SHL、SHR、SAL、SAR、ROL；转移/控制类指令改变程序的执行顺序，如 JMP（无条件转移）、JZ（条件转移）、CALL/RET（子程序调用与返回）、LOOP（循环控制）。',
      '输入输出类指令（IN、OUT）用于 CPU 与外部设备之间的数据交换；系统类指令（HLT、INT、IRET、WAIT）用于停机、中断、等待等系统级控制，通常只在特定状态（如核心态）执行。',
    ],
    points: [
      '数据传送类：MOV、LOAD、STORE、PUSH、POP、XCHG。',
      '算术逻辑类：ADD、SUB、MUL、DIV、AND、OR、CMP。',
      '移位类：SHL、SHR、SAL、SAR、ROL。',
      '转移/控制类：JMP、JZ、CALL、RET、LOOP。',
      '输入输出类：IN、OUT；系统类：HLT、INT、IRET、WAIT。',
    ],
  },
  viz: 'array',
  vizData: {
    cells: [0, 1, 2, 3, 4, 5],
    steps: [
      {
        text: '六类指令依次记 0~5：数据传送、算术逻辑、移位、转移控制、输入输出、系统。',
        cells: [0, 1, 2, 3, 4, 5],
        highlight: [0, 1, 2, 3, 4, 5],
      },
      {
        text: 'MOV、PUSH 搬运数据，属数据传送，记 0。',
        cells: [0, 1, 2, 3, 4, 5],
        highlight: [0],
      },
      {
        text: 'ADD、CMP 做运算比较，属算术逻辑，记 1；SHL、ROL 移位，记 2。',
        cells: [0, 1, 2, 3, 4, 5],
        highlight: [1, 2],
      },
      {
        text: 'JMP、CALL 改流程属转移控制(3)；IN、OUT 属输入输出(4)；HLT、INT 属系统(5)。',
        cells: [0, 1, 2, 3, 4, 5],
        highlight: [3, 4, 5],
      },
    ],
  },
  exercise: {
    kind: 'function',
    id: 'co-instruction-type-01',
    title: '指令类型归类',
    statement:
      '实现 solve(items)。items 是指令助记符数组，请返回同长度类型编号数组：' +
      '0 = 数据传送，1 = 算术逻辑，2 = 移位，3 = 转移/控制，4 = 输入输出，5 = 系统。' +
      '数据传送：MOV、LOAD、STORE、PUSH、POP、XCHG。' +
      '算术逻辑：ADD、SUB、MUL、DIV、AND、OR、CMP。' +
      '移位：SHL、SHR、SAL、SAR、ROL。' +
      '转移/控制：JMP、JZ、CALL、RET、LOOP。' +
      '输入输出：IN、OUT。系统：HLT、INT、IRET、WAIT。' +
      "例如 solve(['MOV','ADD']) 返回 [0,1]。",
    entry: 'solve',
    starter: STARTER,
    language: 'js',
    tests: [
      { name: '传送与算术', args: [['MOV', 'ADD']], expected: [0, 1] },
      { name: '移位与转移', args: [['SHL', 'JMP']], expected: [2, 3] },
      { name: '输入输出与系统', args: [['IN', 'HLT']], expected: [4, 5] },
      { name: '装载与减法', args: [['LOAD', 'SUB']], expected: [0, 1] },
      { name: '右移与调用', args: [['SHR', 'CALL']], expected: [2, 3] },
      { name: '输出与中断', args: [['OUT', 'INT']], expected: [4, 5] },
      { name: '压栈与除法', args: [['PUSH', 'DIV']], expected: [0, 1] },
      { name: '循环移位与返回', args: [['ROL', 'RET']], expected: [2, 3] },
      {
        name: '六类混合',
        args: [['MOV', 'AND', 'ROL', 'JMP', 'IN', 'HLT']],
        expected: [0, 1, 2, 3, 4, 5],
      },
    ],
    hints: [
      '只搬运数据、不改值的是数据传送类，记 0。',
      '做加减乘除或逻辑比较的记 1；做位移动的记 2。',
      '改变程序流程的记 3；IN/OUT 记 4；HLT/INT 等系统控制记 5。',
    ],
  },
  quiz: [
    {
      id: 'co-instruction-type-q1',
      stem: '把两个操作数相加并送结果的 ADD 指令属于哪一类？',
      options: ['数据传送', '算术逻辑', '移位', '输入输出'],
      answer: 1,
      explain: 'ADD 完成加法运算，属于算术逻辑类指令；数据传送类只搬移数据不运算。',
      syllabusId: 'C-CO-04-05',
    },
    {
      id: 'co-instruction-type-q2',
      stem: 'MOV、PUSH、POP 等完成数据在寄存器与存储器之间搬移的指令属于？',
      options: ['数据传送', '算术逻辑', '转移控制', '系统'],
      answer: 0,
      explain: 'MOV、PUSH、POP 只改变数据存放位置而不改变其值，属于数据传送类指令。',
      syllabusId: 'C-CO-04-05',
    },
    {
      id: 'co-instruction-type-q3',
      stem: 'HLT（停机）、INT（中断）等用于系统控制与状态切换的指令属于？',
      options: ['输入输出', '移位', '系统', '算术逻辑'],
      answer: 2,
      explain: 'HLT、INT、IRET、WAIT 用于停机、中断、等待等系统级控制，属于系统类指令，通常只在核心态执行。',
      syllabusId: 'C-CO-04-05',
    },
  ],
};