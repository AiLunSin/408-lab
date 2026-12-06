import type { UnitContent } from './types';

const STARTER = `// FTP 使用两条 TCP 连接：
// - 控制连接：默认服务器端口 21，贯穿整个会话，传输 FTP 命令与响应；
// - 数据连接：传输文件内容或目录列表（主动模式默认服务器端口 20，被动模式端口随机）。
// solve(commands)：commands 为 FTP 命令名数组。
// 返回数组，1 表示该命令经控制连接，2 表示该命令触发目录/文件数据经数据连接，顺序一致。
// LIST、RETR、STOR 触发数据传输，返回 2；其余命令（USER、PASS、CWD、PASV、PORT、QUIT 等）返回 1。
function solve(commands) {
  // TODO: 判断每条命令使用的连接类型
  return [0];
}
`;

export const cnFtpUnit: UnitContent = {
  id: 'cn-ftp',
  title: 'FTP 文件传输协议',
  course: '计算机网络',
  chapter: '应用层',
  level: 'advanced',
  summary:
    'FTP 采用客户/服务器模型，使用两条并行的 TCP 连接：控制连接默认使用服务器 21 端口，贯穿整个会话传输命令与响应；数据连接用于传输文件内容或目录列表，主动模式下服务器用 20 端口主动连接客户端，被动模式下客户端连接服务器随机端口。控制连接与数据连接分离，称为带外控制。',
  syllabus: [
    {
      syllabusId: 'C-CN-06-05',
      text: 'FTP 文件传输协议',
    },
  ],
  explain: {
    paragraphs: [
      'FTP（File Transfer Protocol）是应用层的文件传输协议，采用客户/服务器模型。它最显著的特点是使用两条 TCP 连接：一条控制连接（control connection）和一条数据连接（data connection）。控制连接在整个会话期间保持打开，数据连接则按需建立、传输完毕后关闭。',
      '控制连接由客户端主动连接服务器的 21 端口，用来传送 FTP 命令（如 USER、PASS、CWD、LIST、RETR、STOR、QUIT）和服务器响应。因为控制信息与数据走不同连接，FTP 被称为“带外控制”（out-of-band control），这与 HTTP 在同一连接上传送控制与数据不同。',
      '数据连接用于传输文件内容或目录列表。主动模式（PORT）下，服务器用 20 端口主动连接客户端事先告知的端口；被动模式（PASV）下，服务器开放一个随机端口并告知客户端，由客户端主动连接。由于防火墙常阻止外部主动连接，被动模式在现实中更常用。',
      '需要注意：LIST、RETR（下载）、STOR（上传）命令本身通过控制连接发送，但它们触发的目录列表或文件数据经数据连接传输。考试问“该操作使用的连接”时，通常指数据传输所走的连接。',
      'FTP 明文传输用户名、口令与文件内容，安全性差；FTPS 在 TLS 之上加密，SFTP 则基于 SSH 提供安全的文件传输，二者与 FTP 并不相同。',
    ],
    points: [
      'FTP 使用两条 TCP 连接：控制连接 + 数据连接。',
      '控制连接默认服务器 21 端口，贯穿会话，传命令与响应。',
      '数据连接传文件/目录列表；主动模式服务器 20 端口，被动模式随机端口。',
      '控制与数据分离，称为带外控制。',
      'LIST、RETR、STOR 触发数据连接；USER、PASS、PASV 等走控制连接。',
    ],
  },
  viz: 'array',
  vizData: {
    cells: [1, 1, 2],
    steps: [
      {
        text: '依次分析三条命令：USER 登录、PASS 口令、LIST 列目录。',
        cells: [],
        highlight: [],
      },
      {
        text: 'USER 通过控制连接（21 端口）发送命令，记 1。',
        cells: [1],
        highlight: [0],
      },
      {
        text: 'PASS 同样通过控制连接发送，记 1。',
        cells: [1, 1],
        highlight: [1],
      },
      {
        text: 'LIST 命令经控制连接发出，但目录列表数据经数据连接传输，记 2。',
        cells: [1, 1, 2],
        highlight: [2],
      },
      {
        text: '结果 [1,1,2]：控制连接传命令，数据连接传数据。',
        cells: [1, 1, 2],
        highlight: [0, 1, 2],
      },
    ],
  },
  exercise: {
    kind: 'function',
    id: 'cn-ftp-01',
    title: '判断 FTP 命令使用的连接类型',
    statement:
      '实现 solve(commands)。commands 是 FTP 命令名数组，返回同长度数组，' +
      '1 表示该命令经控制连接处理，2 表示该命令触发目录列表或文件数据传输（走数据连接）。' +
      '判定规则：LIST（列目录）、RETR（下载文件）、STOR（上传文件）返回 2；' +
      '其余命令（包括 USER、PASS、CWD、PASV、PORT、QUIT 等）返回 1。' +
      "例如 solve(['USER','LIST']) 返回 [1,2]。",
    entry: 'solve',
    starter: STARTER,
    language: 'js',
    tests: [
      { name: '登录命令走控制连接', args: [['USER', 'PASS']], expected: [1, 1] },
      { name: 'LIST 走数据连接', args: [['LIST']], expected: [2] },
      { name: 'RETR 走数据连接', args: [['RETR']], expected: [2] },
      { name: 'STOR 走数据连接', args: [['STOR']], expected: [2] },
      { name: 'PASV 后 LIST', args: [['PASV', 'LIST']], expected: [1, 2] },
      { name: '切换目录后下载再退出', args: [['CWD', 'RETR', 'QUIT']], expected: [1, 2, 1] },
      { name: '主动模式上传', args: [['PORT', 'STOR']], expected: [1, 2] },
      { name: '完整会话命令序列', args: [['USER', 'PASS', 'CWD', 'PASV', 'LIST', 'RETR', 'STOR', 'QUIT']], expected: [1, 1, 1, 1, 2, 2, 2, 1] },
    ],
    hints: [
      '三个触发数据传输的命令是 LIST、RETR、STOR。',
      '用 includes 或逐个比较判断命令是否属于这三类。',
      '其余命令一律返回 1。',
    ],
  },
  quiz: [
    {
      id: 'cn-ftp-q1',
      stem: 'FTP 在传输文件时使用几条 TCP 连接？',
      options: ['仅一条控制连接', '仅一条数据连接', '控制连接与数据连接各一条，共两条', '每个文件三条连接'],
      answer: 2,
      explain: 'FTP 使用一条控制连接传命令与响应、一条数据连接传文件或目录数据，二者分离。',
      syllabusId: 'C-CN-06-05',
    },
    {
      id: 'cn-ftp-q2',
      stem: 'FTP 控制连接默认使用的服务器端口是？',
      options: ['20', '21', '25', '80'],
      answer: 1,
      explain: '控制连接默认使用服务器 21 端口；主动模式的数据连接使用服务器 20 端口。',
      syllabusId: 'C-CN-06-05',
    },
    {
      id: 'cn-ftp-q3',
      stem: '关于 FTP 主动模式与被动模式，正确的是？',
      options: ['主动模式下客户端用 20 端口连接服务器', '被动模式下服务器主动连接客户端', '主动模式下服务器用 20 端口主动连接客户端', '两种模式下数据连接都由服务器发起'],
      answer: 2,
      explain: '主动模式（PORT）由服务器用 20 端口主动连接客户端；被动模式（PASV）由客户端连接服务器开放的随机端口。',
      syllabusId: 'C-CN-06-05',
    },
  ],
};