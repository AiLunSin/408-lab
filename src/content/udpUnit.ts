import type { UnitContent } from './types';

const STARTER = `// 计算 UDP 数据报与封装它的 IPv4 数据报长度（单位：字节）。
// payloadLength 为 UDP 数据部分长度（不含 UDP 首部）。
// 返回 [udpTotalLength, ipTotalLength]：
//   udpTotalLength = 8 + payloadLength（UDP 固定首部 8 字节）；
//   ipTotalLength = 20 + udpTotalLength（假设 IPv4 首部无选项，固定 20 字节）。
function solve(payloadLength) {
  // TODO: UDP 首部 8 字节，IPv4 首部 20 字节
  return [payloadLength, payloadLength];
}
`;

export const udpUnit: UnitContent = {
  id: 'cn-udp-protocol',
  title: 'UDP 协议：首部格式与长度计算',
  course: '计算机网络',
  chapter: '传输层',
  level: 'basic',
  summary:
    'UDP 是无连接、不可靠的传输层协议，提供尽最大努力交付，支持一对多、多对多通信。UDP 首部固定 8 字节，由源端口、目的端口、长度、校验和四个字段组成，每个字段 2 字节。长度字段的值是 UDP 首部加数据部分的总长度；封装到 IPv4 中时还要加上 20 字节 IP 首部。',
  syllabus: [
    {
      syllabusId: 'C-CN-05-02',
      text: 'UDP 协议（首部、特点、适用场景）',
    },
  ],
  explain: {
    paragraphs: [
      'UDP（用户数据报协议）是传输层的一种无连接协议。发送数据前不需要建立连接，接收方也不需要确认；它不保证可靠交付、不保证顺序、不进行拥塞控制，只做尽最大努力交付。因此 UDP 开销小、时延低，适合实时音视频、DNS 查询、TFTP 等场景。',
      'UDP 首部固定为 8 字节，包含四个字段：源端口（2 字节）、目的端口（2 字节）、长度（2 字节）、校验和（2 字节）。源端口在不需要回信时可全 0；目的端口用于交付给正确的应用进程。',
      '长度字段的值等于 UDP 首部长度加 UDP 数据部分长度，最小值为 8（只有首部、无数据）。由于字段为 16 位，UDP 数据报最大长度为 65535 字节，其中数据部分最多 65527 字节。',
      '校验和字段用于检测 UDP 数据报在传输中是否出错。在 IPv4 中，UDP 校验和是可选的，发送方可以不计算而置全 0；在 IPv6 中则必须计算。校验和覆盖伪首部、UDP 首部和数据部分。',
      'UDP 封装在 IP 数据报中。IPv4 首部通常为 20 字节（无选项），所以 IP 数据报总长度 = 20 + UDP 总长度 = 20 + 8 + 数据长度。理解这一层层封装关系，是计算报文长度、MTU 与分片问题的基础。',
      'UDP 支持一对一、一对多、多对一和多对多通信，而 TCP 只支持一对一。UDP 没有流量控制和拥塞控制，因此网络拥塞时不会自动降速，但也不会因为等待确认而增加时延。',
    ],
    points: [
      'UDP 无连接、不可靠、尽最大努力交付，开销小、时延低。',
      'UDP 首部固定 8 字节：源端口、目的端口、长度、校验和各 2 字节。',
      '长度字段 = 首部 + 数据 = 8 + 数据长度，最小为 8。',
      'IPv4 中 UDP 校验和可选（全 0 表示未使用），IPv6 中必选。',
      'IP 总长度 = 20 字节 IPv4 首部 + UDP 总长度（无选项时）。',
    ],
  },
  viz: 'array',
  vizData: {
    cells: [80, 53, 108, 0, 100],
    steps: [
      { text: '设 UDP 数据部分 100 字节，源端口 80、目的端口 53，构造 UDP 数据报。', cells: [80, 53, 0, 0, 100], highlight: [] },
      { text: 'UDP 首部 8 字节：源端口 2 + 目的端口 2 + 长度 2 + 校验和 2。', cells: [80, 53, 0, 0, 100], highlight: [0, 1] },
      { text: '长度字段 = 8 + 100 = 108，表示整个 UDP 数据报 108 字节。', cells: [80, 53, 108, 0, 100], highlight: [2] },
      { text: '校验和可置 0 表示发送方未计算（IPv4 允许）。', cells: [80, 53, 108, 0, 100], highlight: [3] },
      { text: '封装进 IPv4：IP 总长度 = 20 + 108 = 128 字节。', cells: [80, 53, 108, 0, 100], highlight: [4] },
    ],
  },
  exercise: {
    kind: 'function',
    id: 'cn-udp-protocol-01',
    title: '计算 UDP 与 IPv4 数据报长度',
    statement:
      '实现 solve(payloadLength)。payloadLength 为 UDP 数据部分长度（不含 UDP 首部，单位字节）。返回 [udpTotalLength, ipTotalLength]：udpTotalLength = 8 + payloadLength（UDP 固定首部 8 字节）；ipTotalLength = 20 + udpTotalLength（假设 IPv4 首部无选项，固定 20 字节）。payloadLength 为非负整数。',
    entry: 'solve',
    starter: STARTER,
    language: 'js',
    tests: [
      { name: '数据部分 100 字节', args: [100], expected: [108, 128] },
      { name: '无数据部分，仅首部', args: [0], expected: [8, 28] },
      { name: '以太网 MTU 下 1472 字节负载', args: [1472], expected: [1480, 1500] },
      { name: '数据部分 8 字节', args: [8], expected: [16, 36] },
      { name: '数据部分 1 字节', args: [1], expected: [9, 29] },
      { name: '数据部分 512 字节', args: [512], expected: [520, 540] },
    ],
    hints: [
      'UDP 首部固定 8 字节，与数据长度无关。',
      'udpTotal = payloadLength + 8。',
      'IPv4 首部无选项时为 20 字节，ipTotal = udpTotal + 20。',
      '返回 [udpTotal, ipTotal] 两个整数。',
    ],
  },
  quiz: [
    {
      id: 'cn-udp-protocol-q1',
      stem: 'UDP 首部的固定长度是多少字节？',
      options: ['4 字节', '8 字节', '12 字节', '20 字节'],
      answer: 1,
      explain: 'UDP 首部固定 8 字节：源端口、目的端口、长度、校验和各 2 字节。',
      syllabusId: 'C-CN-05-02',
    },
    {
      id: 'cn-udp-protocol-q2',
      stem: 'UDP 首部中长度字段的值表示？',
      options: [
        '仅数据部分的长度',
        'UDP 首部加数据部分的总长度',
        'IP 数据报的总长度',
        '目的端口号',
      ],
      answer: 1,
      explain: 'UDP 长度字段 = UDP 首部长度 + 数据部分长度，最小为 8。',
      syllabusId: 'C-CN-05-02',
    },
    {
      id: 'cn-udp-protocol-q3',
      stem: '关于 UDP 的特点，下列说法正确的是？',
      options: [
        'UDP 提供可靠、面向连接的传输服务',
        'UDP 无连接、尽最大努力交付，支持一对多通信',
        'UDP 具有拥塞控制机制',
        'UDP 只支持一对一通信',
      ],
      answer: 1,
      explain: 'UDP 无连接、不可靠、无拥塞控制，支持一对一、一对多和多对多通信。',
      syllabusId: 'C-CN-05-02',
    },
  ],
};