import type { UnitContent } from './types';

const STARTER = `// segments 是到达主机的报文数组，每项形如 { proto: 'TCP' | 'UDP', dstPort: number }。
// 根据目的端口把报文分用到应用层服务，返回服务名数组；未知端口返回 'unknown'。
// TCP：80 HTTP、443 HTTPS、25 SMTP、21 FTP、22 SSH、110 POP3、23 Telnet。
// UDP：53 DNS、67 DHCP、123 NTP。其余一律 'unknown'。
function solve(segments) {
  // TODO: 遍历 segments，按 proto 与 dstPort 查表
  return segments.map(() => 'unknown');
}
`;

export const portDemuxUnit: UnitContent = {
  id: 'cn-port-demux',
  title: '传输层端口号与复用/分用',
  course: '计算机网络',
  chapter: '传输层',
  level: 'basic',
  summary:
    '端口号是传输层区分应用进程的服务访问点，占 16 位（0~65535）。发送方多个应用进程通过不同端口共用网络层称为复用，接收方按目的端口把报文交给对应进程称为分用。TCP 与 UDP 的端口空间相互独立。',
  syllabus: [
    {
      syllabusId: 'C-CN-05-01',
      text: '传输层功能、端口号与复用/分用',
    },
  ],
  explain: {
    paragraphs: [
      '传输层要实现进程到进程的通信。IP 地址只能定位到主机，无法区分同一主机上的不同应用进程，因此传输层引入端口号作为服务访问点（SAP），用 IP 地址加端口号唯一标识一个通信端点。',
      '端口号占 16 位，取值范围 0~65535，分为三类：熟知端口 0~1023，分配给常用服务，如 HTTP 80、HTTPS 443、DNS 53、SMTP 25、FTP 21、SSH 22、POP3 110、Telnet 23；登记端口 1024~49151，供厂商或用户登记使用；动态（短暂）端口 49152~65535，由客户端临时申请。',
      '复用发生在发送方：一台主机上的多个应用进程可以各自使用不同端口，把数据交给传输层，传输层加上端口号后统一交给网络层，共用同一条网络连接。分用发生在接收方：传输层根据报文首部中的目的端口号，把数据交付给对应的应用进程。',
      'TCP 和 UDP 有各自独立的端口空间，同一个端口号可以分别被 TCP 和 UDP 使用。例如 TCP 53 用于 DNS 区域传送，UDP 53 用于常规域名查询；判断报文归属时既要看目的端口号，也要看承载它的传输层协议。',
      '常见的分用错误是只看端口号不看协议，或把 IP 地址当作进程标识。正确的做法是：先看 IP 首部确定目的主机，再看传输层协议与目的端口，最后按（协议，端口）把报文交付给对应进程；未知端口通常丢弃并返回 ICMP 端口不可达。',
    ],
    points: [
      '端口号是传输层服务访问点，占 16 位，取值 0~65535。',
      '熟知端口 0~1023：HTTP 80、HTTPS 443、DNS 53、SMTP 25、FTP 21、SSH 22、POP3 110、Telnet 23。',
      '登记端口 1024~49151；动态端口 49152~65535。',
      '复用：发送方多个进程共用网络层；分用：接收方按目的端口交付给进程。',
      'TCP 与 UDP 端口空间独立，分用时必须同时看协议和端口号。',
    ],
  },
  viz: 'array',
  vizData: {
    cells: [80, 443, 53, 25, 21],
    steps: [
      {
        text: '到达主机的报文带有目的端口号，传输层依次读取并准备分用。',
        cells: [80, 443, 53, 25, 21],
        highlight: [],
      },
      {
        text: 'TCP 目的端口 80 命中熟知端口，把报文交给 HTTP 服务。',
        cells: [80, 443, 53, 25, 21],
        highlight: [0],
      },
      {
        text: 'TCP 目的端口 443 交给 HTTPS 服务，用于加密的 Web 访问。',
        cells: [80, 443, 53, 25, 21],
        highlight: [1],
      },
      {
        text: 'UDP 目的端口 53 交给 DNS 服务；TCP 的 25、21 分别交给 SMTP 与 FTP。',
        cells: [80, 443, 53, 25, 21],
        highlight: [2, 3, 4],
      },
      {
        text: '若目的端口不在映射表中，则返回 unknown，实际系统中通常丢弃该报文。',
        cells: [80, 443, 53, 25, 21],
        highlight: [],
      },
    ],
  },
  exercise: {
    kind: 'function',
    id: 'cn-port-demux-01',
    title: '按协议与目的端口完成分用',
    statement:
      "实现 solve(segments)。segments 是到达主机的报文数组，每项形如 { proto: 'TCP' 或 'UDP', dstPort: 数字 }。按下面的熟知端口映射返回服务名数组：TCP 80→'HTTP'、443→'HTTPS'、25→'SMTP'、21→'FTP'、22→'SSH'、110→'POP3'、23→'Telnet'；UDP 53→'DNS'、67→'DHCP'、123→'NTP'。未在映射表中的（协议，端口）组合一律返回 'unknown'。按输入顺序输出，segments 为空时返回空数组。",
    entry: 'solve',
    starter: STARTER,
    language: 'js',
    tests: [
      {
        name: 'TCP 80 与 UDP 53',
        args: [[{ proto: 'TCP', dstPort: 80 }, { proto: 'UDP', dstPort: 53 }]],
        expected: ['HTTP', 'DNS'],
      },
      {
        name: 'HTTPS、SMTP、FTP',
        args: [[{ proto: 'TCP', dstPort: 443 }, { proto: 'TCP', dstPort: 25 }, { proto: 'TCP', dstPort: 21 }]],
        expected: ['HTTPS', 'SMTP', 'FTP'],
      },
      {
        name: 'TCP 与 UDP 端口空间独立',
        args: [[{ proto: 'UDP', dstPort: 53 }, { proto: 'TCP', dstPort: 53 }]],
        expected: ['DNS', 'unknown'],
      },
      { name: '非熟知端口', args: [[{ proto: 'TCP', dstPort: 8080 }]], expected: ['unknown'] },
      { name: '空报文数组', args: [[]], expected: [] },
      {
        name: 'SSH、POP3、Telnet、DHCP、NTP',
        args: [
          [
            { proto: 'TCP', dstPort: 22 },
            { proto: 'TCP', dstPort: 110 },
            { proto: 'TCP', dstPort: 23 },
            { proto: 'UDP', dstPort: 67 },
            { proto: 'UDP', dstPort: 123 },
          ],
        ],
        expected: ['SSH', 'POP3', 'Telnet', 'DHCP', 'NTP'],
      },
      { name: '端口 80 用 UDP 不命中映射', args: [[{ proto: 'UDP', dstPort: 80 }]], expected: ['unknown'] },
      {
        name: '混合顺序保持输出顺序',
        args: [[{ proto: 'UDP', dstPort: 123 }, { proto: 'TCP', dstPort: 80 }, { proto: 'TCP', dstPort: 21 }]],
        expected: ['NTP', 'HTTP', 'FTP'],
      },
    ],
    hints: [
      '建立两张映射表：TCP 端口→服务名、UDP 端口→服务名。',
      '遍历 segments，先按 proto 选择映射表，再查 dstPort。',
      '查不到时返回字符串 unknown。',
      '结果数组的顺序必须与输入 segments 的顺序一致。',
    ],
  },
  quiz: [
    {
      id: 'cn-port-demux-q1',
      stem: '传输层引入端口号的主要目的是？',
      options: [
        '标识主机的物理地址',
        '区分同一主机上的不同应用进程，实现进程到进程通信',
        '代替 IP 地址完成路由选择',
        '对数据进行加密和压缩',
      ],
      answer: 1,
      explain: 'IP 地址只能定位主机，端口号作为传输层 SAP 区分同一主机上的不同进程，配合 IP 地址唯一标识通信端点。',
      syllabusId: 'C-CN-05-01',
    },
    {
      id: 'cn-port-demux-q2',
      stem: '熟知端口号的取值范围是？',
      options: ['0~1023', '1024~49151', '49152~65535', '0~65535'],
      answer: 0,
      explain: '熟知端口为 0~1023，登记端口为 1024~49151，动态端口为 49152~65535，端口号总范围是 0~65535。',
      syllabusId: 'C-CN-05-01',
    },
    {
      id: 'cn-port-demux-q3',
      stem: '接收方传输层根据目的端口把报文交付给对应应用进程，这一过程称为？',
      options: ['复用', '分用', '封装', '路由'],
      answer: 1,
      explain: '发送方多个进程共用网络层称为复用；接收方按目的端口把报文交付给对应进程称为分用。',
      syllabusId: 'C-CN-05-01',
    },
  ],
};