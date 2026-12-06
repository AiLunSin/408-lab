import type { UnitContent } from './types';

const STARTER = `// 以太网 MAC 帧长度（不含前导码与 SFD）：
// 头部 14B（目的 6 + 源 6 + 类型/长度 2），FCS 4B，合计 18B 固定开销；
// 数据字段最小 46B、最大 1500B，不足 46B 需填充。
// 参数：dataBytes 数据字段字节数。返回 [frameBytes, padBytes]。
// 帧长 = 18 + max(dataBytes, 46)。
function solve(dataBytes) {
  // TODO: 计算填充字节数与帧长
  return [18 + dataBytes, 0];
}
`;

export const ethernetFrameUnit: UnitContent = {
  id: 'cn-ethernet-frame',
  title: '以太网 MAC 帧格式与帧长',
  course: '计算机网络',
  chapter: '数据链路层',
  level: 'advanced',
  summary:
    '以太网 MAC 帧由目的 MAC(6B)、源 MAC(6B)、类型/长度(2B)、数据(46~1500B) 和 FCS(4B) 组成，另有 8B 前导码与 SFD 用于同步。不含前导码的帧长为 18 + max(数据, 46) 字节：最小 64B、最大 1518B，数据不足 46B 需填充。',
  syllabus: [
    {
      syllabusId: 'C-CN-03-17',
      text: '以太网 MAC 帧格式、MAC 地址与最小/最大帧长',
    },
  ],
  explain: {
    paragraphs: [
      '以太网在数据链路层使用 MAC 帧传输数据。一个完整的 MAC 帧在物理线路上前面还有 7 字节前导码（用于收发同步）和 1 字节帧首定界符 SFD，但计算帧长时通常不计这两部分。',
      'MAC 帧主体由五部分组成：目的 MAC 地址 6 字节、源 MAC 地址 6 字节、类型/长度字段 2 字节、数据字段、帧检验序列 FCS 4 字节。其中前三个字段共 14 字节，加上 FCS 的 4 字节，固定开销为 18 字节。',
      '数据字段长度范围为 46~1500 字节：上限 1500 字节就是通常所说的 MTU（最大传输单元）；下限 46 字节是为了保证最小帧长，使冲突检测在帧发送期间能够完成。当上层数据不足 46 字节时，需要填充（padding）到 46 字节再发送。',
      '由固定开销和数据范围可推出帧长：最小帧 64 字节（18 + 46），最大帧 1518 字节（18 + 1500），都不含前导码与 SFD。帧长计算公式为 18 + max(dataBytes, 46)，填充字节为 max(0, 46 − dataBytes)。',
      'MAC 地址是 48 位（6 字节）的硬件地址，通常用十六进制表示，前 3 字节为厂商识别码（OUI）。理解帧结构对分析交换机转发、冲突检测、MTU 分片等问题都很重要。',
    ],
    points: [
      '不含前导码：目的 6 + 源 6 + 类型/长度 2 = 14B 头，FCS 4B，共 18B 开销。',
      '数据字段最小 46B、最大 1500B（MTU）。',
      '最小帧 64B，最大帧 1518B（均不含前导码与 SFD）。',
      '数据不足 46B 需填充，填充字节 = max(0, 46 − dataBytes)。',
      '帧长 = 18 + max(dataBytes, 46)。',
    ],
  },
  viz: 'array',
  vizData: {
    cells: [40, 6, 64],
    steps: [
      {
        text: '数据字段 40 字节，小于最小 46 字节。',
        cells: [40, 0, 0],
        highlight: [0],
      },
      {
        text: '需要填充 46 − 40 = 6 字节。',
        cells: [40, 6, 0],
        highlight: [1],
      },
      {
        text: '帧长 = 18 + 46 = 64 字节（含 FCS，不含前导码）。',
        cells: [40, 6, 64],
        highlight: [2],
      },
      {
        text: '若数据为 1500 字节，帧长 = 18 + 1500 = 1518 字节，无需填充。',
        cells: [1500, 0, 1518],
        highlight: [0, 2],
      },
    ],
  },
  exercise: {
    kind: 'function',
    id: 'cn-ethernet-frame-01',
    title: '计算以太网 MAC 帧长与填充字节',
    statement:
      '实现 solve(dataBytes)：dataBytes 为数据字段字节数。返回 [frameBytes, padBytes]：数据不足 46 字节时需填充到 46（padBytes = max(0, 46 − dataBytes)）；帧长（不含前导码与 SFD）= 18 + max(dataBytes, 46)。',
    entry: 'solve',
    starter: STARTER,
    language: 'js',
    tests: [
      { name: '数据 46 字节（刚好最小）', args: [46], expected: [64, 0] },
      { name: '数据 40 字节（需填充 6）', args: [40], expected: [64, 6] },
      { name: '数据 100 字节', args: [100], expected: [118, 0] },
      { name: '数据 1500 字节（MTU 上限）', args: [1500], expected: [1518, 0] },
      { name: '数据 0 字节（填充 46）', args: [0], expected: [64, 46] },
      { name: '数据 10 字节（填充 36）', args: [10], expected: [64, 36] },
    ],
    hints: [
      '固定开销 = 14B 头 + 4B FCS = 18B。',
      '数据至少 46B，不足时 padBytes = 46 − dataBytes。',
      '帧长 = 18 + max(dataBytes, 46)。',
      '返回数组 [frameBytes, padBytes]。',
    ],
  },
  quiz: [
    {
      id: 'cn-ethernet-frame-q1',
      stem: '不含前导码与 SFD 的以太网 MAC 帧，最小帧长是多少字节？',
      options: ['46', '64', '18', '1518'],
      answer: 1,
      explain: '帧长 = 18（14 头 + 4 FCS）+ 最小数据 46 = 64 字节。',
      syllabusId: 'C-CN-03-17',
    },
    {
      id: 'cn-ethernet-frame-q2',
      stem: '以太网 MAC 帧的数据字段最大长度（即 MTU）通常是多少字节？',
      options: ['46', '512', '1500', '1518'],
      answer: 2,
      explain: '数据字段最大 1500 字节，即 MTU；加上 18 字节固定开销得最大帧 1518 字节。',
      syllabusId: 'C-CN-03-17',
    },
    {
      id: 'cn-ethernet-frame-q3',
      stem: '若上层数据只有 30 字节，以太网需要填充到多少字节的数据字段？',
      options: ['30', '40', '46', '64'],
      answer: 2,
      explain: '数据字段最小为 46 字节，30 字节需填充 16 字节补足到 46 字节。',
      syllabusId: 'C-CN-03-17',
    },
  ],
};