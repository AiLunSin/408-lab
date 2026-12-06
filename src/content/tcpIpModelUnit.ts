import type { UnitContent } from './types';

const STARTER = `// protocols 是协议名称数组。
// 按 TCP/IP 四层模型返回每个协议所属层号：
// 1 网络接口层，2 网络层，3 传输层，4 应用层；未知协议返回 -1。
// 已知协议：HTTP/FTP/SMTP/DNS -> 4；TCP/UDP -> 3；
// IP/ICMP/IGMP -> 2；Ethernet/ARP -> 1。
function solve(protocols) {
  // TODO: 逐项查表返回层号
  return [];
}
`;

export const tcpIpModelUnit: UnitContent = {
  id: 'cn-tcp-ip-model',
  title: 'TCP/IP 四层模型及各层协议',
  course: '计算机网络',
  chapter: '计算机网络体系结构',
  level: 'basic',
  summary:
    'TCP/IP 四层模型自下而上为网络接口层、网络层、传输层、应用层。网络接口层对应 OSI 的物理层与数据链路层，负责帧的传输；网络层以 IP 为核心；传输层提供 TCP/UDP；应用层承载 HTTP、DNS、SMTP 等协议。',
  syllabus: [
    {
      syllabusId: 'C-CN-01-07',
      text: 'TCP/IP 四层模型及各层协议',
    },
  ],
  explain: {
    paragraphs: [
      'TCP/IP 四层模型是互联网实际采用的体系结构，自下而上依次为：网络接口层、网络层、传输层、应用层。它把 OSI 七层中的物理层和数据链路层合并为网络接口层，把会话层、表示层、应用层合并为应用层。',
      '网络接口层负责把网络层交来的分组封装成帧并在物理介质上发送，处理与具体硬件相关的寻址和介质访问。以太网协议、ARP 地址解析协议通常归入这一层（有的教材把 ARP 放在网络层，考试中需按教材口径判断）。',
      '网络层负责分组的路由与转发，核心协议是 IP。ICMP 用于差错报告和网络探测（如 ping），IGMP 用于组播管理，它们通常与 IP 一起归入网络层。网络层实现异构网络的互联，提供尽力而为的服务。',
      '传输层为应用进程提供端到端通信。TCP 提供面向连接、可靠、字节流的服务；UDP 提供无连接、不可靠、面向报文的服务。端口号用于区分同一主机上的不同应用进程。',
      '应用层直接面向用户应用，包含 HTTP（Web）、FTP（文件传输）、SMTP/POP3/IMAP（电子邮件）、DNS（域名解析）、DHCP（动态主机配置）等协议。它们依赖下层传输层提供的通信能力。',
    ],
    points: [
      'TCP/IP 四层：网络接口层、网络层、传输层、应用层。',
      '网络接口层对应 OSI 的物理层与数据链路层。',
      '网络层核心是 IP，ICMP/IGMP 通常同属网络层。',
      '传输层包括 TCP（可靠）与 UDP（不可靠）。',
      '应用层包括 HTTP、FTP、SMTP、DNS、DHCP 等。',
    ],
  },
  viz: 'array',
  vizData: {
    cells: [1, 2, 3, 4],
    steps: [
      {
        text: 'TCP/IP 四层自下而上编号：1 网络接口层、2 网络层、3 传输层、4 应用层。',
        cells: [1, 2, 3, 4],
        highlight: [0, 1, 2, 3],
      },
      {
        text: 'Ethernet、ARP 工作在网络接口层（第 1 层）。',
        cells: [1, 2, 3, 4],
        highlight: [0],
      },
      {
        text: 'IP、ICMP、IGMP 工作在网络层（第 2 层）。',
        cells: [1, 2, 3, 4],
        highlight: [1],
      },
      {
        text: 'TCP、UDP 工作在传输层（第 3 层）。',
        cells: [1, 2, 3, 4],
        highlight: [2],
      },
      {
        text: 'HTTP、FTP、SMTP、DNS 工作在应用层（第 4 层）。',
        cells: [1, 2, 3, 4],
        highlight: [3],
      },
    ],
  },
  exercise: {
    kind: 'function',
    id: 'cn-tcp-ip-model-01',
    title: '判断协议所属的 TCP/IP 层',
    statement:
      '实现 solve(protocols)。protocols 是协议名称字符串数组，按 TCP/IP 四层模型返回与输入顺序对应的层号：1 网络接口层、2 网络层、3 传输层、4 应用层，无法识别的协议返回 -1。已知映射：HTTP、FTP、SMTP、DNS 为 4；TCP、UDP 为 3；IP、ICMP、IGMP 为 2；Ethernet、ARP 为 1。',
    entry: 'solve',
    starter: STARTER,
    language: 'js',
    tests: [
      { name: '典型 Web 访问的协议栈', args: [['HTTP', 'TCP', 'IP', 'Ethernet']], expected: [4, 3, 2, 1] },
      { name: '解析与差错控制协议', args: [['DNS', 'UDP', 'ICMP', 'ARP']], expected: [4, 3, 2, 1] },
      { name: '两个应用层协议', args: [['SMTP', 'FTP']], expected: [4, 4] },
      { name: '空数组返回空结果', args: [[]], expected: [] },
      { name: '混合传输层与底层协议', args: [['UDP', 'IGMP', 'Ethernet']], expected: [3, 2, 1] },
      { name: '未知协议返回 -1', args: [['HTTP', 'Unknown']], expected: [4, -1] },
    ],
    hints: [
      '先建立协议到层号的映射表。',
      '应用层编号 4，传输层 3，网络层 2，网络接口层 1。',
      '空数组直接返回空数组；查不到的协议返回 -1。',
    ],
  },
  quiz: [
    {
      id: 'cn-tcp-ip-model-q1',
      stem: 'TCP/IP 四层模型自下而上的正确顺序是？',
      options: [
        '网络接口层、网络层、传输层、应用层',
        '应用层、传输层、网络层、网络接口层',
        '网络接口层、传输层、网络层、应用层',
        '物理层、网络层、传输层、应用层',
      ],
      answer: 0,
      explain: 'TCP/IP 自下而上为网络接口层、网络层、传输层、应用层；自上而下顺序相反。',
      syllabusId: 'C-CN-01-07',
    },
    {
      id: 'cn-tcp-ip-model-q2',
      stem: '下列协议中，工作在网络层的是？',
      options: ['HTTP', 'TCP', 'IP', 'Ethernet'],
      answer: 2,
      explain: 'IP 是网络层核心协议，ICMP、IGMP 也通常归入网络层；HTTP 属应用层，TCP 属传输层，Ethernet 属网络接口层。',
      syllabusId: 'C-CN-01-07',
    },
    {
      id: 'cn-tcp-ip-model-q3',
      stem: 'TCP/IP 的网络接口层对应 OSI 模型中的哪两层？',
      options: [
        '应用层和表示层',
        '会话层和传输层',
        '物理层和数据链路层',
        '网络层和传输层',
      ],
      answer: 2,
      explain: 'TCP/IP 把 OSI 的物理层和数据链路层合并为网络接口层，负责帧的发送与硬件相关处理。',
      syllabusId: 'C-CN-01-07',
    },
  ],
};