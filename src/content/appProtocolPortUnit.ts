import type { UnitContent } from './types';

const STARTER = `// 常见应用层协议对应的默认端口与传输层协议。
// protocol: 协议名称（大写字符串，如 'HTTP'）。
// 返回 [port, transport]；未收录的协议返回 [0, '']。
// 约定：DNS、TFTP、SNMP 默认使用 UDP，其余协议使用 TCP。
function solve(protocol) {
  // TODO: 查表返回端口与传输层协议
  return [0, ''];
}
`;

export const appProtocolPortUnit: UnitContent = {
  id: 'cn-app-protocol-port',
  title: '常见应用层协议与端口',
  course: '计算机网络',
  chapter: '应用层',
  level: 'basic',
  summary:
    '应用层协议通过传输层端口与上层服务对应：HTTP 80/TCP、HTTPS 443/TCP、FTP 21/TCP、SMTP 25/TCP、POP3 110/TCP、IMAP 143/TCP、DNS 53（默认 UDP）、TFTP 69/UDP、SNMP 161/UDP。熟记“协议—端口—传输层—功能”对照表，是分析报文封装、防火墙规则和网络排障的基础。',
  syllabus: [
    {
      syllabusId: 'C-CN-06-10',
      text: '常见应用层协议与端口汇总',
    },
  ],
  explain: {
    paragraphs: [
      '应用层协议运行在传输层之上，通过端口号区分不同的服务进程。服务器通常在熟知端口（0~1023）上监听，客户端使用临时端口发起连接。端口号与传输层协议共同构成一个套接字，例如 HTTP 服务默认监听 TCP 80 端口。',
      'Web 服务中，HTTP 使用 TCP 80，HTTPS 在 HTTP 之下加入 TLS/SSL，默认使用 TCP 443。文件传输方面，FTP 的控制连接默认使用 TCP 21，数据连接另用端口；TFTP 是简化版文件传输协议，基于 UDP，默认端口 69。',
      '电子邮件系统中，SMTP 负责发送邮件，默认 TCP 25；POP3 用于接收并下载邮件，默认 TCP 110；IMAP 支持在服务器上管理邮件，默认 TCP 143。DNS 用于域名解析，默认使用 UDP 53，在响应报文过大或区域传送等场景也可使用 TCP 53。',
      '网络管理方面，SNMP 默认使用 UDP 161 进行查询，Trap 消息使用 UDP 162。需要强调：DNS 虽然默认 UDP，但并非只能用 UDP；本单元为便于记忆和判题，约定 DNS、TFTP、SNMP 的默认传输层协议为 UDP，其余收录协议为 TCP。',
      '记忆时可按用途分组：Web（HTTP/HTTPS）、文件（FTP/TFTP）、邮件（SMTP/POP3/IMAP）、名字解析（DNS）、网络管理（SNMP）。遇到未收录的协议名，本单元约定返回端口 0 与空字符串，表示没有对应表项。',
    ],
    points: [
      'HTTP 80/TCP，HTTPS 443/TCP。',
      'FTP 21/TCP，TFTP 69/UDP。',
      'SMTP 25/TCP，POP3 110/TCP，IMAP 143/TCP。',
      'DNS 53 默认 UDP（也可用 TCP），SNMP 161/UDP。',
      '未收录协议返回 [0, \"\"]。',
    ],
  },
  viz: 'array',
  vizData: {
    cells: [80, 443, 53, 25],
    steps: [
      {
        text: 'HTTP 是 Web 访问的基础协议，默认端口 80，基于 TCP。',
        cells: [80, 0, 0, 0],
        highlight: [0],
      },
      {
        text: 'HTTPS 在 HTTP 上加密，默认端口 443，基于 TCP。',
        cells: [80, 443, 0, 0],
        highlight: [1],
      },
      {
        text: 'DNS 负责域名解析，默认端口 53，默认使用 UDP。',
        cells: [80, 443, 53, 0],
        highlight: [2],
      },
      {
        text: 'SMTP 负责发送邮件，默认端口 25，基于 TCP。',
        cells: [80, 443, 53, 25],
        highlight: [3],
      },
    ],
  },
  exercise: {
    kind: 'function',
    id: 'cn-app-protocol-port-01',
    title: '查询应用层协议的默认端口与传输层',
    statement:
      "实现 solve(protocol)，返回 [port, transport]。支持以下协议（大小写敏感，均为大写）：HTTP→[80,'TCP']、HTTPS→[443,'TCP']、FTP→[21,'TCP']、DNS→[53,'UDP']、SMTP→[25,'TCP']、POP3→[110,'TCP']、IMAP→[143,'TCP']、TFTP→[69,'UDP']、SNMP→[161,'UDP']。未收录的协议返回 [0, '']。约定 DNS、TFTP、SNMP 默认使用 UDP，其余使用 TCP。",
    entry: 'solve',
    starter: STARTER,
    language: 'js',
    tests: [
      { name: 'HTTP', args: ['HTTP'], expected: [80, 'TCP'] },
      { name: 'HTTPS', args: ['HTTPS'], expected: [443, 'TCP'] },
      { name: 'DNS 默认 UDP', args: ['DNS'], expected: [53, 'UDP'] },
      { name: 'FTP', args: ['FTP'], expected: [21, 'TCP'] },
      { name: 'SMTP', args: ['SMTP'], expected: [25, 'TCP'] },
      { name: 'TFTP', args: ['TFTP'], expected: [69, 'UDP'] },
      { name: 'SNMP', args: ['SNMP'], expected: [161, 'UDP'] },
      { name: 'IMAP', args: ['IMAP'], expected: [143, 'TCP'] },
      { name: '未收录协议', args: ['XYZ'], expected: [0, ''] },
    ],
    hints: [
      '用对象建立协议到 [端口, 传输层] 的映射表。',
      'DNS、TFTP、SNMP 的传输层是 UDP。',
      '未收录协议返回 [0, \\"\\"]。',
    ],
  },
  quiz: [
    {
      id: 'cn-app-protocol-port-q1',
      stem: 'DNS 默认使用的传输层协议与端口是？',
      options: ['TCP 53', 'UDP 53', 'TCP 80', 'UDP 69'],
      answer: 1,
      explain: 'DNS 默认使用 UDP 53 进行查询；在响应过大或区域传送等场景也可能使用 TCP 53。',
      syllabusId: 'C-CN-06-10',
    },
    {
      id: 'cn-app-protocol-port-q2',
      stem: 'HTTPS 默认使用的端口号是？',
      options: ['80', '443', '21', '25'],
      answer: 1,
      explain: 'HTTPS 在 HTTP 基础上加入加密，默认使用 TCP 443；HTTP 才是 80。',
      syllabusId: 'C-CN-06-10',
    },
    {
      id: 'cn-app-protocol-port-q3',
      stem: '下列哪一组协议默认都使用 UDP？',
      options: [
        'HTTP、HTTPS、FTP',
        'SMTP、POP3、IMAP',
        'DNS、TFTP、SNMP',
        'FTP、SMTP、DNS',
      ],
      answer: 2,
      explain: 'DNS 53、TFTP 69、SNMP 161 默认使用 UDP；邮件与 Web 相关协议默认使用 TCP。',
      syllabusId: 'C-CN-06-10',
    },
  ],
};