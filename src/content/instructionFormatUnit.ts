import type { UnitContent } from './types';

const STARTER = `// 指令格式 = 操作码 + 地址码。
// opBits: 操作码位数；addrCount: 地址码个数（0/1/2/3）；addrBits: 每个地址码的位数。
// 返回 [instructionBits, maxInstructions, addressSpace]：
// - instructionBits：整条指令的位数 = opBits + addrCount * addrBits；
// - maxInstructions：操作码能区分的最多指令数 = 2^opBits；
// - addressSpace：一个地址码能表示的地址数 = 2^addrBits；addrCount 为 0 时记为 0。
function solve(opBits, addrCount, addrBits) {
  // TODO: 分别计算指令总位数、最多指令数与寻址空间
  return [0, 0, 0];
}
`;

export const instructionFormatUnit: UnitContent = {
  id: 'co-instruction-format',
  title: '指令格式与操作码/地址码',
  course: '计算机组成原理',
  chapter: '指令系统',
  level: 'basic',
  summary:
    '一条指令由操作码和地址码组成：操作码指出做什么操作，地址码给出操作数或操作数地址。按地址码个数分为零、一、二、三地址指令。操作码有 k 位时最多区分 2^k 条指令；每个地址码有 m 位时可表示的地址范围为 2^m；指令总位数 = 操作码位数 + 地址码个数 × 每个地址码位数。',
  syllabus: [
    {
      syllabusId: 'C-CO-04-01',
      text: '指令格式（操作码+地址码，零/一/二/三地址）',
    },
  ],
  explain: {
    paragraphs: [
      '指令是 CPU 执行的基本单位，一条指令通常由操作码字段和地址码字段两部分组成。操作码（OP）指明指令要完成的操作，如加法、取数、转移；地址码给出操作数本身或操作数所在地址，也可能给出下一条指令的地址。',
      '按一条指令中地址码的个数，可分为零地址、一地址、二地址和三地址指令。零地址指令没有地址码，常见于堆栈型计算机的栈顶操作（如栈顶两数相加）或空操作、停机等；一地址指令只有一个地址码，常用于单操作数运算或隐含一个操作数；二地址指令有两个地址码，是最常见的双操作数形式；三地址指令有三个地址码，可分别给出两个源操作数和一个目的地址。',
      '操作码位数决定指令系统的规模：若操作码固定为 k 位，则最多可表示 2^k 条不同的指令。地址码位数决定寻址能力：每个地址码有 m 位时，可直接表示的地址编号有 2^m 个，即寻址空间为 2^m。整条指令的总位数等于操作码位数加上所有地址码位数之和。',
      '设计指令格式时要在指令字长、操作种类和寻址范围之间权衡：操作码位数越多，可支持的指令越多，但留给地址码的位数越少，寻址范围越小；地址码越多，一条指令能直接表达的操作数越多，但指令字长也会增加。实际机器常采用变长指令或操作码扩展技术来缓解这一矛盾。',
      '本单元约定：操作码位数 opBits，地址码个数 addrCount（0、1、2、3），每个地址码位数 addrBits。整条指令位数 = opBits + addrCount × addrBits；最多指令数 = 2^opBits；每个地址码的寻址空间 = 2^addrBits，特别地 addrCount = 0 时不存在地址码，寻址空间记为 0。',
    ],
    points: [
      '指令 = 操作码 + 地址码；地址码个数可分零/一/二/三地址指令。',
      '操作码 k 位 → 最多 2^k 条指令。',
      '地址码 m 位 → 寻址空间 2^m。',
      '指令总位数 = 操作码位数 + 地址码个数 × 每个地址码位数。',
      '零地址指令没有地址码，寻址空间记为 0。',
    ],
  },
  viz: 'array',
  vizData: {
    cells: [4, 2, 6, 16],
    steps: [
      {
        text: '操作码 4 位，最多区分 2⁴ = 16 条指令。',
        cells: [4, 2, 6, 0],
        highlight: [0],
      },
      {
        text: '采用二地址指令，每条指令有 2 个地址码。',
        cells: [4, 2, 6, 0],
        highlight: [1],
      },
      {
        text: '每个地址码 6 位，可表示 2⁶ = 64 个地址。',
        cells: [4, 2, 6, 64],
        highlight: [2],
      },
      {
        text: '指令总位数 = 4 + 2×6 = 16 位。',
        cells: [4, 2, 6, 16],
        highlight: [3],
      },
    ],
  },
  exercise: {
    kind: 'function',
    id: 'co-instruction-format-01',
    title: '计算指令总位数、最多指令数与寻址空间',
    statement:
      '实现 solve(opBits, addrCount, addrBits)，返回 [instructionBits, maxInstructions, addressSpace]。instructionBits = opBits + addrCount × addrBits；maxInstructions = 2^opBits；addressSpace = 2^addrBits；当 addrCount 为 0（零地址指令）时 addressSpace 记为 0。',
    entry: 'solve',
    starter: STARTER,
    language: 'js',
    tests: [
      { name: '4 位操作码、二地址、6 位地址码', args: [4, 2, 6], expected: [16, 16, 64] },
      { name: '8 位操作码、零地址指令', args: [8, 0, 0], expected: [8, 256, 0] },
      { name: '6 位操作码、一地址、8 位地址码', args: [6, 1, 8], expected: [14, 64, 256] },
      { name: '12 位操作码、三地址、4 位地址码', args: [12, 3, 4], expected: [24, 4096, 16] },
      { name: '5 位操作码、二地址、5 位地址码', args: [5, 2, 5], expected: [15, 32, 32] },
      { name: '1 位操作码、一地址、1 位地址码', args: [1, 1, 1], expected: [2, 2, 2] },
    ],
    hints: [
      '整条指令位数 = opBits + addrCount * addrBits。',
      '最多指令数 = 2 的 opBits 次方。',
      'addressSpace = 2 的 addrBits 次方，但 addrCount 为 0 时返回 0。',
    ],
  },
  quiz: [
    {
      id: 'co-instruction-format-q1',
      stem: '操作码固定为 6 位，则该指令系统最多可区分多少条指令？',
      options: ['6', '12', '36', '64'],
      answer: 3,
      explain: '6 位操作码有 2⁶ = 64 种编码，因此最多区分 64 条指令。',
      syllabusId: 'C-CO-04-01',
    },
    {
      id: 'co-instruction-format-q2',
      stem: '一条二地址指令中包含几个地址码字段？',
      options: ['0 个', '1 个', '2 个', '3 个'],
      answer: 2,
      explain: '二地址指令有两个地址码字段，通常分别给出两个操作数（或源操作数与目的地址）。',
      syllabusId: 'C-CO-04-01',
    },
    {
      id: 'co-instruction-format-q3',
      stem: '若每个地址码为 10 位，则一个地址码可直接表示的地址数是多少？',
      options: ['10', '20', '100', '1024'],
      answer: 3,
      explain: 'm 位地址码可表示 2^m 个地址，m = 10 时为 2¹⁰ = 1024。',
      syllabusId: 'C-CO-04-01',
    },
  ],
};