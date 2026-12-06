import type { UnitContent } from './types';

const STARTER = `// 计算各数据寻址方式的有效地址 EA 与操作数。
// mode: 'immediate' | 'direct' | 'indirect' | 'register' |
//       'register-indirect' | 'base' | 'index' | 'relative'
// A: 形式地址（指令中的地址字段）；R: 寄存器内容（base/index/relative 时作为基址、变址或 PC）；
// mem: 主存数组，mem[i] 表示地址 i 的内容，越界按 0 处理。
// 返回 [ea, operand, accessCount]：
//   ea 为有效地址（立即/寄存器寻址无 EA，用 -1 表示）；
//   operand 为取到的操作数；
//   accessCount 为取操作数需要访问主存的次数。
//   immediate: ea=-1, operand=A, accessCount=0
//   direct: ea=A, operand=mem[A], accessCount=1
//   indirect: ea=mem[A], operand=mem[ea], accessCount=2
//   register: ea=-1, operand=R, accessCount=0
//   register-indirect: ea=R, operand=mem[R], accessCount=1
//   base / index / relative: ea=R+A, operand=mem[ea], accessCount=1
function solve(mode, A, R, mem) {
  // TODO: 按寻址方式计算 EA、操作数与访存次数
  return [-1, 0, 0];
}
`;

export const addressingModeUnit: UnitContent = {
  id: 'co-addressing-mode',
  title: '数据寻址方式与有效地址计算',
  course: '计算机组成原理',
  chapter: '指令系统',
  level: 'advanced',
  summary:
    '数据寻址方式决定指令如何找到操作数。立即数直接在指令中，寄存器寻址操作数在寄存器中，直接寻址 EA = A，间接寻址 EA = mem[A]，寄存器间接寻址 EA = R，基址/变址寻址 EA = R + A，相对寻址 EA = PC + A。不同方式的主存访问次数不同。',
  syllabus: [
    {
      syllabusId: 'C-CO-04-04',
      text: '指令寻址与数据寻址方式',
    },
  ],
  explain: {
    paragraphs: [
      '数据寻址方式解决“操作数在哪里”的问题。指令中的地址字段通常记为形式地址 A，真正的主存地址称为有效地址 EA。不同寻址方式的核心区别，就是 EA 如何由 A、寄存器内容和主存内容计算出来。',
      '立即寻址：操作数直接放在指令的地址字段中，取操作数不需要访问主存，EA 没有意义。寄存器寻址：操作数放在通用寄存器中，指令给出寄存器编号，也不需要访问主存。这两种方式速度最快，但立即数范围受指令字长限制，寄存器数量也有限。',
      '直接寻址：EA = A，按形式地址直接访问主存一次取出操作数。间接寻址：EA = mem[A]，先访问主存读出真正的地址，再按该地址访问主存取操作数，因此需要两次访存，速度较慢但寻址范围大。寄存器间接寻址：EA = R，地址在寄存器中，只需访问主存一次。',
      '基址寻址与变址寻址都属于“寄存器内容 + 形式地址”：EA = R + A。基址寻址中 R 是基址寄存器，程序执行期间基址不变、形式地址可变，便于程序浮动和重定位；变址寻址中 R 是变址寄存器，形式地址不变、变址值可变，便于数组和循环访问。相对寻址以程序计数器 PC 为基准，EA = PC + A，其中 A 通常是有符号偏移量，便于指令在内存中浮动。',
      '计算题要特别注意：直接寻址访问主存 1 次；间接寻址访问主存 2 次；寄存器间接、基址、变址、相对寻址访问主存 1 次；立即寻址和寄存器寻址访问主存 0 次。另外，取指阶段本身也要访问主存，但题目通常只问“取操作数”的访存次数，需按题面口径作答。',
    ],
    points: [
      '立即寻址：操作数在指令中，EA 无意义，访存 0 次。',
      '直接寻址：EA = A，访存 1 次。',
      '间接寻址：EA = mem[A]，访存 2 次，寻址范围大。',
      '寄存器间接寻址：EA = R，访存 1 次。',
      '基址/变址/相对寻址：EA = R + A（相对寻址 R 为 PC），访存 1 次。',
    ],
  },
  viz: 'array',
  vizData: {
    cells: [3, 1, 2, 77, 200, 0],
    steps: [
      {
        text: '设形式地址 A = 1，主存 mem[1] = 2，mem[2] = 300，寄存器 R = 100。',
        cells: [3, 1, 2, 77, 200, 0],
        highlight: [1, 2],
      },
      {
        text: '直接寻址：EA = A = 1，操作数 = mem[1] = 2，访存 1 次。',
        cells: [3, 1, 2, 77, 200, 0],
        highlight: [1, 2],
      },
      {
        text: '间接寻址：EA = mem[1] = 2，操作数 = mem[2] = 300，访存 2 次。',
        cells: [3, 1, 2, 77, 200, 0],
        highlight: [2, 3],
      },
      {
        text: '基址/变址：EA = R + A = 100 + 1 = 101，再从 mem[101] 取操作数，访存 1 次。',
        cells: [3, 1, 2, 77, 200, 0],
        highlight: [4],
      },
      {
        text: '立即寻址操作数就是 A = 1，寄存器寻址操作数就是 R = 100，均不访存。',
        cells: [3, 1, 2, 77, 200, 0],
        highlight: [1, 4],
      },
    ],
  },
  exercise: {
    kind: 'function',
    id: 'co-addressing-mode-01',
    title: '计算数据寻址的有效地址、操作数与访存次数',
    statement:
      '实现 solve(mode, A, R, mem)，返回 [ea, operand, accessCount]。mode 取值与规则：immediate → ea=-1、operand=A、accessCount=0；direct → ea=A、operand=mem[A]；indirect → ea=mem[A]、operand=mem[ea]、accessCount=2；register → ea=-1、operand=R、accessCount=0；register-indirect → ea=R、operand=mem[R]；base/index/relative → ea=R+A、operand=mem[ea]。除 immediate、register、indirect 外，其余访存次数均为 1；mem 越界时按 0 处理。',
    entry: 'solve',
    starter: STARTER,
    language: 'js',
    tests: [
      { name: '立即寻址', args: ['immediate', 42, 7, []], expected: [-1, 42, 0] },
      {
        name: '直接寻址',
        args: ['direct', 3, 0, [100, 200, 300, 400]],
        expected: [3, 400, 1],
      },
      {
        name: '间接寻址（两次访存）',
        args: ['indirect', 1, 0, [5, 2, 300, 0, 0, 999]],
        expected: [2, 300, 2],
      },
      { name: '寄存器寻址', args: ['register', 0, 99, []], expected: [-1, 99, 0] },
      {
        name: '寄存器间接寻址',
        args: ['register-indirect', 0, 2, [0, 0, 77]],
        expected: [2, 77, 1],
      },
      {
        name: '基址寻址',
        args: ['base', 10, 100, Array.from({ length: 111 }, (_, i) => (i === 110 ? 5 : 0))],
        expected: [110, 5, 1],
      },
      {
        name: '变址寻址',
        args: ['index', 4, 100, Array.from({ length: 105 }, (_, i) => (i === 104 ? 8 : 0))],
        expected: [104, 8, 1],
      },
      {
        name: '相对寻址（偏移为负）',
        args: ['relative', -2, 200, Array.from({ length: 199 }, (_, i) => (i === 198 ? 9 : 0))],
        expected: [198, 9, 1],
      },
    ],
    hints: [
      '立即寻址的操作数就是形式地址 A，寄存器寻址的操作数就是 R。',
      '间接寻址需要先读地址、再读操作数，共访存 2 次。',
      '基址、变址、相对寻址统一为 EA = R + A。',
      'mem 越界时用 0 代替，避免 undefined。',
      '返回数组顺序为 [ea, operand, accessCount]。',
    ],
  },
  quiz: [
    {
      id: 'co-addressing-mode-q1',
      stem: '立即寻址方式的操作数存放在哪里？',
      options: ['主存的地址字段所指单元', '指令的地址字段中', '通用寄存器中', '程序计数器 PC 中'],
      answer: 1,
      explain: '立即寻址的操作数直接包含在指令中，取操作数不需要访问主存。',
      syllabusId: 'C-CO-04-04',
    },
    {
      id: 'co-addressing-mode-q2',
      stem: '间接寻址方式取操作数通常需要访问主存几次？',
      options: ['0 次', '1 次', '2 次', '3 次'],
      answer: 2,
      explain:
        '间接寻址先按形式地址访问主存读出有效地址，再按有效地址访问主存取操作数，因此需要 2 次访存。',
      syllabusId: 'C-CO-04-04',
    },
    {
      id: 'co-addressing-mode-q3',
      stem: '变址寻址的有效地址计算公式是？',
      options: [
        'EA = A',
        'EA = mem[A]',
        'EA = (变址寄存器) + A',
        'EA = PC + mem[A]',
      ],
      answer: 2,
      explain:
        '变址寻址把变址寄存器内容与形式地址相加得到有效地址；形式地址不变、变址值可变，适合数组与循环访问。',
      syllabusId: 'C-CO-04-04',
    },
  ],
};