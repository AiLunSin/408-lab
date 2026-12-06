import type { UnitContent } from './types';

const STARTER = `// 解析 IEEE 754 单精度浮点数的三个字段。
// bits 是 32 位无符号整数形式的位串（0 ~ 2^32-1）。
// 返回 [sign, biasedExp, fraction, hidden]：
//   sign       符号位（0 正 1 负）
//   biasedExp  8 位阶码的移码值（未减 127）
//   fraction   23 位尾数（小数域）的整数值
//   hidden     规格化数（1 <= E <= 254）为 1，否则为 0
function solve(bits) {
  // TODO: 用无符号右移和掩码拆出符号、阶码、尾数
  return [0, 0, bits, 0];
}
`;

export const floatFormatUnit: UnitContent = {
  id: 'co-float-format',
  title: 'IEEE 754 单精度浮点数表示',
  course: '计算机组成原理',
  chapter: '数据的表示和运算',
  level: 'advanced',
  summary:
    '单精度浮点数由 1 位符号、8 位阶码和 23 位尾数组成，阶码偏移量为 127。规格化数（E=1~254）含隐藏位 1，真值为 (-1)^s×1.M×2^(E-127)；E=0 为非规格化数或零，E=255 表示无穷或 NaN。',
  syllabus: [
    {
      syllabusId: 'C-CO-02-10',
      text: '浮点数表示（阶码、尾数、规格化、隐藏位）',
    },
  ],
  explain: {
    paragraphs: [
      'IEEE 754 单精度浮点数用 32 位表示：1 位符号 s、8 位阶码 E、23 位尾数（小数域）M。符号位 0 为正、1 为负；阶码采用移码表示，偏移量（偏置）为 127。',
      '规格化数的真值 = (-1)^s × 1.M × 2^(E−127)，其中整数部分的 1 是隐藏位，不存储在 32 位中，因此 23 位尾数实际提供 24 位有效精度。',
      '阶码 E 的取值决定数的类型：E 在 1~254 之间表示规格化数；E=0 表示非规格化数或零；E=255 表示无穷大（M=0）或 NaN（M≠0）。非规格化数的隐藏位为 0，真值为 (-1)^s × 0.M × 2^-126。',
      '把位串拆成字段时：s = bits >>> 31；E = (bits >>> 23) & 0xFF；M = bits & 0x7FFFFF。这些运算需要把 bits 当作 32 位无符号整数，并使用无符号右移，避免符号位扩展。',
      '单精度可表示的范围约为 ±3.4×10^38，最小规格化正数约为 1.18×10^-38，最小非规格化正数为 2^-149。理解字段划分是浮点加减、规格化与舍入计算的基础。',
    ],
    points: [
      '单精度格式：1 位符号 + 8 位阶码 + 23 位尾数。',
      '阶码偏移量为 127，E 是移码值。',
      '规格化数隐藏位为 1，真值为 (-1)^s×1.M×2^(E−127)。',
      'E=0 为非规格化数或零，E=255 为无穷或 NaN。',
      '尾数 M 是小数域，不含隐藏位。',
    ],
  },
  viz: 'array',
  vizData: {
    cells: [0, 127, 0, 1],
    steps: [
      {
        text: '0x3F800000 = 0011 1111 1000 0000 0000 0000 0000 0000。',
        cells: [0, 0, 0, 0],
        highlight: [],
      },
      {
        text: '最高位符号 s = 0，表示正数。',
        cells: [0, 0, 0, 0],
        highlight: [0],
      },
      {
        text: '中间 8 位阶码 E = 0111 1111 = 127，偏移 127 后指数为 0。',
        cells: [0, 127, 0, 0],
        highlight: [1],
      },
      {
        text: '低 23 位尾数 M = 0；规格化数隐藏位为 1。',
        cells: [0, 127, 0, 1],
        highlight: [2, 3],
      },
      {
        text: '真值 = +1.0 × 2^0 = 1.0，所以 0x3F800000 表示 1.0。',
        cells: [0, 127, 0, 1],
        highlight: [0, 1, 2, 3],
      },
    ],
  },
  exercise: {
    kind: 'function',
    id: 'co-float-format-01',
    title: '拆分 IEEE 754 单精度浮点数的字段',
    statement:
      '实现 solve(bits)：bits 是以 32 位无符号整数形式给出的单精度浮点位串（0 ~ 2^32-1）。返回 [sign, biasedExp, fraction, hidden]：sign 为符号位（0 或 1）；biasedExp 为 8 位阶码的移码值（不减去 127）；fraction 为 23 位尾数（小数域）的整数值；hidden 在规格化数（1 ≤ biasedExp ≤ 254）时为 1，否则为 0。',
    entry: 'solve',
    starter: STARTER,
    language: 'js',
    tests: [
      { name: '1.0（0x3F800000）', args: [1065353216], expected: [0, 127, 0, 1] },
      { name: '10.0（0x41200000）', args: [1092616192], expected: [0, 130, 2097152, 1] },
      { name: '负的 π（0xC0490FDB）', args: [3226013659], expected: [1, 128, 4788187, 1] },
      { name: '+0（0x00000000）', args: [0], expected: [0, 0, 0, 0] },
      { name: '-0（0x80000000）', args: [2147483648], expected: [1, 0, 0, 0] },
      { name: '+无穷（0x7F800000）', args: [2139095040], expected: [0, 255, 0, 0] },
      { name: '0.5（0x3F000000）', args: [1056964608], expected: [0, 126, 0, 1] },
      { name: '最小非规格化正数（0x00000001）', args: [1], expected: [0, 0, 1, 0] },
    ],
    hints: [
      '符号位：bits >>> 31。',
      '阶码：先右移 23 位，再与 0xFF 按位与。',
      '尾数：与 0x7FFFFF 按位与。',
      'hidden 只在 1 ≤ E ≤ 254 时为 1。',
    ],
  },
  quiz: [
    {
      id: 'co-float-format-q1',
      stem: 'IEEE 754 单精度浮点数的阶码占多少位，偏移量是多少？',
      options: ['7 位，偏移 64', '8 位，偏移 127', '8 位，偏移 128', '11 位，偏移 1023'],
      answer: 1,
      explain: '单精度为 1+8+23 位，阶码 8 位，采用移码，偏移量为 2^7−1=127。',
      syllabusId: 'C-CO-02-10',
    },
    {
      id: 'co-float-format-q2',
      stem: '关于单精度规格化数的隐藏位，下列说法正确的是？',
      options: [
        '隐藏位存放在阶码最低位',
        '隐藏位为 1，等价于尾数整数部分为 1',
        '隐藏位为 0，只对非规格化数有效',
        '隐藏位存放在符号位与阶码之间',
      ],
      answer: 1,
      explain: '规格化数的尾数为 1.M，整数部分的 1 是隐藏位，不单独存储，因此实际精度为 24 位。',
      syllabusId: 'C-CO-02-10',
    },
    {
      id: 'co-float-format-q3',
      stem: '单精度浮点数阶码 E=255 时，该数表示？',
      options: ['规格化数', '非规格化数', '零', '无穷大或 NaN'],
      answer: 3,
      explain: 'E=255 为特殊值：尾数为 0 表示无穷大，尾数非 0 表示 NaN。',
      syllabusId: 'C-CO-02-10',
    },
  ],
};