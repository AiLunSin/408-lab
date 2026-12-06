import type { UnitContent } from './types';

const STARTER = `// 把非负十进制整数 n 转换成 base 进制字符串（2 <= base <= 16）。
// 返回大写字母表示 10~15，例如 255 转 16 进制为 "FF"。
// TODO: 反复“除 base 取余”，余数从低位到高位产生，最后逆序拼接。
function solve(n, base) {
  return '';
}
`;

export const baseConvertUnit: UnitContent = {
  id: 'co-base-convert',
  title: '进位计数制与进制转换',
  course: '计算机组成原理',
  chapter: '数据的表示和运算',
  level: 'basic',
  summary:
    '十进制整数转任意进制用“除基取余，逆序排列”；任意进制转十进制用“按权展开求和”。本单元手写一个通用进制转换函数。',
  syllabus: [{ syllabusId: 'C-CO-02-01', text: '进位计数制及相互转换' }],
  explain: {
    paragraphs: [
      '进位计数制用“基数”和“位权”表示数值。以 r 为基数，数位从右往左的权重依次是 r⁰、r¹、r²……例如二进制 1011 = 1×2³ + 0×2² + 1×2¹ + 1×2⁰ = 11。',
      '十进制整数转 r 进制：不断用 n 除以 r，记录余数，再用商继续除，直到商为 0；最后把余数逆序排列。这就是“除基取余，逆序排列”。',
      'r 进制转十进制则按权展开求和。十六进制中 10~15 用 A~F 表示。转换时注意 0 是特殊情况，直接返回 "0"。',
    ],
    points: [
      '十进制整数转 r 进制：除基取余，逆序排列。',
      'r 进制转十进制：按权展开求和。',
      '十六进制 10~15 记为 A~F，且字母通常大写。',
      'n=0 时结果就是 "0"，不要返回空串。',
    ],
  },
  viz: 'array',
  vizData: {
    cells: [10, 5, 2, 1],
    steps: [
      { text: '把十进制 10 转二进制：10 ÷ 2 = 5 余 0（最低位）。', cells: [10, 5, 2, 1], highlight: [0] },
      { text: '5 ÷ 2 = 2 余 1；2 ÷ 2 = 1 余 0；1 ÷ 2 = 0 余 1。', cells: [10, 5, 2, 1], highlight: [1, 2] },
      { text: '余数依次为 0、1、0、1，逆序排列得到 1010。', cells: [10, 5, 2, 1], highlight: [0, 1, 2, 3] },
    ],
  },
  exercise: {
    kind: 'function',
    id: 'co-base-convert-01',
    title: '实现通用进制转换',
    statement:
      '实现 solve(n, base)：n 为非负整数，base 取值 2~16，返回 n 的 base 进制字符串（10~15 用大写 A~F）。不得使用 Number.prototype.toString(radix)，请手写除基取余。',
    entry: 'solve',
    starter: STARTER,
    language: 'js',
    tests: [
      { name: '255 转十六进制', args: [255, 16], expected: 'FF' },
      { name: '10 转二进制', args: [10, 2], expected: '1010' },
      { name: '零的特殊情况', args: [0, 2], expected: '0' },
      { name: '255 转八进制', args: [255, 8], expected: '377' },
      { name: '4095 转十六进制', args: [4095, 16], expected: 'FFF' },
      { name: '十进制保持不变', args: [100, 10], expected: '100' },
    ],
    hints: [
      '准备字符表 "0123456789ABCDEF"，下标即该位的数值。',
      '循环 while (n > 0)：余数 digits[n % base] 放到结果前面，再 n = Math.floor(n / base)。',
      '若输入为 0，直接返回 "0"。',
    ],
  },
  quiz: [
    {
      id: 'q1',
      stem: '将十进制整数转换为二进制整数，常用方法是？',
      options: ['乘 2 取整', '除 2 取余，逆序排列', '直接按位取反', '每位与 1 异或'],
      answer: 1,
      explain: '整数转换用除基取余逆序；小数转换才用乘基取整。',
      syllabusId: 'C-CO-02-01',
    },
    {
      id: 'q2',
      stem: '十进制 255 的十六进制表示是？',
      options: ['FE', 'FF', 'F0', '100'],
      answer: 1,
      explain: '255 = 15×16 + 15，两位都是 F，故为 FF。',
      syllabusId: 'C-CO-02-01',
    },
    {
      id: 'q3',
      stem: '十六进制数 A 对应的十进制值是？',
      options: ['9', '10', '11', '15'],
      answer: 1,
      explain: '十六进制中 A~F 分别对应 10~15。',
      syllabusId: 'C-CO-02-01',
    },
  ],
};