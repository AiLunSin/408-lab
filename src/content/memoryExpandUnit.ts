import type { UnitContent } from './types';

const STARTER = `// 主存容量扩展：用若干同规格存储芯片组成目标主存。
// 参数：totalWords 为目标主存的字数，wordBits 为字长；
//       chipWords 为单片芯片的字数，chipBits 为单片芯片的位数。
// 返回：所需芯片总数；若无法按整片扩展（字或位不能整除）返回 -1。
function solve(totalWords, wordBits, chipWords, chipBits) {
  // TODO: 分别计算字扩展倍数与位扩展倍数，不能整除时返回 -1
  return chipWords;
}
`;

export const memoryExpandUnit: UnitContent = {
  id: 'co-memory-expand',
  title: '主存容量扩展：字扩展与位扩展',
  course: '计算机组成原理',
  chapter: '存储系统',
  level: 'advanced',
  summary:
    '用较小芯片组成大主存时，位扩展增加字长（数据线），字扩展增加存储单元数（地址线 + 片选）。所需芯片数 =（目标字数 / 单片字数）×（目标字长 / 单片位宽）。',
  syllabus: [
    {
      syllabusId: 'C-CO-03-06',
      text: '主存容量扩展（位扩展、字扩展、字位同时扩展）',
    },
  ],
  explain: {
    paragraphs: [
      '单个存储芯片的容量有限，实际主存由多片芯片扩展而成。扩展方式有三种：位扩展、字扩展、字位同时扩展。位扩展解决“字长不够”，字扩展解决“单元数不够”。',
      '位扩展：多片芯片共用地址线和片选信号，数据线分别接 CPU 数据总线的不同位段，从而把每片的 1 位、4 位等拼成 8 位、16 位、32 位字长。此时芯片数是 目标字长 / 单片位宽。',
      '字扩展：多片芯片的数据线并接在同一数据总线上，用高位地址经译码器产生片选信号，选择当前访问哪一片。此时芯片数是 目标字数 / 单片字数，地址线在高位增加。',
      '字位同时扩展：先做位扩展满足字长，再对“芯片组”做字扩展满足容量。总芯片数 =（目标字数 / 单片字数）×（目标字长 / 单片位宽）。若任一方向不能整除，则无法用整数片芯片精确组成。',
      '易错点：不要把“字数”和“字节数”混用；单位不同时应先统一。片选译码所需地址位数 = log₂(芯片组数)。例如 64K×8 主存用 16K×4 芯片时，需要 (64/16)×(8/4)=4×2=8 片。',
    ],
    points: [
      '位扩展：增加字长，芯片数 = 目标字长 / 单片位宽。',
      '字扩展：增加单元数，芯片数 = 目标字数 / 单片字数。',
      '字位同时扩展：两个倍数相乘。',
      '不能整除时无法用整数片芯片完成扩展。',
    ],
  },
  viz: 'array',
  vizData: {
    cells: [64, 8, 16, 4, 8],
    steps: [
      { text: '目标主存 64K×8 位，选用 16K×4 位芯片。', cells: [64, 8, 16, 4, 0], highlight: [0, 1, 2, 3] },
      { text: '位扩展：8 / 4 = 2 片并排，把 4 位拼成 8 位。', cells: [64, 8, 16, 4, 2], highlight: [1, 3, 4] },
      { text: '字扩展：64K / 16K = 4 组，需要 4 组芯片组。', cells: [64, 8, 16, 4, 4], highlight: [0, 2, 4] },
      { text: '总芯片数 = 2 × 4 = 8 片，片选需 log₂4 = 2 根高位地址。', cells: [64, 8, 16, 4, 8], highlight: [4] },
    ],
  },
  exercise: {
    kind: 'function',
    id: 'co-memory-expand-01',
    title: '计算主存扩展所需芯片数',
    statement:
      '实现 solve(totalWords, wordBits, chipWords, chipBits)：目标主存容量为 totalWords×wordBits，单片芯片容量为 chipWords×chipBits（均为正整数）。返回所需芯片总数；若字数或字长不能整除，返回 -1。',
    entry: 'solve',
    starter: STARTER,
    language: 'js',
    tests: [
      { name: '位扩展：64K×8 用 64K×1', args: [65536, 8, 65536, 1], expected: 8 },
      { name: '字位同时扩展：64K×32 用 32K×8', args: [65536, 32, 32768, 8], expected: 8 },
      { name: '纯位扩展：1K×16 用 1K×4', args: [1024, 16, 1024, 4], expected: 4 },
      { name: '纯字扩展：4K×8 用 1K×8', args: [4096, 8, 1024, 8], expected: 4 },
      { name: '字数不能整除', args: [1000, 8, 256, 8], expected: -1 },
      { name: '字长不能整除', args: [1024, 12, 1024, 8], expected: -1 },
    ],
    hints: [
      '先判断 totalWords % chipWords 与 wordBits % chipBits 是否都为 0。',
      '任一不整除就返回 -1。',
      '否则返回 (totalWords / chipWords) * (wordBits / chipBits)。',
    ],
  },
  quiz: [
    {
      id: 'q1',
      stem: '位扩展主要用于解决？',
      options: ['存储单元数不足', '字长（数据位数）不足', '地址线过多', '读写速度过快'],
      answer: 1,
      explain: '位扩展让多片芯片共用地址、分接数据线，从而把单片位宽拼成更长的字长。',
      syllabusId: 'C-CO-03-06',
    },
    {
      id: 'q2',
      stem: '64K×8 的主存用 16K×4 的芯片组成，需要多少片？',
      options: ['4 片', '8 片', '16 片', '32 片'],
      answer: 1,
      explain: '(64K/16K)×(8/4)=4×2=8 片；字扩展 4 组、位扩展每组 2 片。',
      syllabusId: 'C-CO-03-06',
    },
    {
      id: 'q3',
      stem: '字扩展时，新增的高位地址线通常用来做什么？',
      options: ['接数据总线', '经译码器产生片选信号', '直接接电源', '提高时钟频率'],
      answer: 1,
      explain: '字扩展通过高位地址译码产生片选信号，选择当前访问的芯片组。',
      syllabusId: 'C-CO-03-06',
    },
  ],
};