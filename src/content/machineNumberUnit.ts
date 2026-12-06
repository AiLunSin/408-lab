import type { UnitContent } from './types';

const STARTER = `// bits 是 width 位二进制位串对应的无符号整数值（0 <= bits < 2^width）。
// mode 取 'unsigned' | 'sign-magnitude' | 'ones' | 'twos'。
// 返回该位串按 mode 解释后的十进制真值：
//   unsigned：无符号数；
//   sign-magnitude：原码，最高位为符号位（1 为负），其余为绝对值；
//   ones：反码，最高位为符号位（1 为负）；
//   twos：补码，最高位为符号位（1 为负）。
// 原码中的 -0 按真值 0 处理。
function solve(bits, width, mode) {
  // TODO: 取出符号位与数值位，按不同编码规则计算真值
  return bits;
}
`;

export const machineNumberUnit: UnitContent = {
  id: 'co-machine-number',
  title: '无符号数与有符号数：真值与机器数',
  course: '计算机组成原理',
  chapter: '数据的表示和运算',
  level: 'basic',
  summary:
    '机器数是数在计算机中的二进制表示，真值是机器数所代表的实际数值。无符号数全部位都表示数值；有符号数最高位为符号位，原码、反码、补码对负数的表示不同。补码的 0 表示唯一，且加减运算可统一为加法，是现代计算机普遍采用的表示法。',
  syllabus: [
    {
      syllabusId: 'C-CO-02-02',
      text: '无符号数与有符号数、真值与机器数',
    },
  ],
  explain: {
    paragraphs: [
      '机器数是数据在计算机内部的二进制编码，通常约定字长（如 8 位、16 位）。真值是用正负号和十进制（或二进制）写出的实际数值。例如 8 位机器数 1111 1111，按无符号数解释真值为 255，按补码解释真值为 -1。',
      '无符号数把全部二进制位都当作数值位，n 位无符号数的范围是 0 ~ 2ⁿ−1。它适合表示地址、计数器、字符编码等不可能为负的量。',
      '有符号数的最高位是符号位，0 表示正、1 表示负。原码的数值位直接表示绝对值；反码对负数的数值位逐位取反；补码在反码基础上加 1。以 n 位为例：原码范围 −(2ⁿ⁻¹−1) ~ +(2ⁿ⁻¹−1)，反码范围相同，补码范围为 −2ⁿ⁻¹ ~ +(2ⁿ⁻¹−1)。',
      '原码和反码都有 +0 与 −0 两种表示（如 8 位原码 0000 0000 与 1000 0000），补码的 0 唯一。补码还能把减法转化为加法，符号位与数值位一起参加运算，因此计算机普遍用补码表示有符号整数。',
      '由机器数求真值：无符号数直接按位权展开；原码先看符号位，负数真值为 −(数值位值)；反码负数真值为 −((2ⁿ⁻¹−1) − 数值位值)；补码负数真值为 机器数无符号值 − 2ⁿ。',
    ],
    points: [
      '机器数是二进制编码，真值是它代表的实际数值。',
      '无符号数全部位表示数值，n 位范围 0 ~ 2ⁿ−1。',
      '原码、反码的 0 有两种表示；补码的 0 唯一。',
      'n 位补码范围 −2ⁿ⁻¹ ~ 2ⁿ⁻¹−1。',
      '补码负数真值 = 无符号机器数值 − 2ⁿ。',
    ],
  },
  viz: 'array',
  vizData: {
    cells: [1, 1, 0, 1],
    steps: [
      { text: '4 位机器数 1101，按不同编码解释会得到不同真值。', cells: [1, 1, 0, 1], highlight: [] },
      { text: '无符号数：1×8+1×4+0×2+1×1 = 13。', cells: [1, 1, 0, 1], highlight: [0, 1, 2, 3] },
      { text: '原码：符号位 1 表示负数，数值位 101 = 5，真值为 −5。', cells: [1, 1, 0, 1], highlight: [0] },
      { text: '反码：负数真值 = −((2³−1) − 5) = −2。', cells: [1, 1, 0, 1], highlight: [0, 1, 2, 3] },
      { text: '补码：负数真值 = 13 − 2⁴ = −3。', cells: [1, 1, 0, 1], highlight: [0, 1, 2, 3] },
      { text: '同一机器数 1101，真值可以是 13、−5、−2、−3，取决于解释方式。', cells: [1, 1, 0, 1], highlight: [] },
    ],
  },
  exercise: {
    kind: 'function',
    id: 'co-machine-number-01',
    title: '按不同编码把机器数转换为真值',
    statement:
      '实现 solve(bits, width, mode)。bits 是 width 位二进制位串对应的无符号整数值（0 ≤ bits < 2^width）；mode 为 unsigned、sign-magnitude、ones、twos 之一。返回按该方式解释后的十进制真值。原码（sign-magnitude）最高位为符号位，1 表示负数，其余位为绝对值，-0 统一返回 0；反码（ones）与补码（twos）同样约定最高位为符号位。',
    entry: 'solve',
    starter: STARTER,
    language: 'js',
    tests: [
      { name: '4 位无符号 1101', args: [13, 4, 'unsigned'], expected: 13 },
      { name: '4 位原码 1101', args: [13, 4, 'sign-magnitude'], expected: -5 },
      { name: '4 位反码 1101', args: [13, 4, 'ones'], expected: -2 },
      { name: '4 位补码 1101', args: [13, 4, 'twos'], expected: -3 },
      { name: '4 位原码 −0', args: [8, 4, 'sign-magnitude'], expected: 0 },
      { name: '4 位反码 1000', args: [8, 4, 'ones'], expected: -7 },
      { name: '4 位补码 1000', args: [8, 4, 'twos'], expected: -8 },
      { name: '4 位补码正数 0111', args: [7, 4, 'twos'], expected: 7 },
      { name: '8 位补码 1111 1111', args: [255, 8, 'twos'], expected: -1 },
      { name: '8 位原码 1000 0000', args: [128, 8, 'sign-magnitude'], expected: 0 },
    ],
    hints: [
      'half = 2^(width-1)；符号位为 1 当且仅当 bits >= half。',
      '符号位为 0 时四种编码的真值都等于 bits（原码 +0 也成立）。',
      '反码负数：rest = bits - half，真值 = −((half - 1) - rest)。',
      '补码负数：真值 = bits - 2^width。',
    ],
  },
  quiz: [
    {
      id: 'co-machine-number-q1',
      stem: '8 位补码 1111 1111 表示的真值是？',
      options: ['255', '−1', '−0', '−127'],
      answer: 1,
      explain: '补码负数真值 = 无符号值 − 2⁸ = 255 − 256 = −1。',
      syllabusId: 'C-CO-02-02',
    },
    {
      id: 'co-machine-number-q2',
      stem: '关于原码、反码、补码的 0 表示，下列说法正确的是？',
      options: [
        '三者都只有一种 0 表示',
        '原码和反码有 +0、−0 两种表示，补码的 0 唯一',
        '原码的 0 唯一，反码和补码有两种',
        '三者的 0 都有两种表示',
      ],
      answer: 1,
      explain: '原码与反码存在 +0 和 −0 两种编码，补码通过模运算使 0 只有一种表示。',
      syllabusId: 'C-CO-02-02',
    },
    {
      id: 'co-machine-number-q3',
      stem: 'n 位补码能表示的整数范围是？',
      options: ['0 ~ 2ⁿ−1', '−(2ⁿ⁻¹−1) ~ 2ⁿ⁻¹−1', '−2ⁿ⁻¹ ~ 2ⁿ⁻¹−1', '−2ⁿ ~ 2ⁿ−1'],
      answer: 2,
      explain: 'n 位补码范围是 −2ⁿ⁻¹ ~ 2ⁿ⁻¹−1，负数比正数多表示一个（最小负数）。',
      syllabusId: 'C-CO-02-02',
    },
  ],
};