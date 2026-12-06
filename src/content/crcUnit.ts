import type { UnitContent } from './types';

const STARTER = `// 计算 CRC 循环冗余校验的余数。
// 参数：data 为二进制信息位字符串，poly 为生成多项式位串（最高位与最低位都是 1）。
// 返回 r 位余数字符串，r = poly.length - 1（保留前导 0）。
// TODO: 在 data 后补 r 个 0，用模 2 除法（异或）逐位消去，最后取低 r 位。
function solve(data, poly) {
  return '';
}
`;

export const crcUnit: UnitContent = {
  id: 'cn-crc',
  title: '循环冗余校验 CRC',
  course: '计算机网络',
  chapter: '数据链路层',
  level: 'advanced',
  summary:
    'CRC 在数据后补 r 个 0，用生成多项式做模 2 除法，把得到的 r 位余数作为校验码附在帧尾；接收端再除一次，余数为 0 即认为无错。',
  syllabus: [
    { syllabusId: 'C-CN-03-05', text: '循环冗余校验 CRC' },
  ],
  explain: {
    paragraphs: [
      'CRC 使用一个约定的生成多项式 G(x)，其二进制位串最高位与最低位均为 1。设 G 的位数为 k，则校验码长度 r = k - 1。',
      '发送方先在信息位后补 r 个 0，得到被除数；再用模 2 除法除以生成多项式。模 2 除法中的减法就是异或，不产生借位。除完后取 r 位余数作为 CRC 校验码，附在原始信息位之后发送。',
      '接收方把收到的“信息位 + 校验码”整体再做一次模 2 除法；若余数为全 0，则认为传输无错，否则说明出现了差错。CRC 只能检错，不能定位和纠错。',
    ],
    points: [
      '补 0 的个数 r = 生成多项式位数 - 1。',
      '模 2 除法用异或代替减法，不发生借位。',
      '发送的帧 = 信息位 + r 位余数。',
      '接收端余数为全 0 表示校验通过。',
    ],
  },
  viz: 'array',
  vizData: {
    cells: [1, 1, 0, 1, 0, 0, 0],
    steps: [
      { text: '信息位 1101，生成多项式 1011（r = 3），先补 3 个 0 得 1101000。', cells: [1, 1, 0, 1, 0, 0, 0], highlight: [0, 1, 2, 3] },
      { text: '取前 4 位 1101 与 1011 异或得 0110，把下一位拉下来继续。', cells: [0, 1, 1, 0, 0, 0, 0], highlight: [1, 2, 3] },
      { text: '重复“首位为 1 则异或生成多项式”，直到处理完所有位。', cells: [0, 0, 1, 1, 1, 0, 0], highlight: [4, 5, 6] },
      { text: '取低 3 位余数作为校验码，附在信息位后发送。', cells: [1, 1, 0, 1, 1, 1, 0], highlight: [4, 5, 6] },
    ],
  },
  exercise: {
    kind: 'function',
    id: 'cn-crc-01',
    title: '实现 CRC 余数计算',
    statement:
      '实现 solve(data, poly)：data 为二进制信息位字符串，poly 为生成多项式位串。返回 r = poly.length - 1 位的余数字符串（不足 r 位时左侧补 0）。请用模 2 除法实现。',
    entry: 'solve',
    starter: STARTER,
    language: 'js',
    tests: [
      { name: '经典例子 1101011011 / 10011', args: ['1101011011', '10011'], expected: '1110' },
      { name: '1010 / 1011', args: ['1010', '1011'], expected: '011' },
      { name: '单位信息 1 / 11', args: ['1', '11'], expected: '1' },
      { name: '保留前导 0', args: ['1100', '1011'], expected: '010' },
    ],
    hints: [
      '先构造 bits = data + "0".repeat(r) 的数组。',
      '从 i = 0 到 bits.length - poly.length，若 bits[i] 为 1，则用 poly 对 bits[i..] 逐位异或。',
      '最后取数组末尾 r 位，join 成字符串返回。',
    ],
  },
  quiz: [
    {
      id: 'q1',
      stem: 'CRC 模 2 除法中的“减法”本质上是哪种运算？',
      options: ['带借位减法', '异或', '加法', '按位与'],
      answer: 1,
      explain: '模 2 运算不考虑进位与借位，减法等价于异或。',
      syllabusId: 'C-CN-03-05',
    },
    {
      id: 'q2',
      stem: '生成多项式位数为 k 时，CRC 校验码的长度是？',
      options: ['k', 'k-1', 'k+1', '1'],
      answer: 1,
      explain: '生成多项式最高次为 k-1，故校验码（余数）为 r = k-1 位。',
      syllabusId: 'C-CN-03-05',
    },
    {
      id: 'q3',
      stem: '接收端用 CRC 校验时，判定无错的条件是？',
      options: ['余数为全 0', '余数为全 1', '商为 0', '余数等于生成多项式'],
      answer: 0,
      explain: '接收端对整帧再做模 2 除法，余数为 0 说明能被生成多项式整除。',
      syllabusId: 'C-CN-03-05',
    },
  ],
};