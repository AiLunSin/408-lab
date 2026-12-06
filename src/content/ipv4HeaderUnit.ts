import type { UnitContent } from './types';

const STARTER = `// IPv4 分组首部长度与数据部分计算。
// ihl: 首部长度字段（IHL，以 4 字节为单位，最小 5）；
// totalLength: 总长度字段（首部 + 数据，单位字节）。
// 返回 [headerBytes, optionsBytes, payloadBytes]：
// - headerBytes = ihl * 4（首部总字节数）；
// - optionsBytes = headerBytes - 20（可选字段字节数，固定首部为 20 字节）；
// - payloadBytes = totalLength - headerBytes（数据部分字节数）。
function solve(ihl, totalLength) {
  // TODO: 依据 IHL 与总长度字段计算首部、可选字段与数据部分字节数
  return [0, 0, 0];
}
`;

export const ipv4HeaderUnit: UnitContent = {
  id: 'cn-ipv4-header',
  title: 'IPv4 分组首部字段与数据部分计算',
  course: '计算机网络',
  chapter: '网络层',
  level: 'advanced',
  summary:
    'IPv4 首部固定部分占 20 字节，其中的“首部长度”字段（IHL）以 4 字节为单位，最小值 5（即 20 字节），最大 15（即 60 字节）。“总长度”字段表示首部加数据的总字节数。据此可由 IHL 与总长度推算首部字节数、可选字段字节数和数据部分字节数，是分析分组封装与分片的基础。',
  syllabus: [
    {
      syllabusId: 'C-CN-04-06',
      text: 'IPv4 分组格式（首部字段）',
    },
  ],
  explain: {
    paragraphs: [
      'IPv4 分组由首部和数据两部分组成。首部的前一部分是 20 字节的固定长度，所有 IPv4 分组都必须包含；其后是可变长度的可选字段，用于支持排错、测量、安全等扩展功能，可选字段长度必须是 4 字节的整数倍。',
      '首部中的“首部长度”字段（IHL，Internet Header Length）占 4 位，但它以 4 字节（32 位）为一个单位。因此实际首部字节数 = IHL 值 × 4。由于固定部分已是 20 字节，IHL 最小为 5；4 位最大可表示 15，即首部最长 60 字节。',
      '“总长度”字段占 16 位，单位为字节，表示首部加数据的总长度，其最大值为 65535 字节。已知总长度和首部长度，就能算出数据部分的字节数：数据字节数 = 总长度 − 首部字节数。',
      '可选字段的字节数等于首部总字节数减去 20 字节固定部分：optionsBytes = IHL × 4 − 20。例如 IHL=6 时首部为 24 字节，可选字段占 4 字节，数据部分则为总长度减去 24。',
      '计算题中常见陷阱：把 IHL 直接当作字节数（忘记乘 4），或把总长度误认为仅数据部分。牢记 IHL 的单位是“4 字节”，总长度包含首部，才能正确划分首部与数据。',
    ],
    points: [
      '固定首部 20 字节；IHL 以 4 字节为单位，最小 5、最大 15。',
      '首部字节数 = IHL × 4；可选字段 = IHL × 4 − 20。',
      '总长度 = 首部 + 数据，单位为字节，最大 65535。',
      '数据部分 = 总长度 − 首部字节数。',
    ],
  },
  viz: 'array',
  vizData: {
    cells: [5, 0, 0],
    steps: [
      {
        text: '三格依次表示 [IHL, 首部字节数, 总长度]。设 IHL=5、总长度=100。',
        cells: [5, 0, 0],
        highlight: [0],
      },
      {
        text: '首部字节数 = IHL × 4 = 5 × 4 = 20 字节。',
        cells: [5, 20, 0],
        highlight: [1],
      },
      {
        text: '固定首部 20 字节，可选字段 = 20 − 20 = 0 字节。',
        cells: [5, 20, 100],
        highlight: [1],
      },
      {
        text: '数据部分 = 总长度 100 − 首部 20 = 80 字节。',
        cells: [5, 20, 100],
        highlight: [1, 2],
      },
    ],
  },
  exercise: {
    kind: 'function',
    id: 'cn-ipv4-header-01',
    title: '计算 IPv4 首部、可选字段与数据部分字节数',
    statement:
      '实现 solve(ihl, totalLength)，返回 [headerBytes, optionsBytes, payloadBytes]。headerBytes = ihl × 4；optionsBytes = headerBytes − 20（固定首部 20 字节）；payloadBytes = totalLength − headerBytes。例如 solve(5, 100) 返回 [20, 0, 80]。',
    entry: 'solve',
    starter: STARTER,
    language: 'js',
    tests: [
      { name: 'IHL=5、总长 100', args: [5, 100], expected: [20, 0, 80] },
      { name: 'IHL=5、总长 20（仅首部）', args: [5, 20], expected: [20, 0, 0] },
      { name: 'IHL=6、总长 100（4 字节选项）', args: [6, 100], expected: [24, 4, 76] },
      { name: 'IHL=15、总长 60（最大首部）', args: [15, 60], expected: [60, 40, 0] },
      { name: 'IHL=5、总长 1500', args: [5, 1500], expected: [20, 0, 1480] },
    ],
    hints: [
      'IHL 的单位是 4 字节，首部字节数 = ihl × 4。',
      '固定首部为 20 字节，可选字段 = 首部字节数 − 20。',
      '数据部分 = 总长度 − 首部字节数。',
    ],
  },
  quiz: [
    {
      id: 'cn-ipv4-header-q1',
      stem: 'IPv4 首部中的“首部长度”字段（IHL）以多少字节为一个单位？',
      options: ['1 字节', '2 字节', '4 字节', '8 字节'],
      answer: 2,
      explain: 'IHL 以 4 字节（32 位）为单位，故首部字节数 = IHL 值 × 4；最小为 5 即 20 字节。',
      syllabusId: 'C-CN-04-06',
    },
    {
      id: 'cn-ipv4-header-q2',
      stem: 'IPv4 首部固定部分的长度是多少字节？',
      options: ['20 字节', '24 字节', '40 字节', '60 字节'],
      answer: 0,
      explain: 'IPv4 首部固定部分为 20 字节，加上最多 40 字节可选字段，最大可达 60 字节。',
      syllabusId: 'C-CN-04-06',
    },
    {
      id: 'cn-ipv4-header-q3',
      stem: '某 IPv4 分组 IHL=6、总长度字段为 100，则其数据部分占多少字节？',
      options: ['80 字节', '76 字节', '96 字节', '24 字节'],
      answer: 1,
      explain: '首部 = 6 × 4 = 24 字节，数据部分 = 100 − 24 = 76 字节；24 字节是首部长度而非数据。',
      syllabusId: 'C-CN-04-06',
    },
  ],
};