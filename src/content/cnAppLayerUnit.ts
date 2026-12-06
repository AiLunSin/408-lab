import type { UnitContent } from './types';

const STARTER = `// 应用层与客户/服务器模型分类：
//   0 = 客户端职责
//   1 = 服务器职责
//   2 = 应用层协议示例
// solve(items)：items 是应用层概念标识数组，返回同长度的类别编号数组。
// 题目只会给出下面列出的标识。
function solve(items) {
  // TODO: 返回每个标识所属的类别编号
  return items.map(() => -1);
}
`;

export const cnAppLayerUnit: UnitContent = {
  id: 'cn-app-layer',
  title: '应用层概述与客户/服务器模型',
  course: '计算机网络',
  chapter: '应用层',
  level: 'basic',
  summary:
    '应用层是网络体系结构的最高层，直接为用户应用进程提供网络服务。最常见的组织方式是客户/服务器（C/S）模型：客户是服务请求方，主动发起连接并使用服务；服务器是服务提供方，被动监听并为多个客户提供服务。DNS、HTTP、SMTP、FTP 等协议都基于 C/S 模型。',
  syllabus: [
    {
      syllabusId: 'C-CN-06-01',
      text: '应用层概述与客户/服务器模型',
    },
  ],
  explain: {
    paragraphs: [
      '应用层是 TCP/IP 与五层体系结构中的最高层，直接面向用户应用进程，为应用程序提供网络通信服务。应用层协议规定应用进程交换报文的内容与格式，以及报文的发送与接收时机。',
      '应用层最常见的组织方式是客户/服务器（Client/Server，C/S）模型。在该模型中，客户与服务器是两个应用进程，分别承担服务请求方与服务提供方的角色。',
      '客户进程一般主动发起连接与请求，使用服务器提供的服务，可以随时启动，通常不需要一直在线；它知道服务器的地址，但多个客户之间通常不直接通信。',
      '服务器进程一般被动监听约定的端口，等待客户请求，持续运行并为多个客户提供服务。由于服务器要同时服务大量客户，常采用并发方式处理。',
      '许多经典应用层协议都基于 C/S 模型：DNS（域名解析）、HTTP（万维网）、SMTP/POP3/IMAP（电子邮件）、FTP（文件传输）。它们分别使用固定的熟知端口，如 HTTP 用 80、DNS 用 53、SMTP 用 25。',
    ],
    points: [
      '应用层是最高层，直接为用户应用进程提供网络服务。',
      '应用层协议规定报文的内容、格式与收发时机。',
      'C/S 模型中客户是请求方，主动发起连接并使用服务。',
      '服务器是被动监听方，持续运行并为多个客户提供服务。',
      '典型 C/S 协议：DNS、HTTP、SMTP、FTP。',
    ],
  },
  viz: 'array',
  vizData: {
    cells: [0, 1, 2],
    steps: [
      {
        text: '应用层概念分三类：客户端职责 0、服务器职责 1、应用层协议 2。',
        cells: [],
        highlight: [],
      },
      {
        text: '主动发起请求、使用服务属于客户端职责，记 0。',
        cells: [0],
        highlight: [0],
      },
      {
        text: '被动监听、持续提供服务属于服务器职责，记 1。',
        cells: [0, 1],
        highlight: [1],
      },
      {
        text: 'HTTP、DNS、SMTP、FTP 是基于 C/S 的应用层协议，记 2。',
        cells: [0, 1, 2],
        highlight: [2],
      },
      {
        text: '总结：客户请求、服务器响应，应用层协议规定报文交互规则。',
        cells: [0, 1, 2],
        highlight: [0, 1, 2],
      },
    ],
  },
  exercise: {
    kind: 'function',
    id: 'cn-app-layer-01',
    title: '客户/服务器角色与协议归类',
    statement:
      '实现 solve(items)。items 是应用层概念标识数组，请返回同长度的类别编号数组：' +
      '0 = 客户端职责，1 = 服务器职责，2 = 应用层协议示例。' +
      '客户端职责标识：initiate_request（主动发起请求）、use_service（使用服务）、client_process（客户进程）。' +
      '服务器职责标识：passive_listen（被动监听）、provide_service（提供服务）、server_process（服务器进程）。' +
      '应用层协议标识：http（HTTP）、dns（DNS）、smtp（SMTP）、ftp（FTP）。' +
      "例如 solve(['initiate_request','http']) 返回 [0,2]。",
    entry: 'solve',
    starter: STARTER,
    language: 'js',
    tests: [
      { name: '主动请求与 HTTP', args: [['initiate_request', 'http']], expected: [0, 2] },
      { name: '使用服务与客户进程', args: [['use_service', 'client_process']], expected: [0, 0] },
      { name: '被动监听与提供服务', args: [['passive_listen', 'provide_service']], expected: [1, 1] },
      { name: '服务器进程与 DNS', args: [['server_process', 'dns']], expected: [1, 2] },
      { name: 'SMTP 与 FTP', args: [['smtp', 'ftp']], expected: [2, 2] },
      { name: '客户进程、服务器进程与 HTTP', args: [['client_process', 'server_process', 'http']], expected: [0, 1, 2] },
      { name: '三项混合', args: [['provide_service', 'ftp', 'initiate_request']], expected: [1, 2, 0] },
      { name: '被动监听与使用服务', args: [['passive_listen', 'use_service']], expected: [1, 0] },
      { name: 'DNS 与提供服务', args: [['dns', 'provide_service']], expected: [2, 1] },
    ],
    hints: [
      '主动发起请求、使用服务、客户进程归客户端职责 0。',
      '被动监听、提供服务、服务器进程归服务器职责 1。',
      'HTTP、DNS、SMTP、FTP 等协议名归应用层协议 2。',
    ],
  },
  quiz: [
    {
      id: 'cn-app-layer-q1',
      stem: '在客户/服务器（C/S）模型中，下列描述正确的是？',
      options: [
        '客户被动等待，服务器主动发起',
        '客户主动发起请求并使用服务，服务器被动监听并提供服务',
        '客户和服务器都必须一直在线',
        '客户与服务器是同一个进程',
      ],
      answer: 1,
      explain: 'C/S 模型中客户是请求方，主动发起连接；服务器是提供方，被动监听并为多个客户服务。',
      syllabusId: 'C-CN-06-01',
    },
    {
      id: 'cn-app-layer-q2',
      stem: '下列全部基于客户/服务器模型的应用层协议是？',
      options: ['HTTP、DNS、SMTP', 'IP、ARP、ICMP', 'TCP、UDP', 'CSMA/CD、CSMA/CA'],
      answer: 0,
      explain: 'HTTP、DNS、SMTP 等都是应用层协议，且基于 C/S 模型；IP/ARP/ICMP 属网络层，TCP/UDP 属传输层，CSMA 属数据链路层。',
      syllabusId: 'C-CN-06-01',
    },
    {
      id: 'cn-app-layer-q3',
      stem: '应用层的主要作用是？',
      options: [
        '为比特提供物理传输介质',
        '直接为用户应用进程提供网络服务，规定报文交互规则',
        '完成路由选择与分组转发',
        '实现端到端的可靠传输',
      ],
      answer: 1,
      explain: '应用层是最高层，直接为用户应用进程提供网络服务，规定应用报文的内容、格式与收发时机。',
      syllabusId: 'C-CN-06-01',
    },
  ],
};