import type { UnitContent } from './types';

const STARTER = `// names：协议或设备名称数组。
// 返回每个名称所在的 OSI 层号（1~7）；不在表中的返回 -1。
function solve(names) {
  // TODO: 建立名称到层号的映射并逐个查询
  return names.map(() => 0);
}
`;

export const osiModelUnit: UnitContent = {
  id: 'cn-osi-model',
  title: 'OSI 七层模型与协议分层',
  course: '计算机网络',
  chapter: '计算机网络体系结构',
  level: 'basic',
  summary:
    'OSI 参考模型自下而上分为物理层、数据链路层、网络层、传输层、会话层、表示层、应用层，每层有各自的 PDU 和典型协议。TCP/IP 四层模型把 OSI 的上三层合并为应用层，是实际互联网采用的体系结构。',
  syllabus: [
    {
      syllabusId: 'C-CN-01-06',
      text: 'OSI 七层参考模型及各层功能',
    },
  ],
  explain: {
    paragraphs: [
      '网络体系结构采用分层设计，把复杂的通信问题分解为若干相对独立的层。每一层只关注本层功能，通过接口向上一层提供服务，并使用下一层提供的服务。分层使各层可以独立演进，便于实现、维护和标准化。',
      'OSI 参考模型自下而上共七层：物理层负责比特流的传输，关注电压、接口、传输介质；数据链路层负责成帧、差错控制、流量控制和介质访问，单位是帧；网络层负责分组转发和路由选择，单位是分组（数据报）；传输层负责端到端的可靠或不可靠传输，TCP 的单位是报文段，UDP 的单位是用户数据报。',
      'OSI 的上三层是会话层、表示层和应用层：会话层管理会话的建立、维护与结束；表示层负责数据格式转换、加密与压缩；应用层直接面向用户应用。TCP/IP 模型没有单独划分这三层，而是把它们合并为应用层，因此 TCP/IP 四层为网络接口层、网际层、传输层、应用层。',
      '常见协议与设备的层次归属是选择题的高频考点：HTTP、DNS、FTP、SMTP 属于应用层；TCP、UDP 属于传输层；IP、ICMP、OSPF 属于网络层；以太网、PPP 属于数据链路层。设备方面，中继器和集线器工作在物理层，交换机和网桥工作在数据链路层，路由器工作在网络层，网关可以工作在高层次。',
      '记忆时要特别注意 PDU 名称：物理层是比特，数据链路层是帧，网络层是分组，传输层 TCP 是报文段、UDP 是用户数据报，应用层通常统称报文。OSI 是理论参考模型，实际互联网使用的是 TCP/IP 模型，二者不是一一对应关系。',
    ],
    points: [
      'OSI 七层自下而上：物理、数据链路、网络、传输、会话、表示、应用。',
      'PDU：比特 / 帧 / 分组 / 报文段 / 报文。',
      'TCP/IP 四层：网络接口、网际、传输、应用；OSI 上三层并入应用层。',
      'HTTP、DNS、FTP 在应用层；TCP、UDP 在传输层；IP、ICMP 在网络层；以太网在链路层。',
      '集线器在物理层，交换机在链路层，路由器在网络层。',
    ],
  },
  viz: 'array',
  vizData: {
    cells: [7, 4, 3, 2],
    steps: [
      {
        text: '应用层协议 HTTP 位于第 7 层，直接面向用户应用。',
        cells: [7, 4, 3, 2],
        highlight: [0],
      },
      {
        text: '传输层协议 TCP 位于第 4 层，提供端到端可靠传输。',
        cells: [7, 4, 3, 2],
        highlight: [1],
      },
      {
        text: '网络层协议 IP 位于第 3 层，负责分组转发与路由。',
        cells: [7, 4, 3, 2],
        highlight: [2],
      },
      {
        text: '数据链路层协议以太网位于第 2 层，负责相邻结点间的帧传输。',
        cells: [7, 4, 3, 2],
        highlight: [3],
      },
    ],
  },
  exercise: {
    kind: 'function',
    id: 'cn-osi-model-01',
    title: '查询协议与设备所在的 OSI 层',
    statement:
      '实现 solve(names)，返回每个名称所在的 OSI 层号（1~7）；不在映射表中的名称返回 -1。名称匹配不区分大小写。映射表：应用层（7）HTTP、DNS、FTP、SMTP；传输层（4）TCP、UDP；网络层（3）IP、ICMP、OSPF、ROUTER；数据链路层（2）ETHERNET、PPP、SWITCH；物理层（1）HUB。返回与输入等长的新数组。',
    entry: 'solve',
    starter: STARTER,
    language: 'js',
    tests: [
      {
        name: '应用层、传输层、网络层、链路层各取一个',
        args: [['HTTP', 'TCP', 'IP', 'Ethernet']],
        expected: [7, 4, 3, 2],
      },
      {
        name: 'DNS、UDP、ICMP、PPP 的层次',
        args: [['DNS', 'UDP', 'ICMP', 'PPP']],
        expected: [7, 4, 3, 2],
      },
      {
        name: '路由器、交换机、集线器',
        args: [['Router', 'Switch', 'Hub']],
        expected: [3, 2, 1],
      },
      {
        name: 'FTP、SMTP、OSPF 的层次',
        args: [['FTP', 'SMTP', 'OSPF']],
        expected: [7, 7, 3],
      },
      {
        name: '空数组',
        args: [[]],
        expected: [],
      },
      {
        name: '未知名称返回 -1',
        args: [['Unknown']],
        expected: [-1],
      },
      {
        name: '名称匹配不区分大小写',
        args: [['http', 'Tcp', 'dns']],
        expected: [7, 4, 7],
      },
      {
        name: '混合查询',
        args: [['TCP', 'Router', 'DNS']],
        expected: [4, 3, 7],
      },
    ],
    hints: [
      '先把每个名称统一转成大写或小写，再查映射表。',
      '映射表覆盖题面列出的全部名称，未知名称自然返回 -1。',
      '用 map 保持输出与输入等长、顺序一致。',
    ],
  },
  quiz: [
    {
      id: 'cn-osi-model-q1',
      stem: 'OSI 七层模型自下而上的第三层是？',
      options: ['物理层', '数据链路层', '网络层', '传输层'],
      answer: 2,
      explain: '自下而上依次为物理层、数据链路层、网络层、传输层、会话层、表示层、应用层。',
      syllabusId: 'C-CN-01-06',
    },
    {
      id: 'cn-osi-model-q2',
      stem: 'TCP 协议工作在 OSI 模型的哪一层？',
      options: ['网络层', '传输层', '会话层', '应用层'],
      answer: 1,
      explain: 'TCP 和 UDP 都是传输层协议，提供端到端的通信服务。',
      syllabusId: 'C-CN-01-06',
    },
    {
      id: 'cn-osi-model-q3',
      stem: '交换机主要工作在 OSI 模型的哪一层？',
      options: ['物理层', '数据链路层', '网络层', '传输层'],
      answer: 1,
      explain: '交换机根据 MAC 地址转发帧，主要工作在数据链路层；集线器工作在物理层，路由器工作在网络层。',
      syllabusId: 'C-CN-01-06',
    },
  ],
};