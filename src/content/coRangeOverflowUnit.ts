import type { UnitContent } from './types';

const STARTER = `// 各码制表示范围：给定机器字长 bits（位）与码制类型 type，返回该码制能表示的整数范围 [min, max]。
// type 取值：'unsigned'（无符号）、'sign-magnitude'（原码）、
//            'ones-complement'（反码）、'twos-complement'（补码）。
// 例如 type='unsigned'、bits=8 时返回 [0, 255]；
//      type='twos-complement'、bits=8 时返回 [-128, 127]。
function solve(type, bits) {
  // TODO: 根据码制类型套用范围公式，注意原码/反码正负对称，补码负端多一个数
  return [0, 0];
}
`;

export const coRangeOverflowUnit: UnitContent = {
  id: 'co-range-overflow',
  title: '码制表示范围与溢出综合',
  course: '计算机组成原理',
  chapter: '数据的表示和运算',
  level: 'advanced',
  summary:
    'n 位二进制在不同码制下能表示的整数范围不同：无符号为 0 ~ 2ⁿ−1；原码与反码为 −(2ⁿ⁻¹−1) ~ 2ⁿ⁻¹−1（正负对称，含 +0/−0）；补码为 −2ⁿ⁻¹ ~ 2ⁿ⁻¹−1（负端多表示一个最小负数，且没有 −0）。运算结果超出范围即发生溢出。',
  syllabus: [
    {
      syllabusId: 'C-CO-02-18',
      text: '各码制表示范围与数据溢出综合',
    },
  ],
  explain: {
    paragraphs: [
      '码制的选择决定了 n 位二进制串的整数解释方式。设字长为 n，无符号数把全部 n 位都当作数值位，范围是 0 到 2ⁿ−1，共 2ⁿ 个数。n=8 时即 0~255。',
      '原码用最高位作符号位（0 正 1 负），其余 n−1 位表示绝对值，因此能表示 −(2ⁿ⁻¹−1) 到 +(2ⁿ⁻¹−1)。由于存在 +0（000…0）和 −0（100…0）两个零，它比无符号少了两个编码。',
      '反码的正数与原码相同，负数则是其绝对值的 n 位按位取反。反码同样有 +0 和 −0 两个零，表示范围与原码一致：−(2ⁿ⁻¹−1) 到 2ⁿ⁻¹−1。',
      '补码是计算机中最常用的整数表示：负数的补码等于其反码末位加一，等价于 2ⁿ − |x|。补码消除了 −0，把多出来的那个编码分配给最小负数 −2ⁿ⁻¹，因此范围是 −2ⁿ⁻¹ 到 2ⁿ⁻¹−1。n=8 时即 −128~127。补码的最小负数取负仍然得到自身，这是它“不对称”的体现。',
      '移码（偏置码）通常用于浮点数的阶码，它把真值加上一个偏置量 2ⁿ⁻¹，使编码按无符号顺序排列，便于比较大小。移码与补码的表示范围在数值上相同（都是 −2ⁿ⁻¹ ~ 2ⁿ⁻¹−1），但位模式不同：移码的符号位与补码相反。',
      '判断溢出的关键是“结果是否超出该码制的可表示范围”。例如 8 位补码计算 127+1，数学上是 128，超过最大值 127，发生上溢；−128−1 得到 −129，低于最小值 −128，发生下溢。做题时先确认字长与码制，再套用范围公式。',
    ],
    points: [
      '无符号：0 ~ 2ⁿ−1。',
      '原码/反码：−(2ⁿ⁻¹−1) ~ 2ⁿ⁻¹−1，存在 +0 与 −0。',
      '补码：−2ⁿ⁻¹ ~ 2ⁿ⁻¹−1，无 −0，负端多一个最小负数。',
      '移码范围与补码数值相同，但符号位与补码相反，用于阶码比较。',
      '结果超出该码制范围即溢出；补码最小负数取负仍为自身。',
    ],
  },
  viz: 'array',
  vizData: {
    cells: [0, 255, -128, 127, -127, 127, -127, 127],
    steps: [
      {
        text: '以 8 位字长为例，逐一看四种码制的最小值与最大值。',
        cells: [0, 255, -128, 127, -127, 127, -127, 127],
        highlight: [],
      },
      {
        text: '无符号 8 位：全部 8 位都是数值位，范围 0 ~ 255。',
        cells: [0, 255, -128, 127, -127, 127, -127, 127],
        highlight: [0, 1],
      },
      {
        text: '补码 8 位：消除 −0，负端多出 −128，范围 −128 ~ 127。',
        cells: [0, 255, -128, 127, -127, 127, -127, 127],
        highlight: [2, 3],
      },
      {
        text: '原码与反码：正负对称且各有 ±0，范围 −127 ~ 127。',
        cells: [0, 255, -128, 127, -127, 127, -127, 127],
        highlight: [4, 5, 6, 7],
      },
      {
        text: '对比可知：补码比原码/反码多表示一个 −128，这正是补码被广泛采用的原因之一。',
        cells: [0, 255, -128, 127, -127, 127, -127, 127],
        highlight: [2, 3, 4, 5],
      },
    ],
  },
  exercise: {
    kind: 'function',
    id: 'co-range-overflow-01',
    title: '计算各码制的表示范围',
    statement:
      '实现 solve(type, bits)，返回字长为 bits 时该码制能表示的整数范围 [min, max]。' +
      "type 为 'unsigned'（无符号）、'sign-magnitude'（原码）、'ones-complement'（反码）或 'twos-complement'（补码）。" +
      "例如 solve('unsigned', 8) 返回 [0,255]，solve('twos-complement', 8) 返回 [-128,127]，" +
      "solve('sign-magnitude', 4) 返回 [-7,7]。返回长度为 2 的数组 [最小值, 最大值]。",
    entry: 'solve',
    starter: STARTER,
    language: 'js',
    tests: [
      { name: '无符号8位', args: ['unsigned', 8], expected: [0, 255] },
      { name: '补码8位', args: ['twos-complement', 8], expected: [-128, 127] },
      { name: '反码8位', args: ['ones-complement', 8], expected: [-127, 127] },
      { name: '原码8位', args: ['sign-magnitude', 8], expected: [-127, 127] },
      { name: '无符号16位', args: ['unsigned', 16], expected: [0, 65535] },
      { name: '补码16位', args: ['twos-complement', 16], expected: [-32768, 32767] },
      { name: '原码4位', args: ['sign-magnitude', 4], expected: [-7, 7] },
      { name: '补码12位', args: ['twos-complement', 12], expected: [-2048, 2047] },
    ],
    hints: [
      '无符号：max = 2^bits − 1，min = 0。',
      '原码/反码：max = 2^(bits−1) − 1，min = −max。',
      '补码：max = 2^(bits−1) − 1，min = −2^(bits−1)。',
      '注意 JS 的幂运算优先级，写负号时要加括号，如 -(2 ** (bits - 1))。',
    ],
  },
  quiz: [
    {
      id: 'co-range-overflow-q1',
      stem: '8 位补码能表示的整数范围是？',
      options: ['0 ~ 255', '−127 ~ 127', '−128 ~ 127', '−128 ~ 128'],
      answer: 2,
      explain: '补码消除 −0，负端多表示一个最小负数 −2ⁿ⁻¹；n=8 时即 −128~127。',
      syllabusId: 'C-CO-02-18',
    },
    {
      id: 'co-range-overflow-q2',
      stem: '原码与反码为什么比补码少表示一个负数？',
      options: [
        '因为它们没有符号位',
        '因为它们都有 +0 和 −0 两个零编码，浪费了一个编码',
        '因为它们的字长更短',
        '因为它们只能表示正数',
      ],
      answer: 1,
      explain: '原码和反码存在 +0 与 −0 两个零，浪费一个编码；补码没有 −0，把该编码留给最小负数。',
      syllabusId: 'C-CO-02-18',
    },
    {
      id: 'co-range-overflow-q3',
      stem: '8 位补码计算 127 + 1 的结果会怎样？',
      options: [
        '得到 128，正常',
        '发生上溢，超出 8 位补码最大值 127',
        '得到 −128，且不发生溢出',
        '结果自动扩展为 16 位',
      ],
      answer: 1,
      explain: '8 位补码最大值为 127，127+1=128 超出范围，发生上溢，硬件结果会回绕为 −128。',
      syllabusId: 'C-CO-02-18',
    },
  ],
};