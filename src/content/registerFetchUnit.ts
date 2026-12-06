import type { UnitContent } from './types';

const STARTER = `// CPU 取指周期与间址周期的寄存器变化。初始 MAR、MDR、IR 均为 -1。
// 取指周期：MAR = PC；MDR = mem[MAR]；IR = MDR；PC = PC + 1。
// 每个间址周期：MDR = mem[MAR]；MAR = MDR（IR 与 PC 不变）。
// 返回 [pc, mar, mdr, ir]（取指 + indirectSteps 次间址之后的值）。
function solve(pc, mem, indirectSteps) {
  // TODO: 按取指周期与间址周期的顺序更新四个寄存器
  return [pc, -1, -1, -1];
}
`;

export const registerFetchUnit: UnitContent = {
  id: 'co-register-fetch',
  title: '寄存器功能与取指、间址周期',
  course: '计算机组成原理',
  chapter: '中央处理器',
  level: 'basic',
  summary:
    'CPU 中 PC 存放待取指令的地址，MAR 存放要访问的主存地址，MDR 暂存与主存交换的数据，IR 存放当前正在执行的指令，PSW 存放状态标志，SP 指向栈顶。取指周期依次完成 MAR←PC、MDR←M(MAR)、IR←MDR、PC←PC+1；间址周期再用 MDR←M(MAR)、MAR←MDR 取得操作数有效地址。',
  syllabus: [
    {
      syllabusId: 'C-CO-05-02',
      text: '寄存器功能（通用/PC/IR/MAR/MDR/PSW/SP）',
    },
  ],
  explain: {
    paragraphs: [
      'CPU 内部有一组寄存器，按用途可分为通用寄存器和专用寄存器。通用寄存器（如 AX、BX 等）供程序员存放操作数与中间结果；专用寄存器各有固定职责：PC（程序计数器）存放将要取出的下一条指令地址，IR（指令寄存器）存放当前正在执行的指令，MAR（存储器地址寄存器）存放要访问的主存单元地址，MDR（存储器数据寄存器）暂存从主存读出或写入主存的数据。',
      '此外，PSW（程序状态字）保存运算结果的状态标志（进位、溢出、零、符号等）和中断/模式信息；SP（栈指针）指向运行栈栈顶。CPU 通过 MAR 与 MDR 和主存交互：MAR 的位数决定可寻址空间，MDR 的位数通常等于存储字长。理解每个寄存器的“来龙去脉”是分析指令周期和数据通路的基础。',
      '取指周期是每条指令执行的第一步。以单总线 CPU 为例：PC 的内容送到 MAR（MAR←PC），该地址经地址总线送到主存；主存读出指令字送到 MDR（MDR←M(MAR)）；MDR 的内容送到 IR（IR←MDR），此时 CPU 才“看懂”当前指令；同时 PC 自动加 1（PC←PC+1），指向下一条指令。这个顺序体现了 PC 提供地址、MAR 锁定地址、MDR 传输数据、IR 保存指令的分工。',
      '若指令采用间接寻址，取指后还要进入间址周期取得操作数的有效地址。间址周期通常先用当前形式地址（已在 MAR 中或由指令给出）访问主存，把读出的有效地址送入 MDR，再送入 MAR（MDR←M(MAR)，MAR←MDR）。这样下一次访存时，MAR 中就是真正的操作数地址。IR 在间址周期保持不变，PC 也不再变化。',
      '本单元用数组 mem 模拟主存，下标为地址、元素为该地址存放的字。初始约定 MAR、MDR、IR 三个寄存器都为 -1，取指周期按 MAR←PC、MDR←mem[MAR]、IR←MDR、PC←PC+1 更新；之后每执行一次间址，按 MDR←mem[MAR]、MAR←MDR 更新。最终返回 [pc, mar, mdr, ir]，用于检查四个寄存器在各阶段的值是否符合数据通路。',
    ],
    points: [
      'PC 存放下一条要取出的指令地址。',
      'MAR 存放要访问的主存地址，MDR 暂存与主存交换的数据。',
      'IR 存放当前正在执行的指令。',
      '取指：MAR←PC，MDR←M(MAR)，IR←MDR，PC←PC+1。',
      '间址：MDR←M(MAR)，MAR←MDR；IR 与 PC 不变。',
      'PSW 存状态标志，SP 指向栈顶。',
    ],
  },
  viz: 'array',
  vizData: {
    cells: [0, 5, -1, -1],
    steps: [
      {
        text: '初始 PC = 0，主存 mem = [5, 7, 9]，MAR = MDR = IR = -1。',
        cells: [0, -1, -1, -1],
        highlight: [0],
      },
      {
        text: '取指第一步：MAR←PC，MAR 变为 0，锁定要访问的地址。',
        cells: [0, 0, -1, -1],
        highlight: [1],
      },
      {
        text: '取指第二步：MDR←M(MAR)，MDR 变为 mem[0] = 5。',
        cells: [0, 0, 5, -1],
        highlight: [2],
      },
      {
        text: '取指第三步：IR←MDR，IR 变为 5；随后 PC←PC+1 变为 1。',
        cells: [1, 0, 5, 5],
        highlight: [0, 3],
      },
    ],
  },
  exercise: {
    kind: 'function',
    id: 'co-register-fetch-01',
    title: '模拟取指与间址周期的寄存器变化',
    statement:
      '实现 solve(pc, mem, indirectSteps)，返回 [pc, mar, mdr, ir]。初始 MAR = MDR = IR = -1（不是 0）。取指周期严格按 MAR = PC；MDR = mem[MAR]；IR = MDR；PC = PC + 1 顺序更新。随后执行 indirectSteps 次间址周期，每次严格按 MDR = mem[MAR]；MAR = MDR 更新，IR 与 PC 保持不变。indirectSteps ≥ 0，mem 下标可容纳访问到的地址。',
    entry: 'solve',
    starter: STARTER,
    language: 'js',
    tests: [
      {
        name: '仅取指（pc=0）',
        args: [0, [5, 7, 9], 0],
        expected: [1, 0, 5, 5],
      },
      {
        name: '仅取指（pc=2）',
        args: [2, [0, 0, 9], 0],
        expected: [3, 2, 9, 9],
      },
      {
        name: '一次间址',
        args: [1, [9, 2, 8], 1],
        expected: [2, 2, 2, 2],
      },
      {
        name: '两次间址',
        args: [0, [1, 2, 3], 2],
        expected: [1, 2, 2, 1],
      },
      {
        name: '自指向地址的间址',
        args: [0, [0], 1],
        expected: [1, 0, 0, 0],
      },
      {
        name: '取指四次间址以外的普通情况',
        args: [3, [4, 5, 6, 1, 7], 1],
        expected: [4, 1, 1, 1],
      },
    ],
    hints: [
      '三个寄存器初始值都是 -1，不要漏掉初始化。',
      '取指周期先 MAR←PC，再 MDR←mem[MAR]，再 IR←MDR，最后 PC←PC+1。',
      '间址周期先 MDR←mem[MAR]，再 MAR←MDR；顺序颠倒会得到错误地址。',
      'IR 在间址周期不再变化。',
    ],
  },
  quiz: [
    {
      id: 'co-register-fetch-q1',
      stem: '取指周期开始时，CPU 首先把 PC 的内容送入哪个寄存器？',
      options: ['IR', 'MAR', 'MDR', 'PSW'],
      answer: 1,
      explain:
        '取指第一步是 MAR←PC，用 MAR 锁定要访问的主存地址；随后主存把指令字送到 MDR，再送到 IR。',
      syllabusId: 'C-CO-05-02',
    },
    {
      id: 'co-register-fetch-q2',
      stem: '存放当前正在执行指令的寄存器是？',
      options: ['PC', 'IR', 'MAR', 'SP'],
      answer: 1,
      explain:
        'PC 存放下一条待取指令的地址，IR 存放已经从主存取出的当前指令，MAR 存放访存地址。',
      syllabusId: 'C-CO-05-02',
    },
    {
      id: 'co-register-fetch-q3',
      stem: '间址周期中，取得有效地址后下一步通常是把有效地址送入？',
      options: ['PC', 'IR', 'MAR', 'PSW'],
      answer: 2,
      explain:
        '间址周期先用形式地址访存，把读出的有效地址经 MDR 送入 MAR，为随后的执行周期访存做好准备。',
      syllabusId: 'C-CO-05-02',
    },
  ],
};