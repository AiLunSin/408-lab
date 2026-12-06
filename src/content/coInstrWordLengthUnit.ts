import type { UnitContent } from './types';

const STARTER = `// 指令字长、存储字长与编址的关系：
// addrLines 为地址线位数，wordBytes 为存储字长（字节），mode 为编址/计量方式。
// mode === 'byte'  → 返回按字节编址的总容量（字节数）
// mode === 'word'  → 返回按字编址的总容量（字节数）
// mode === 'count' → 返回按字编址可存放的指令条数（每条指令占一个存储字）
function solve(addrLines, wordBytes, mode) {
  // TODO: 用地址位数求出地址空间，再结合字长换算容量
  return -1;
}
`;

export const coInstrWordLengthUnit: UnitContent = {
  id: 'co-instr-word-length',
  title: '指令字长、存储字长与地址空间',
  course: '计算机组成原理',
  chapter: '指令系统',
  level: 'basic',
  summary:
    '存储字长是一个存储单元存放的二进制位数，指令字长是一条指令的位数，机器字长是 CPU 一次能处理的位数，三者可以相等也可以不等。地址线 n 位决定地址空间为 2^n 个单元：按字节编址时每个地址对应 1 字节，容量为 2^n 字节；按字编址时每个地址对应 1 个字，可寻址字数为 2^n，容量为 2^n × 字长。',
  syllabus: [
    {
      syllabusId: 'C-CO-04-03',
      text: '指令字长与存储字长、机器字长关系',
    },
  ],
  explain: {
    paragraphs: [
      '指令字长是一条机器指令包含的二进制位数，由操作码字段和地址码字段等组成。存储字长是一个存储单元（一个编址单位）存放的二进制位数，通常与 MDR 位数一致。机器字长是 CPU 一次能处理的二进制位数，通常与通用寄存器位数、ALU 位数一致。三者互有联系但并不必然相等：指令字长可以是机器字长的整数倍，也可以是单字长或半字长。',
      '地址线位数 n 决定了可寻址的单元个数为 2^n，这是地址空间的上限。具体一个单元有多大，取决于编址方式：按字节编址（byte addressing）时，每个地址对应 1 个字节，总容量 = 2^n 字节；按字编址（word addressing）时，每个地址对应 1 个存储字，可寻址字数 = 2^n，总容量 = 2^n × 存储字长（字节）。',
      '例如地址线 20 位、存储字长 2 字节：按字节编址容量为 2^20 = 1 MiB，可寻址字节数 1048576；按字编址可寻址字数仍为 2^20，但总容量为 2^20 × 2 = 2 MiB。两种编址方式下地址空间个数相同，但每个地址代表的字节数不同，因此总容量不同。',
      '指令条数的计算常与存储容量结合：若每条指令占一个存储字，则按字编址可存放的指令条数 = 可寻址字数 = 2^n；若已知存储容量 C 字节、指令字长 L 字节，则最多可存放 C / L 条指令（向下取整）。注意区分“按字节编址的地址数”和“按字编址的字数”，以及“位（bit）”与“字节（Byte）”的 8 倍关系。',
      '408 常见陷阱：把存储字长当成机器字长、忽略编址单位直接相乘、地址位数与数据位数混淆、以及按字编址时仍用字节数当作地址空间。解题时先确定编址单位，再判断每个地址对应多少字节，最后用 2^地址线位数乘以单位字节数得到容量。',
    ],
    points: [
      '地址线 n 位 → 可寻址单元数 = 2^n，这是地址空间个数。',
      '按字节编址：每个地址 1 字节，容量 = 2^n 字节。',
      '按字编址：每个地址 1 个字，字数 = 2^n，容量 = 2^n × 字长（字节）。',
      '指令条数 = 存储容量 ÷ 指令字长（按字节）向下取整；每地址存一条指令时即 2^n。',
      '指令字长、存储字长、机器字长三者不一定相等，勿混为一谈。',
    ],
  },
  viz: 'array',
  vizData: {
    cells: [0, 1, 2, 3],
    steps: [
      {
        text: '2 位地址线可产生 00、01、10、11 共 2^2 = 4 个地址。',
        cells: [0, 1, 2, 3],
        highlight: [0, 1, 2, 3],
      },
      {
        text: '按字节编址：每个地址对应 1 字节，总容量 4 字节。',
        cells: [1, 1, 1, 1],
        highlight: [0, 1, 2, 3],
      },
      {
        text: '按字编址且字长 2 字节：仍是 4 个地址，每个地址 2 字节。',
        cells: [2, 2, 2, 2],
        highlight: [0, 1, 2, 3],
      },
      {
        text: '按字编址总容量 = 4 × 2 = 8 字节，是可寻址字数乘以字长。',
        cells: [2, 2, 2, 2],
        highlight: [],
      },
    ],
  },
  exercise: {
    kind: 'function',
    id: 'co-instr-word-length-01',
    title: '计算按字节/按字编址的容量与指令条数',
    statement:
      '实现 solve(addrLines, wordBytes, mode)，其中 addrLines 为地址线位数，wordBytes 为存储字长（字节）。' +
      "mode==='byte' 返回按字节编址的总容量（字节数，即 2^addrLines）；" +
      "mode==='word' 返回按字编址的总容量（字节数，即 2^addrLines × wordBytes）；" +
      "mode==='count' 返回按字编址可存放的指令条数（每条指令占一个存储字，即 2^addrLines）。" +
      "例如 solve(20, 2, 'word') 返回 2097152；solve(16, 1, 'byte') 返回 65536。",
    entry: 'solve',
    starter: STARTER,
    language: 'js',
    tests: [
      { name: '16 位地址按字节编址容量', args: [16, 1, 'byte'], expected: 65536 },
      { name: '16 位地址按字节编址与字长无关', args: [16, 4, 'byte'], expected: 65536 },
      { name: '16 位地址字长 2 字节的按字容量', args: [16, 2, 'word'], expected: 131072 },
      { name: '20 位地址字长 2 字节的按字容量', args: [20, 2, 'word'], expected: 2097152 },
      { name: '20 位地址字长 4 字节的按字容量', args: [20, 4, 'word'], expected: 4194304 },
      { name: '12 位地址可存指令条数', args: [12, 1, 'count'], expected: 4096 },
      { name: '10 位地址可存指令条数', args: [10, 4, 'count'], expected: 1024 },
      { name: '24 位地址字长 2 字节的按字容量', args: [24, 2, 'word'], expected: 33554432 },
    ],
    hints: [
      '先算单元数 = 2 ** addrLines，这是三种模式共同的地址空间个数。',
      "mode==='byte' 直接返回单元数；mode==='word' 返回单元数 * wordBytes；mode==='count' 返回单元数。",
      '注意按字节编址与字长无关，只有按字编址的容量才乘存储字长。',
    ],
  },
  quiz: [
    {
      id: 'co-instr-word-length-q1',
      stem: '地址线 20 位、存储字长 2 字节，按字编址时总容量是多少？',
      options: ['1 MiB', '2 MiB', '1 MB', '512 KiB'],
      answer: 1,
      explain: '按字编址可寻址 2^20 个字，每字 2 字节，总容量 = 2^20 × 2 = 2×2^20 字节 = 2 MiB。',
      syllabusId: 'C-CO-04-03',
    },
    {
      id: 'co-instr-word-length-q2',
      stem: '下列关于指令字长、存储字长、机器字长的说法，正确的是？',
      options: ['三者必须相等', '三者可以不等，指令字长可以是机器字长的整数倍', '机器字长一定等于存储字长', '指令字长只由操作码决定'],
      answer: 1,
      explain: '三者含义不同，可以相等也可以不等；指令字长常为机器字长的整数倍，也可是单字长或半字长。',
      syllabusId: 'C-CO-04-03',
    },
    {
      id: 'co-instr-word-length-q3',
      stem: '存储容量为 4 KiB、每条指令占 4 字节，最多可存放多少条指令？',
      options: ['1024', '2048', '4096', '512'],
      answer: 0,
      explain: '4 KiB = 4096 字节，每条指令 4 字节，4096 ÷ 4 = 1024 条。',
      syllabusId: 'C-CO-04-03',
    },
  ],
};