import type { UnitContent } from './types';

const STARTER = `// 返回整数 n 的 bits 位补码表示，用定长二进制字符串（高位在前）表示。
// 规则：负数按其模 2^bits 的同余正数求二进制，再补齐到 bits 位。
function solve(n, bits) {
  // TODO: 先对 2^bits 取模化为非负，再转二进制并补足 bits 位
  return n.toString(2);
}
`;

export const twosComplementUnit: UnitContent = {
  id: 'co-twos-complement',
  title: '补码表示',
  course: '计算机组成原理',
  chapter: '数据的表示和运算',
  level: 'basic',
  summary:
    '补码把减法变加法：负数用“模 2^n 同余”的正数表示，符号位参与运算。n 位补码表示范围是 −2^(n−1) ~ 2^(n−1)−1，0 的表示唯一。',
  syllabus: [{ syllabusId: 'C-CO-02-05', text: '补码表示' }],
  explain: {
    paragraphs: [
      '补码（Two’s Complement）是现代计算机表示有符号整数的标准方式。对 n 位机器数，正数的补码与原码相同；负数 X 的补码等于 2^n + X（即模 2^n 意义下的同余正数）。',
      '例如 8 位时，−1 的补码 = 2^8 − 1 = 255 = 11111111；−6 的 4 位补码 = 2^4 − 6 = 10 = 1010。最高位是符号位：0 表示非负，1 表示负。',
      '补码的核心优势是“符号位一起参与运算”，把减法统一为加法：X − Y 即 X + (−Y 的补码)，溢出时自然丢弃最高位进位，结果仍正确。',
      'n 位补码的表示范围是 −2^(n−1) ~ 2^(n−1)−1，比原码、反码多表示一个最小负数（如 8 位可表示 −128），且 0 的编码唯一（000…0）。',
      '常用快捷求法：负数的补码 = 其绝对值的原码“各位取反、末位加 1”；或从右往左，第一个 1 及其右边的 0 不变，左边各位取反。',
    ],
    points: [
      '正数补码 = 原码；负数补码 = 2^n + X（模 2^n 同余）。',
      'n 位补码范围：−2^(n−1) ~ 2^(n−1)−1。',
      '0 的补码唯一；比反码多一个最小负数。',
      '求负数补码：绝对值取反加 1（符号位也参与）。',
    ],
  },
  viz: 'array',
  vizData: {
    cells: [1, 1, 1, 1, 1, 0, 1, 0],
    steps: [
      { text: '求 −6 的 8 位补码：先写出 +6 的 8 位原码 00000110。', cells: [0, 0, 0, 0, 0, 1, 1, 0], highlight: [] },
      { text: '按位取反得到 11111001。', cells: [1, 1, 1, 1, 1, 0, 0, 1], highlight: [0, 1, 2, 3, 4, 5, 6, 7] },
      { text: '末位加 1 → 11111010，即 −6 的补码。', cells: [1, 1, 1, 1, 1, 0, 1, 0], highlight: [7] },
    ],
  },
  exercise: {
    kind: 'function',
    id: 'co-twos-complement-01',
    title: '求补码二进制串',
    statement:
      '实现 solve(n, bits)：返回整数 n 的 bits 位补码表示，使用长度为 bits 的二进制字符串（高位在左）。bits 取值 1~32。负数按模 2^bits 化为非负后转二进制并补齐前导 0。',
    entry: 'solve',
    starter: STARTER,
    language: 'js',
    tests: [
      { name: '正数 8 位', args: [5, 8], expected: '00000101' },
      { name: '负数 8 位（−1）', args: [-1, 8], expected: '11111111' },
      { name: '负数 4 位（−6）', args: [-6, 4], expected: '1010' },
      { name: '0 的 4 位', args: [0, 4], expected: '0000' },
      { name: '最大正数 8 位', args: [127, 8], expected: '01111111' },
      { name: '最小负数 8 位', args: [-128, 8], expected: '10000000' },
    ],
    hints: [
      '先计算 mod = 2 ** bits。',
      'value = ((n % mod) + mod) % mod，把任意整数化到 [0, mod-1]。',
      'value.toString(2).padStart(bits, "0") 即定长补码字符串。',
    ],
  },
  quiz: [
    {
      id: 'q1',
      stem: '8 位补码能表示的最小负整数是？',
      options: ['−127', '−128', '−255', '−256'],
      answer: 1,
      explain: 'n 位补码范围 −2^(n−1) ~ 2^(n−1)−1，8 位为 −128 ~ 127。',
      syllabusId: 'C-CO-02-05',
    },
    {
      id: 'q2',
      stem: '求负数补码的常用方法是？',
      options: [
        '绝对值原码各位取反、末位加 1',
        '符号位变 1、其余位不变',
        '绝对值原码各位取反（不加 1）',
        '直接取绝对值',
      ],
      answer: 0,
      explain: '负数补码 = 其绝对值原码按位取反后末位加 1（符号位也参与）。',
      syllabusId: 'C-CO-02-05',
    },
    {
      id: 'q3',
      stem: '补码表示中 0 的编码有几个？',
      options: ['0 个', '1 个', '2 个（+0 与 −0）', '取决于字长'],
      answer: 1,
      explain: '补码中 0 的编码唯一；原码、反码才有 +0 与 −0 两种。',
      syllabusId: 'C-CO-02-05',
    },
  ],
};