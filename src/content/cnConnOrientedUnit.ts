import type { UnitContent } from './types';

const STARTER = `// 面向连接/无连接服务辨析：
// solve(protocol)：返回 [是否面向连接, 是否可靠传输, 是否需要握手建立连接]。
// 面向连接返回 1，无连接返回 0；可靠返回 1，不可靠返回 0；需握手返回 1，否则 0。
// 支持：TCP [1,1,1]、SCTP [1,1,1]、UDP [0,0,0]、IP [0,0,0]、
//        ARP [0,0,0]、ICMP [0,0,0]；其他名称返回 [-1,-1,-1]。
function solve(protocol) {
  // TODO: 按协议名返回三维特征
  return [9, 9, 9];
}
`;

export const cnConnOrientedUnit: UnitContent = {
  id: 'cn-conn-oriented',
  title: '面向连接与无连接服务',
  course: '计算机网络',
  chapter: '体系结构',
  level: 'advanced',
  summary:
    '面向连接服务在通信前必须先建立连接、通信后释放连接，通常能提供可靠、有序的传输（如 TCP、SCTP）；无连接服务无需建立连接，直接把报文交给网络，开销小，但不保证可靠与有序（如 UDP、IP、ARP、ICMP）。面向连接不等于一定可靠，可靠传输也不等于一定面向连接，二者是不同维度的概念。',
  syllabus: [
    {
      syllabusId: 'C-CN-01-11',
      text: '面向连接与无连接服务、可靠与不可靠传输',
    },
  ],
  explain: {
    paragraphs: [
      '从服务的角度看，网络提供的通信服务可分为面向连接服务与无连接服务。面向连接服务（connection-oriented service）在数据传输前需要经过建立连接、数据传输、释放连接三个阶段，通信双方在连接期间保持状态，典型协议是 TCP 与 SCTP。无连接服务（connectionless service）不需要事先建立连接，每个报文独立携带完整的目的地址，由网络逐跳转发，典型协议是 UDP、IP、ARP、ICMP。',
      '面向连接服务通常能提供可靠、有序的数据传输：通过序号、确认、重传、流量控制与拥塞控制保证数据正确到达并按序交付。但它也有连接建立与维护的开销，适合文件传输、网页访问等对可靠性要求高的场景。',
      '无连接服务开销小、时延低、实现简单，但不保证交付、不保证顺序、不保证不重复，可靠性需要由上层应用或上层协议补足。UDP 在 IP 之上只增加端口与简单校验，适合实时音视频、DNS 查询等能容忍少量丢失的场景。',
      '要区分两个维度：“面向连接/无连接”描述通信前是否建立连接；“可靠/不可靠”描述是否保证数据正确、有序到达。二者并非一一对应：TCP 面向连接且可靠；UDP 无连接且不可靠；但理论上可以设计“面向连接但不可靠”或“无连接但由上层保证可靠”的服务。考试中常把两者混为一谈，需要分别判断。',
      '连接建立与握手也是重要区别：TCP 通过三次握手建立连接，SCTP 通过四次握手建立关联；而 UDP、IP 等无连接协议没有握手过程，直接发送数据。',
    ],
    points: [
      '面向连接：先建立连接，再传数据，最后释放；TCP、SCTP。',
      '无连接：无需建连，每个报文独立转发；UDP、IP、ARP、ICMP。',
      '面向连接通常可靠有序，但开销较大。',
      '无连接开销小，但不保证交付、顺序与不重复。',
      '“是否面向连接”与“是否可靠”是两个独立维度，不能混为一谈。',
    ],
  },
  viz: 'array',
  vizData: {
    cells: [1, 1, 1],
    steps: [
      {
        text: '分析 TCP 的三维特征：是否面向连接、是否可靠、是否需要握手。',
        cells: [],
        highlight: [],
      },
      {
        text: 'TCP 通信前先建立连接，面向连接记 1。',
        cells: [1],
        highlight: [0],
      },
      {
        text: 'TCP 有序号、确认、重传，可靠传输记 1。',
        cells: [1, 1],
        highlight: [1],
      },
      {
        text: 'TCP 通过三次握手建立连接，记 1；结果 [1,1,1]。',
        cells: [1, 1, 1],
        highlight: [2],
      },
      {
        text: '对比 UDP：无连接、不可靠、无握手，结果为 [0,0,0]。',
        cells: [1, 1, 1],
        highlight: [],
      },
    ],
  },
  exercise: {
    kind: 'function',
    id: 'cn-conn-oriented-01',
    title: '辨析协议的连接性与可靠性',
    statement:
      '实现 solve(protocol)。protocol 为协议名称字符串，返回三维数组 ' +
      '[是否面向连接, 是否可靠传输, 是否需要握手建立连接]，每维用 1 表示是、0 表示否。' +
      '本题支持以下映射：TCP 与 SCTP 为 [1,1,1]；UDP、IP、ARP、ICMP 为 [0,0,0]；' +
      '其他名称（包括小写形式）返回 [-1,-1,-1]。' +
      "例如 solve('TCP') 返回 [1,1,1]，solve('UDP') 返回 [0,0,0]，solve('HTTP') 返回 [-1,-1,-1]。",
    entry: 'solve',
    starter: STARTER,
    language: 'js',
    tests: [
      { name: 'TCP 面向连接可靠有握手', args: ['TCP'], expected: [1, 1, 1] },
      { name: 'SCTP 面向连接可靠有握手', args: ['SCTP'], expected: [1, 1, 1] },
      { name: 'UDP 无连接不可靠无握手', args: ['UDP'], expected: [0, 0, 0] },
      { name: 'IP 无连接不可靠', args: ['IP'], expected: [0, 0, 0] },
      { name: 'ARP 无连接不可靠', args: ['ARP'], expected: [0, 0, 0] },
      { name: 'ICMP 无连接不可靠', args: ['ICMP'], expected: [0, 0, 0] },
      { name: '不支持的协议', args: ['HTTP'], expected: [-1, -1, -1] },
      { name: '小写名称不识别', args: ['tcp'], expected: [-1, -1, -1] },
    ],
    hints: [
      '用 if 依次判断协议名，支持列表见题面。',
      'TCP、SCTP 返回 [1,1,1]；UDP、IP、ARP、ICMP 返回 [0,0,0]。',
      '其余名称返回 [-1,-1,-1]，不要做大小写转换。',
    ],
  },
  quiz: [
    {
      id: 'cn-conn-oriented-q1',
      stem: '下列协议中，属于无连接服务的是？',
      options: ['TCP', 'SCTP', 'UDP', 'FTP 的控制连接'],
      answer: 2,
      explain: 'UDP 无需建立连接，直接发送数据报，属于无连接服务；TCP、SCTP 是面向连接的。',
      syllabusId: 'C-CN-01-11',
    },
    {
      id: 'cn-conn-oriented-q2',
      stem: '关于“面向连接”与“可靠传输”的关系，正确的是？',
      options: ['面向连接必然可靠，二者等价', '可靠传输必然面向连接', '二者是两个不同维度，不能简单等同', '无连接服务一定可靠'],
      answer: 2,
      explain: '面向连接描述是否建连，可靠描述是否保证正确有序到达；二者是独立维度，不能混为一谈。',
      syllabusId: 'C-CN-01-11',
    },
    {
      id: 'cn-conn-oriented-q3',
      stem: '面向连接服务通常包含的三个阶段是？',
      options: ['编码、传输、解码', '建立连接、数据传输、释放连接', '路由、转发、校验', '握手、加密、压缩'],
      answer: 1,
      explain: '面向连接服务包括连接建立、数据传输和连接释放三个阶段。',
      syllabusId: 'C-CN-01-11',
    },
  ],
};