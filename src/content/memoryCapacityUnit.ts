import type { UnitContent } from './types';

const STARTER = `// 计算按给定编址方式的最大主存容量（字节）。
// addrBits: 地址线位数，可编址单元数为 2^addrBits；
// wordBits: 字长（位），仅在按字编址时使用；
// unit: 'byte' 表示按字节编址，'word' 表示按字编址。
// 按字节编址：容量 = 2^addrBits 字节；
// 按字编址：容量 = 2^addrBits × (wordBits / 8) 字节。
function solve(addrBits, wordBits, unit) {
  // TODO: 根据编址单位计算最大主存字节数
  return 0;
}
`;

export const memoryCapacityUnit: UnitContent = {
  id: 'co-memory-capacity',
  title: '字长、编址方式与主存容量计算',
  course: '计算机组成原理',
  chapter: '计算机系统概述',
  level: 'basic',
  summary:
    '地址线为 n 位时可编址 2^n 个单元。按字节编址时每个地址对应 1 字节，最大容量 = 2^n 字节；按字编址时每个地址对应一个字，容量 = 2^n × (字长/8) 字节。20 位地址按字节编址为 1 MB，若字长为 32 位且按字编址则为 4 MB。',
  syllabus: [
    {
      syllabusId: 'C-CO-01-09',
      text: '字长、存储容量、带宽、响应时间、吞吐量',
    },
  ],
  explain: {
    paragraphs: [
      '字长是 CPU 一次能并行处理的二进制位数，通常等于通用寄存器的位数，也常等于数据总线的宽度。字长越长，一次处理的数据越多，但硬件成本也越高。存储容量则描述存储器能容纳的二进制信息总量，常用字节（B）、KB、MB、GB 表示。',
      '地址线的位数决定 CPU 能直接寻址的单元个数：n 位地址线可以产生 2^n 个不同地址，因此最多访问 2^n 个编址单元。注意“编址单元”不一定等于 1 个字节，可能是 1 个字，也可能是 1 个半字，必须看题目规定的编址方式。',
      '按字节编址时，每个地址对应 1 字节，最大容量 = 2^n × 1 B。例如 20 位地址线按字节编址，容量为 2^20 B = 1 MB。按字编址时，每个地址对应 1 个字，容量 = 2^n × 字长（字节）。例如 20 位地址线、32 位字长按字编址，容量为 2^20 × 4 B = 4 MB。',
      '单位换算要严格按 2 的幂：1 KB = 2^10 B，1 MB = 2^20 B，1 GB = 2^30 B。带宽通常指单位时间传输的位数或字节数，例如存储器带宽 = 数据宽度 × 传输频率；响应时间和吞吐量则分别衡量单次操作延迟与单位时间完成的请求数，不要与容量混淆。',
      '计算步骤可以固定为：先由地址位数求可编址单元数 2^n；再看每个单元占多少字节（按字节为 1 B，按字为字长/8 B）；最后相乘并换算单位。容易出错的是把字长直接当作字节数、忘记按字编址要乘字长，或把 2^20 当成 10^6。',
    ],
    points: [
      'n 位地址线可编址 2^n 个单元。',
      '按字节编址：容量 = 2^n 字节。',
      '按字编址：容量 = 2^n × (字长/8) 字节。',
      '1 KB = 2^10 B，1 MB = 2^20 B，1 GB = 2^30 B。',
      '20 位地址按字节编址为 1 MB；32 位字长按字编址为 4 MB。',
    ],
  },
  viz: 'array',
  vizData: {
    cells: [20, 1, 4],
    steps: [
      {
        text: '示例：地址线 20 位，可编址单元数为 2^20 = 1,048,576 个。',
        cells: [20, 1, 4],
        highlight: [0],
      },
      {
        text: '按字节编址：每个单元 1 字节，容量 = 1,048,576 B = 1 MB。',
        cells: [20, 1, 4],
        highlight: [1],
      },
      {
        text: '若字长为 32 位，则每个字 = 4 字节。',
        cells: [20, 1, 4],
        highlight: [2],
      },
      {
        text: '按字编址：容量 = 1,048,576 × 4 B = 4 MB。',
        cells: [20, 1, 4],
        highlight: [1, 2],
      },
    ],
  },
  exercise: {
    kind: 'function',
    id: 'co-memory-capacity-01',
    title: '按编址方式计算最大主存容量',
    statement:
      '实现 solve(addrBits, wordBits, unit)，返回最大主存容量（字节）。unit 为 "byte" 时按字节编址，容量 = 2^addrBits；unit 为 "word" 时按字编址，容量 = 2^addrBits × (wordBits / 8)。addrBits 为地址线位数，wordBits 为字长（位）。',
    entry: 'solve',
    starter: STARTER,
    language: 'js',
    tests: [
      { name: '16 位地址按字节编址', args: [16, 8, 'byte'], expected: 65536 },
      { name: '16 位地址、16 位字长按字编址', args: [16, 16, 'word'], expected: 131072 },
      { name: '20 位地址、32 位字长按字编址', args: [20, 32, 'word'], expected: 4194304 },
      { name: '20 位地址按字节编址', args: [20, 16, 'byte'], expected: 1048576 },
      { name: '12 位地址、8 位字长按字编址', args: [12, 8, 'word'], expected: 4096 },
      { name: '24 位地址、64 位字长按字编址', args: [24, 64, 'word'], expected: 134217728 },
    ],
    hints: [
      '可编址单元数 = 2^addrBits。',
      '按字节编址时每个单元 1 字节，直接返回 2^addrBits。',
      '按字编址时每个单元 wordBits/8 字节。',
      '用 Math.pow(2, addrBits) 或 2 ** addrBits 计算。',
    ],
  },
  quiz: [
    {
      id: 'co-memory-capacity-q1',
      stem: '20 位地址线、按字节编址时，最大主存容量是多少？',
      options: ['2 MB', '1 MB', '512 KB', '4 MB'],
      answer: 1,
      explain: '按字节编址每个地址对应 1 字节，容量 = 2^20 B = 1 MB。',
      syllabusId: 'C-CO-01-09',
    },
    {
      id: 'co-memory-capacity-q2',
      stem: '20 位地址线、字长 32 位、按字编址时，最大主存容量是多少？',
      options: ['1 MB', '2 MB', '4 MB', '8 MB'],
      answer: 2,
      explain:
        '按字编址每个地址对应 1 个字，32 位字长等于 4 字节，容量 = 2^20 × 4 B = 4 MB。',
      syllabusId: 'C-CO-01-09',
    },
    {
      id: 'co-memory-capacity-q3',
      stem: '字长通常指什么？',
      options: [
        '存储器芯片的引脚数',
        'CPU 一次能并行处理的二进制位数',
        '地址线的条数',
        '磁盘一次读写的数据块大小',
      ],
      answer: 1,
      explain: '字长是 CPU 一次能并行处理的二进制位数，通常与寄存器位数、数据总线宽度相关。',
      syllabusId: 'C-CO-01-09',
    },
  ],
};