import type { UnitContent } from './types';

const STARTER = `// apps：若干应用/业务场景名称。
// 返回每个场景更合适的传输层协议：TCP 或 UDP；无法识别返回“未知”。
function solve(apps) {
  // TODO: 识别 UDP 场景并区分未知
  const tcp = ['文件传输', '网页浏览', '电子邮件', '远程登录', 'SSH', 'FTP', 'HTTP', 'SMTP'];
  return apps.map((a) => (tcp.some((t) => a.includes(t)) ? 'TCP' : '其他'));
}
`;

export const tcpUdpCompareUnit: UnitContent = {
  id: 'cn-tcp-udp-compare',
  title: 'TCP 与 UDP 对比及选择依据',
  course: '计算机网络',
  chapter: '传输层',
  level: 'basic',
  summary:
    'TCP 面向连接、提供可靠有序的字节流传输、开销较大；UDP 无连接、尽最大努力交付、面向报文、开销小、实时性好。选择依据是应用对可靠性、有序性与实时性的取舍。',
  syllabus: [
    {
      syllabusId: 'C-CN-05-12',
      text: 'TCP 与 UDP 对比及选择依据',
    },
  ],
  explain: {
    paragraphs: [
      'TCP（传输控制协议）和 UDP（用户数据报协议）是传输层的两大协议。TCP 提供面向连接的、可靠的、有序的字节流服务：通信前要三次握手建立连接，传输中用序号、确认、重传、流量控制和拥塞控制保证可靠，通信结束要四次挥手释放连接。',
      'UDP 提供无连接的、尽最大努力交付的数据报服务：无需建立连接，不保证可靠、不保证有序，也不做拥塞控制，但首部只有 8 字节、开销小、时延低、实时性好，且支持一对一、一对多、多对多通信。',
      '选择依据取决于应用需求：对可靠性、完整性要求高、能容忍一定时延的业务用 TCP，如文件传输（FTP）、网页浏览（HTTP/HTTPS）、电子邮件（SMTP/POP3）、远程登录（Telnet/SSH）；对实时性要求高、能容忍少量丢包的业务用 UDP，如视频直播/流媒体、IP 电话（VoIP）、实时网络游戏、DNS 查询。',
      '记忆要点：TCP 是"可靠但较重"，UDP 是"轻快但不可靠"。TCP 首部最小 20 字节（最大 60 字节），UDP 首部固定 8 字节。需要注意 DNS 既可用 UDP（普通查询，53 端口）也可在响应过大或区域传送时用 TCP，但常规查询默认 UDP。',
    ],
    points: [
      'TCP：面向连接、可靠、有序、字节流，开销大。',
      'UDP：无连接、不可靠、面向报文，首部仅 8 字节、实时性好。',
      '文件传输/网页/邮件/远程登录偏向 TCP。',
      '实时音视频/直播/IP 电话/实时游戏/DNS 查询偏向 UDP。',
      'TCP 首部最小 20 字节，UDP 首部固定 8 字节。',
    ],
  },
  viz: 'array',
  vizData: {
    cells: [1, 2],
    steps: [
      {
        text: 'TCP 与 UDP 是传输层的两大协议，各有适用场景。',
        cells: [1, 2],
        highlight: [0, 1],
      },
      {
        text: 'TCP 面向连接、可靠有序，适合文件传输、网页、邮件等。',
        cells: [1, 2],
        highlight: [0],
      },
      {
        text: 'UDP 无连接、开销小、实时性好，适合直播、IP 电话、实时游戏。',
        cells: [1, 2],
        highlight: [1],
      },
      {
        text: '首部开销：TCP 最小 20 字节，UDP 固定 8 字节。',
        cells: [1, 2],
        highlight: [1],
      },
    ],
  },
  exercise: {
    kind: 'function',
    id: 'cn-tcp-udp-compare-01',
    title: '为应用场景选择传输层协议',
    statement:
      '实现 solve(apps)。apps 是若干应用/业务场景名称，返回与输入等长的新数组，给出每个场景更合适的传输层协议「TCP」或「UDP」；无法识别的返回「未知」。可按关键字判定：文件传输/网页/邮件/远程登录/SSH/FTP/HTTP/SMTP 为 TCP；直播/流媒体/实时游戏/IP 电话/DNS 查询/广播/音视频 为 UDP。',
    entry: 'solve',
    starter: STARTER,
    language: 'js',
    tests: [
      {
        name: '文件传输、视频直播、网页浏览、实时游戏',
        args: [['文件传输', '视频直播', '网页浏览', '实时游戏']],
        expected: ['TCP', 'UDP', 'TCP', 'UDP'],
      },
      {
        name: '电子邮件、IP 电话、DNS 查询',
        args: [['电子邮件', 'IP电话', 'DNS查询']],
        expected: ['TCP', 'UDP', 'UDP'],
      },
      {
        name: 'FTP 与流媒体',
        args: [['FTP', '流媒体']],
        expected: ['TCP', 'UDP'],
      },
      {
        name: 'SSH 与广播',
        args: [['SSH', '广播']],
        expected: ['TCP', 'UDP'],
      },
      {
        name: 'HTTP 与 SMTP 均为 TCP',
        args: [['HTTP', 'SMTP']],
        expected: ['TCP', 'TCP'],
      },
      {
        name: '空数组',
        args: [[]],
        expected: [],
      },
      {
        name: '无法识别返回未知',
        args: [['未知应用']],
        expected: ['未知'],
      },
      {
        name: '视频直播与远程登录',
        args: [['视频直播', '远程登录']],
        expected: ['UDP', 'TCP'],
      },
    ],
    hints: [
      '先建立 TCP 场景与 UDP 场景两组关键字。',
      '逐个匹配：命中 TCP 组返回 TCP，命中 UDP 组返回 UDP。',
      '两组都不命中返回「未知」，空输入返回空数组。',
    ],
  },
  quiz: [
    {
      id: 'cn-tcp-udp-compare-q1',
      stem: '下列应用通常采用 UDP 的是？',
      options: ['文件传输', '网页浏览', '视频直播', '电子邮件'],
      answer: 2,
      explain: '视频直播对实时性要求高、可容忍少量丢包，通常使用 UDP；其余多要求可靠传输，使用 TCP。',
      syllabusId: 'C-CN-05-12',
    },
    {
      id: 'cn-tcp-udp-compare-q2',
      stem: '与 UDP 相比，TCP 的主要特点是？',
      options: [
        '无连接、开销小',
        '面向连接、可靠、有序',
        '首部固定 8 字节',
        '尽最大努力交付、不保证顺序',
      ],
      answer: 1,
      explain: 'TCP 面向连接，通过序号、确认、重传等机制提供可靠、有序的字节流服务。',
      syllabusId: 'C-CN-05-12',
    },
    {
      id: 'cn-tcp-udp-compare-q3',
      stem: 'TCP 首部的最小长度是多少字节？',
      options: ['8', '12', '20', '40'],
      answer: 2,
      explain: 'TCP 首部最小 20 字节（不含选项），最大 60 字节；UDP 首部固定 8 字节。',
      syllabusId: 'C-CN-05-12',
    },
  ],
};