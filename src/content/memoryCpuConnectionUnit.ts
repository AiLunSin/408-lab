import type { UnitContent } from './types';

const STARTER = `// 计算主存与 CPU 连接所需的存储芯片数量。
// chipAddrBits：单片芯片的片内地址线位数，片内字数 = 2^chipAddrBits；
// chipDataBits：单片芯片的数据位宽；
// totalAddrBits：主存总地址线位数，总字数 = 2^totalAddrBits；
// busDataBits：CPU 数据总线宽度。
// 返回 [chipsPerBank, banks, totalChips]：
//   chipsPerBank = busDataBits / chipDataBits（位扩展，并联芯片凑齐数据总线）；
//   banks = 2^totalAddrBits / 2^chipAddrBits（字扩展，多组芯片覆盖总地址空间）；
//   totalChips = chipsPerBank * banks。
function solve(chipAddrBits, chipDataBits, totalAddrBits, busDataBits) {
  // TODO: 分别计算位扩展、字扩展与总片数
  return [0, 0, 0];
}
`;

export const memoryCpuConnectionUnit: UnitContent = {
  id: 'co-memory-cpu-connection',
  title: '主存与 CPU 连接：位扩展、字扩展与芯片数量',
  course: '计算机组成原理',
  chapter: '存储系统',
  level: 'advanced',
  summary:
    '主存与 CPU 连接的核心是地址线、数据线和控制线的匹配。' +
    '数据总线较宽时，需要多片存储芯片并联进行“位扩展”；' +
    '总容量大于单芯片容量时，需要多组芯片进行“字扩展”。' +
    '总片数 = 每组片数 × 组数，每组片数由数据总线宽度除以芯片数据位宽决定。',
  syllabus: [
    {
      syllabusId: 'C-CO-03-07',
      text: '主存与 CPU 连接（地址线、数据线、片选与读写控制）',
    },
  ],
  explain: {
    paragraphs: [
      'CPU 与主存之间通过地址总线、数据总线和控制总线连接。' +
        '地址总线位数决定 CPU 能访问的存储单元个数，数据总线宽度决定一次能并行传送的位数，' +
        '控制总线负责读/写、片选等信号。存储芯片本身有固定的字数和位宽，' +
        '例如 16K×8 位表示片内有 16K 个单元、每个单元 8 位。',
      '当单片芯片的数据位宽小于 CPU 数据总线宽度时，需要把多片芯片并联，' +
        '让它们同时被同一个地址选中、各自提供一部分数据位，这称为位扩展。' +
        '例如数据总线 16 位、芯片为 8 位，则每组需要 2 片并联，才能一次凑齐 16 位数据。',
      '当单片芯片的容量小于主存总容量时，需要把多组芯片按地址范围排列，' +
        '用片选信号选择当前访问哪一组，这称为字扩展。' +
        '例如用 16K×8 位芯片组成 64K×8 位主存，需要 64K / 16K = 4 组，每组 1 片，共 4 片。',
      '实际系统往往同时需要位扩展和字扩展。计算步骤是：' +
        '先由数据总线宽度除以芯片数据位宽得到每组片数；' +
        '再由总字数除以单片字数得到组数（bank 数）；最后相乘得到总片数。' +
        '总字数由总地址线位数决定：2^totalAddrBits；单片字数由片内地址线位数决定：2^chipAddrBits。',
      '地址分配时，低位地址线通常直接接到所有芯片的片内地址端，' +
        '高位地址线经译码器产生片选信号，选择某一组芯片。数据线则按组内芯片的位宽依次拼接。' +
        '控制线（读/写）一般并接到所有芯片。理解“先位扩展、再字扩展”的顺序，可以避免把总片数算错。',
    ],
    points: [
      '地址线位数决定可访问单元数，数据总线宽度决定并行传送位数。',
      '位扩展：数据总线宽于芯片位宽时，多片并联凑齐数据位。',
      '字扩展：总容量大于单芯片容量时，多组芯片按地址范围排列。',
      '每组片数 = 数据总线宽度 / 芯片数据位宽。',
      '组数 = 2^总地址位数 / 2^片内地址位数；总片数 = 每组片数 × 组数。',
    ],
  },
  viz: 'array',
  vizData: {
    cells: [1, 4, 4],
    steps: [
      {
        text: '示例：用 16K×8 位芯片组成 64K×8 位主存，CPU 数据总线 8 位。',
        cells: [0, 0, 0],
        highlight: [],
      },
      {
        text: '每组片数 = 8 / 8 = 1，无需位扩展。',
        cells: [1, 0, 0],
        highlight: [0],
      },
      {
        text: '组数 = 64K / 16K = 4，需要 4 组芯片覆盖 64K 地址空间。',
        cells: [1, 4, 0],
        highlight: [1],
      },
      {
        text: '总片数 = 1 × 4 = 4 片。',
        cells: [1, 4, 4],
        highlight: [2],
      },
      {
        text: '若数据总线为 16 位，则每组 2 片并联，总片数变为 2 × 4 = 8 片。',
        cells: [2, 4, 8],
        highlight: [0, 2],
      },
    ],
  },
  exercise: {
    kind: 'function',
    id: 'co-memory-cpu-connection-01',
    title: '计算位扩展、字扩展与总片数',
    statement:
      '实现 solve(chipAddrBits, chipDataBits, totalAddrBits, busDataBits)，' +
        '返回 [chipsPerBank, banks, totalChips]。其中 chipsPerBank = busDataBits / chipDataBits' +
        '（假定整除），banks = 2^totalAddrBits / 2^chipAddrBits，totalChips = chipsPerBank × banks。' +
        '四个参数均为非负整数，且保证芯片数据位宽整除数据总线宽度、单片容量整除总容量。',
    entry: 'solve',
    starter: STARTER,
    language: 'js',
    tests: [
      {
        name: '16K×8 芯片组成 64K×8，总线 8 位',
        args: [14, 8, 16, 8],
        expected: [1, 4, 4],
      },
      {
        name: '16K×8 芯片组成 64K×16，总线 16 位',
        args: [14, 8, 16, 16],
        expected: [2, 4, 8],
      },
      {
        name: '8K×4 芯片组成 32K×8，总线 8 位',
        args: [13, 4, 15, 8],
        expected: [2, 4, 8],
      },
      {
        name: '1K×1 芯片组成 4K×8，总线 8 位',
        args: [10, 1, 12, 8],
        expected: [8, 4, 32],
      },
      {
        name: '单芯片刚好满足需求',
        args: [11, 8, 11, 8],
        expected: [1, 1, 1],
      },
      {
        name: '4K×8 芯片组成 16K×32，总线 32 位',
        args: [12, 8, 14, 32],
        expected: [4, 4, 16],
      },
      {
        name: '2K×4 芯片组成 8K×16，总线 16 位',
        args: [11, 4, 13, 16],
        expected: [4, 4, 16],
      },
    ],
    hints: [
      '先算每组片数：数据总线宽度除以芯片数据位宽。',
      '再算组数：总字数 2^totalAddrBits 除以单片字数 2^chipAddrBits。',
      '总片数等于每组片数乘以组数，不要只算其中一种扩展。',
      '可以用 2 ** n 表示 2 的 n 次方。',
    ],
  },
  quiz: [
    {
      id: 'co-memory-cpu-connection-q1',
      stem: '主存与 CPU 连接时，地址总线的位数决定了什么？',
      options: ['一次传送的数据位数', '可访问的存储单元个数', '存储芯片的读写速度', '中断优先级'],
      answer: 1,
      explain: 'n 位地址总线可以产生 2^n 个不同地址，因此决定 CPU 能直接访问的存储单元个数。',
      syllabusId: 'C-CO-03-07',
    },
    {
      id: 'co-memory-cpu-connection-q2',
      stem: '当单片存储芯片的数据位宽小于 CPU 数据总线宽度时，应采用哪种扩展方式？',
      options: ['字扩展', '位扩展', '容量扩展', '时间扩展'],
      answer: 1,
      explain: '数据位宽不足时需要多片芯片并联，各自提供部分数据位，称为位扩展。',
      syllabusId: 'C-CO-03-07',
    },
    {
      id: 'co-memory-cpu-connection-q3',
      stem: '用 16K×8 位的存储芯片组成 64K×8 位的主存，共需要多少片芯片？',
      options: ['2 片', '4 片', '8 片', '16 片'],
      answer: 1,
      explain: '数据位宽相同无需位扩展；容量需扩展 64K/16K = 4 组，因此需要 4 片。',
      syllabusId: 'C-CO-03-07',
    },
  ],
};