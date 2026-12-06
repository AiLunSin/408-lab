import type { UnitContent } from './types';

const STARTER = `// 整型截断与符号扩展：把 fromBits 位补码整数 value 存入 toBits 位后，按 toBits 位补码解释。
// 返回转换后的十进制值（toBits < fromBits 时截断低位，toBits >= fromBits 时符号扩展）。
function solve(value, fromBits, toBits) {
  // TODO: 先按 fromBits 位归一化，再截断或扩展，最后按补码解释
  return 0;
}
`;

export const coTypeConvertUnit: UnitContent = {
  id: 'co-type-convert',
  title: 'C 语言类型转换与内存表示',
  course: '计算机组成原理',
  chapter: '数据的表示和运算',
  level: 'advanced',
  summary:
    'C 语言整数以补码存储，类型决定位宽与是否有符号。短类型转长类型时，有符号数做符号扩展、无符号数做零扩展；长类型转短类型时直接截断低位，再按目标类型的补码解释，值可能改变。同一串二进制按 signed 与 unsigned 解释结果不同，是 408 常见的陷阱。',
  syllabus: [
    {
      syllabusId: 'C-CO-02-13',
      text: 'C 语言类型转换与内存表示',
    },
  ],
  explain: {
    paragraphs: [
      'C 语言的基本整数类型（char、short、int、long 等）在内存中都以二进制补码存储，但位宽和是否有符号由类型决定。类型转换不会改变“同一串二进制位”的本质，改变的只是如何解释这些位。理解转换的关键是：先确定源类型的位宽和符号性，再按目标类型重新解释。',
      '把较短类型转换为较长类型时：若源类型是有符号数，做符号扩展，即把高位全部补成符号位（正数补 0、负数补 1），数值不变；若源类型是无符号数，做零扩展，即高位补 0，数值也不变（因为无符号数本身非负）。例如 8 位补码 0xFF 作为 signed char 是 -1，转成 int 后仍是 -1（高位补 1）；作为 unsigned char 是 255，转成 int 后是 255（高位补 0）。',
      '把较长类型转换为较短类型时，直接截断高位、只保留低位，然后按目标类型解释。截断可能改变数值：例如 8 位 200（1100 1000）存入 4 位，只保留 1000，按 4 位补码解释为 -8。有符号与无符号之间互相转换时，若位宽相同则二进制不变，只是解释方式变化：8 位 0xFF 按 unsigned 是 255，按 signed 是 -1。',
      '整型提升（integer promotion）是另一个常考点：char、short 等小整数在参与算术运算前会先提升为 int。若小类型是无符号且 int 能表示其全部取值，则提升为 int；否则提升为 unsigned int。这会影响比较和移位的结果。此外，多字节数据在内存中的排列还涉及大小端：x86 采用小端，低字节存放在低地址。',
      '408 常考：截断与扩展后的值、signed/unsigned 比较陷阱（如 -1 < 1u 为假）、整型提升规则，以及 float 与 int 转换时的精度丢失。做题时先写出源数据的二进制，再按目标位宽截断或扩展，最后按目标符号性求值。',
    ],
    points: [
      '整数以补码存储，类型决定位宽与符号性。',
      '短→长：有符号数符号扩展，无符号数零扩展。',
      '长→短：截断低位，再按目标类型补码解释，值可能改变。',
      '同宽 signed/unsigned 互转：二进制不变，只有解释方式改变。',
      '整型提升把 char/short 提升为 int 后再运算，影响比较结果。',
    ],
  },
  viz: 'array',
  vizData: {
    cells: [200, 8, 200, 4, -8],
    steps: [
      {
        text: '以 8 位补码值 200 为例，二进制为 1100 1000。',
        cells: [200, 8],
        highlight: [0, 1],
      },
      {
        text: '存入 4 位类型时只能保留低 4 位，即 1000。',
        cells: [200, 8, 200, 4],
        highlight: [2, 3],
      },
      {
        text: '低 4 位 1000 的最高位是 1，按 4 位补码解释需减去 2^4。',
        cells: [200, 8, 200, 4, 8],
        highlight: [4],
      },
      {
        text: '8 - 16 = -8，所以截断后的值为 -8。',
        cells: [200, 8, 200, 4, -8],
        highlight: [4],
      },
      {
        text: '若反向从 4 位 -8 扩展到 8 位，符号扩展得 1111 1000，值仍为 -8。',
        cells: [-8, 8, -8],
        highlight: [0, 2],
      },
    ],
  },
  exercise: {
    kind: 'function',
    id: 'co-type-convert-01',
    title: '整型截断与符号扩展',
    statement:
      '实现 solve(value, fromBits, toBits)。value 是 fromBits 位补码表示的整数，fromBits 与 toBits 均为 1 到 30 的整数。' +
      '请模拟把 value 存入 toBits 位整型后再按补码解释的过程：若 toBits < fromBits 则截断低位；若 toBits >= fromBits 则做符号扩展。返回转换后的十进制值（相当于 C 语言把 fromBits 位有符号整型强制转换为 toBits 位有符号整型）。' +
      '例如 solve(200, 8, 4)：200 的低 4 位为 1000，按 4 位补码解释为 -8。',
    entry: 'solve',
    starter: STARTER,
    language: 'js',
    tests: [
      { name: '8 位 255 解释为 -1', args: [255, 8, 8], expected: -1 },
      { name: '8 位 -1 保持不变', args: [-1, 8, 8], expected: -1 },
      { name: '8 位 128 解释为 -128', args: [128, 8, 8], expected: -128 },
      { name: '8 位 200 截断为 4 位', args: [200, 8, 4], expected: -8 },
      { name: '8 位 127 截断为 4 位', args: [127, 8, 4], expected: -1 },
      { name: '4 位 -8 符号扩展到 8 位', args: [-8, 4, 8], expected: -8 },
      { name: '8 位 100 扩展到 16 位', args: [100, 8, 16], expected: 100 },
      { name: '8 位 -1 扩展到 16 位', args: [-1, 8, 16], expected: -1 },
    ],
    hints: [
      '先把 value 按 fromBits 位归一化到 [0, 2^fromBits) 区间，得到原始二进制对应的无符号值。',
      '若 toBits >= fromBits，说明是扩展：按 fromBits 位补码解释即可（有符号数扩展后值不变）。',
      '若 toBits < fromBits，取模 2^toBits 得到低 toBits 位，再看最高位是否为 1，决定是否减去 2^toBits。',
    ],
  },
  quiz: [
    {
      id: 'co-type-convert-q1',
      stem: '把较长整型转换为较短整型时，C 语言的通常处理是？',
      options: [
        '四舍五入到最接近的值',
        '截断高位、保留低位，再按目标类型解释',
        '自动补 0 并报错',
        '把数值取绝对值',
      ],
      answer: 1,
      explain: '长转短会截断高位、只保留低位，然后按目标类型的位宽和符号性重新解释，数值可能改变。',
      syllabusId: 'C-CO-02-13',
    },
    {
      id: 'co-type-convert-q2',
      stem: '8 位二进制 1111 1111 按 signed char 解释，其值是？',
      options: ['255', '-1', '-127', '128'],
      answer: 1,
      explain: '最高位为 1，按 8 位补码解释：255 - 256 = -1；若按 unsigned char 解释才是 255。',
      syllabusId: 'C-CO-02-13',
    },
    {
      id: 'co-type-convert-q3',
      stem: '把有符号的 short 扩展为 int 时，正确的扩展方式是？',
      options: ['零扩展，高位补 0', '符号扩展，高位补符号位', '随机补 0 或 1', '只保留低 8 位'],
      answer: 1,
      explain: '有符号数转更宽的有符号类型要做符号扩展，正数高位补 0、负数高位补 1，从而保持数值不变。',
      syllabusId: 'C-CO-02-13',
    },
  ],
};