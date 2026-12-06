import type { UnitContent } from './types';

const STARTER = `// 计算 TCP 报文段的首部、选项、数据长度与下一序号。
// dataOffset: 数据偏移字段值（以 4 字节为单位，最小 5）；
// totalLength: 整个 TCP 报文段字节数（首部 + 数据）；
// seq: 本报文段的序号；hasSyn / hasFin: 是否置 SYN / FIN 标志。
// 返回 [headerBytes, optionsBytes, payloadBytes, nextSeq]：
// - headerBytes = dataOffset * 4；
// - optionsBytes = headerBytes - 20（固定首部 20 字节）；
// - payloadBytes = totalLength - headerBytes；
// - nextSeq = seq + payloadBytes + (hasSyn ? 1 : 0) + (hasFin ? 1 : 0)。
function solve(dataOffset, totalLength, seq, hasSyn, hasFin) {
  // TODO: 依据数据偏移计算首部字节数，并注意 SYN / FIN 各消耗一个序号
  return [0, 0, 0, 0];
}
`;

export const tcpHeaderUnit: UnitContent = {
  id: 'cn-tcp-header',
  title: 'TCP 报文段格式：首部字段与序号推进',
  course: '计算机网络',
  chapter: '传输层',
  level: 'advanced',
  summary:
    'TCP 报文段首部固定部分为 20 字节，加上最多 40 字节选项后最长 60 字节。“数据偏移”字段以 4 字节为单位表示首部长度，最小值为 5。“序号”标识本段数据第一个字节的编号；除数据之外，SYN 和 FIN 各消耗一个序号，因此下一序号 = 当前序号 + 数据字节数 + SYN + FIN。',
  syllabus: [
    {
      syllabusId: 'C-CN-05-03',
      text: 'TCP 报文段格式（首部字段）',
    },
  ],
  explain: {
    paragraphs: [
      'TCP 是面向连接的可靠传输协议，它把应用层数据划分成报文段，加上首部后交给 IP 层。TCP 首部的前 20 字节是固定部分，所有报文段都必须包含；其后是可变的选项字段，用于最大报文段长度 MSS、窗口扩大、时间戳等扩展，选项长度必须是 4 字节的整数倍。',
      '固定首部字段依次为：源端口（2 字节）、目的端口（2 字节）、序号（4 字节）、确认号（4 字节）、数据偏移（4 位）、保留（6 位）、6 个控制位（URG、ACK、PSH、RST、SYN、FIN）、窗口（2 字节）、校验和（2 字节）、紧急指针（2 字节）。',
      '“数据偏移”字段占 4 位，但它以 4 字节（32 位）为单位，实际首部字节数 = 数据偏移 × 4。由于固定部分已是 20 字节，数据偏移最小为 5；4 位最大可表示 15，即首部最长 60 字节。数据部分字节数 = 整个报文段长度 − 首部字节数。',
      '序号字段标识本报文段数据部分第一个字节的编号。正常情况下，下一报文段的序号 = 当前序号 + 数据字节数。需要特别注意：SYN 和 FIN 虽然不携带数据，但各占用一个序号。因此建立连接、释放连接时，下一序号要在数据长度之外再加 1。',
      '以 dataOffset=6、totalLength=104、seq=2000、SYN 与 FIN 均置位为例：首部 = 6 × 4 = 24 字节，选项 = 24 − 20 = 4 字节，数据 = 104 − 24 = 80 字节，下一序号 = 2000 + 80 + 1 + 1 = 2082。这类计算是 TCP 首部与序号分析题的常见组合。',
    ],
    points: [
      'TCP 固定首部 20 字节；数据偏移以 4 字节为单位，最小 5、最大 15。',
      '首部字节数 = 数据偏移 × 4；选项字节数 = 首部字节数 − 20。',
      '数据字节数 = 报文段总长度 − 首部字节数。',
      '下一序号 = 当前序号 + 数据字节数 + SYN 标志 + FIN 标志。',
      'SYN、FIN 即使不携带数据，也各消耗一个序号。',
    ],
  },
  viz: 'array',
  vizData: {
    cells: [5, 20, 0, 80],
    steps: [
      {
        text: '四格依次表示 [数据偏移, 首部字节数, 选项字节数, 数据字节数]。设数据偏移=5、报文段总长=100。',
        cells: [5, 0, 0, 0],
        highlight: [0],
      },
      {
        text: '首部字节数 = 数据偏移 × 4 = 5 × 4 = 20 字节。',
        cells: [5, 20, 0, 0],
        highlight: [1],
      },
      {
        text: '固定首部 20 字节，选项字节数 = 20 − 20 = 0 字节。',
        cells: [5, 20, 0, 0],
        highlight: [1, 2],
      },
      {
        text: '数据字节数 = 总长度 100 − 首部 20 = 80 字节。',
        cells: [5, 20, 0, 80],
        highlight: [3],
      },
      {
        text: '序号 1000、无 SYN/FIN 时，下一序号 = 1000 + 80 = 1080。',
        cells: [5, 20, 0, 80],
        highlight: [0, 3],
      },
    ],
  },
  exercise: {
    kind: 'function',
    id: 'cn-tcp-header-01',
    title: '计算 TCP 首部、选项、数据长度与下一序号',
    statement:
      '实现 solve(dataOffset, totalLength, seq, hasSyn, hasFin)，返回 [headerBytes, optionsBytes, payloadBytes, nextSeq]。headerBytes = dataOffset × 4；optionsBytes = headerBytes − 20（固定首部 20 字节）；payloadBytes = totalLength − headerBytes；nextSeq = seq + payloadBytes + (hasSyn ? 1 : 0) + (hasFin ? 1 : 0)。例如 solve(5, 100, 1000, false, false) 返回 [20, 0, 80, 1080]。',
    entry: 'solve',
    starter: STARTER,
    language: 'js',
    tests: [
      { name: '标准首部、100 字节报文段', args: [5, 100, 1000, false, false], expected: [20, 0, 80, 1080] },
      { name: '仅首部、无数据', args: [5, 20, 1000, false, false], expected: [20, 0, 0, 1000] },
      { name: '4 字节选项', args: [6, 100, 1000, false, false], expected: [24, 4, 76, 1076] },
      { name: 'SYN 段携带 1 字节数据', args: [5, 21, 1000, true, false], expected: [20, 0, 1, 1002] },
      { name: 'SYN 段无数据', args: [5, 20, 5000, true, false], expected: [20, 0, 0, 5001] },
      { name: 'FIN 段携带 10 字节数据', args: [5, 30, 5000, false, true], expected: [20, 0, 10, 5011] },
      { name: '最大 60 字节首部', args: [15, 60, 0, false, false], expected: [60, 40, 0, 0] },
      { name: 'SYN+FIN 且带选项', args: [6, 104, 2000, true, true], expected: [24, 4, 80, 2082] },
    ],
    hints: [
      '数据偏移的单位是 4 字节，首部字节数 = dataOffset × 4。',
      '固定首部为 20 字节，选项字节数 = 首部字节数 − 20。',
      '数据字节数 = totalLength − headerBytes。',
      '下一序号要加上数据长度；SYN 与 FIN 各再加 1。',
    ],
  },
  quiz: [
    {
      id: 'cn-tcp-header-q1',
      stem: 'TCP 报文段首部的固定部分长度是多少字节？',
      options: ['8 字节', '12 字节', '20 字节', '40 字节'],
      answer: 2,
      explain: 'TCP 固定首部为 20 字节，加上最多 40 字节选项后最长可达 60 字节。',
      syllabusId: 'C-CN-05-03',
    },
    {
      id: 'cn-tcp-header-q2',
      stem: 'TCP 首部“数据偏移”字段以多少字节为一个单位？',
      options: ['1 字节', '2 字节', '4 字节', '8 字节'],
      answer: 2,
      explain: '数据偏移以 4 字节（32 位）为单位，故首部字节数 = 数据偏移值 × 4，最小值为 5 即 20 字节。',
      syllabusId: 'C-CN-05-03',
    },
    {
      id: 'cn-tcp-header-q3',
      stem: '某 TCP 报文段序号为 1000，SYN 标志置位且不携带数据，则下一报文段的序号是？',
      options: ['1000', '1001', '1002', '2000'],
      answer: 1,
      explain: 'SYN 虽然不携带数据，但消耗一个序号，故下一序号 = 1000 + 0 + 1 = 1001。',
      syllabusId: 'C-CN-05-03',
    },
  ],
};