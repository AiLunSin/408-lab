import type { UnitContent } from './types';

const STARTER = `// 邮件读取协议：POP3 与 IMAP。
// protocol 取 'pop3' 或 'imap'，total 为服务器初始邮件数，
// actions 是操作数组，元素为 'retrieve'（读取）、'flag'（标记）、'delete'（删除）。
// 规则：
//   POP3 默认“下载并删除”，retrieve 会把邮件从服务器取走；
//   IMAP 默认“下载但保留”，retrieve 不减少服务器邮件；
//   flag 只做标记，不改变服务器邮件数；
//   delete 显式删除一封邮件（没有邮件时不变）。
// 返回执行完所有操作后服务器上剩余的邮件数。
function solve(protocol, total, actions) {
  // TODO: 按协议语义逐条处理操作，统计服务器剩余邮件数
  return -1;
}
`;

export const cnMailProtocolUnit: UnitContent = {
  id: 'cn-mail-protocol',
  title: '邮件读取协议：POP3 与 IMAP',
  course: '计算机网络',
  chapter: '应用层',
  level: 'basic',
  summary:
    'POP3 与 IMAP 都是邮件读取协议。POP3 简单，默认把邮件下载到本地并从服务器删除，适合单设备离线阅读；IMAP 支持在服务器上保留和管理邮件、只读取邮件头、多设备同步，功能更丰富但实现更复杂。',
  syllabus: [
    {
      syllabusId: 'C-CN-06-07',
      text: '邮件读取协议 POP3 与 IMAP',
    },
  ],
  explain: {
    paragraphs: [
      '电子邮件系统发送邮件使用 SMTP，读取邮件则使用 POP3 或 IMAP。用户代理（邮件客户端）通过这两个协议从邮件服务器上取回邮件。它们工作在应用层，通常分别使用 TCP 110 端口（POP3）和 TCP 143 端口（IMAP）。',
      'POP3（Post Office Protocol version 3）协议简单，采用“下载并删除”模式：客户端把邮件全部下载到本地后，服务器上的副本通常被删除（也可配置保留一段时间）。它的优点是实现简单、离线阅读方便；缺点是邮件分散在各设备本地，难以多设备同步，也无法只查看邮件头。',
      'IMAP（Internet Message Access Protocol）采用“联机/保留”模式：邮件始终保存在服务器上，客户端只是同步邮件的视图。它支持多设备访问同一邮箱、在服务器上建立文件夹、标记已读/未读、只下载邮件头再按需下载正文，适合移动办公和多终端场景。',
      '两者都不负责邮件发送，发送仍由 SMTP 完成；也不负责邮件在服务器之间的传输。408 常考：POP3 与 IMAP 的默认行为差异、端口号、适用场景，以及“用户代理读取邮件用哪个协议”这类判断。',
      '本题把协议差异抽象成服务器邮件数模型：POP3 的 retrieve 会减少服务器邮件，IMAP 的 retrieve 不减少；delete 是显式删除；flag 只做标记，不影响服务器邮件数量。',
    ],
    points: [
      'POP3 默认下载并删除服务器副本，适合单设备离线阅读。',
      'IMAP 默认在服务器保留邮件，支持多设备同步与服务器端文件夹管理。',
      'POP3 常用 TCP 110 端口，IMAP 常用 TCP 143 端口。',
      '读取邮件用 POP3/IMAP，发送邮件用 SMTP。',
      'IMAP 可只取邮件头、标记状态，POP3 能力较弱。',
    ],
  },
  viz: 'array',
  vizData: {
    cells: [1, 2, 3],
    steps: [
      {
        text: '服务器上有 3 封邮件，cells 表示邮件编号 1、2、3。',
        cells: [1, 2, 3],
        highlight: [0, 1, 2],
      },
      {
        text: 'POP3 执行 retrieve：下载第 1 封并从服务器删除。',
        cells: [1, 2, 3],
        highlight: [0],
      },
      {
        text: 'POP3 再 retrieve：下载第 2 封，服务器只剩第 3 封。',
        cells: [1, 2, 3],
        highlight: [1],
      },
      {
        text: '若改用 IMAP：retrieve 只是读取，服务器仍保留全部 3 封。',
        cells: [1, 2, 3],
        highlight: [0, 1, 2],
      },
      {
        text: 'IMAP 执行 delete 才显式删除一封，服务器剩余 2 封。',
        cells: [1, 2, 3],
        highlight: [0],
      },
    ],
  },
  exercise: {
    kind: 'function',
    id: 'cn-mail-protocol-01',
    title: '模拟 POP3 与 IMAP 的服务器邮件变化',
    statement:
      '实现 solve(protocol, total, actions)。protocol 为 "pop3" 或 "imap"，total 为服务器初始邮件数，' +
      'actions 为操作数组，元素取值为 "retrieve"（读取）、"flag"（标记）、"delete"（删除）。' +
      'POP3 的 retrieve 表示下载并删除一封服务器邮件；IMAP 的 retrieve 表示读取但保留在服务器。' +
      'flag 只做标记，不改变服务器邮件数；delete 显式删除一封邮件（没有邮件时数量不变，不会变成负数）。' +
      '返回执行完所有操作后服务器上剩余的邮件数。' +
      '例如 solve("pop3", 3, ["retrieve","retrieve"]) 返回 1，solve("imap", 3, ["retrieve","retrieve"]) 返回 3。',
    entry: 'solve',
    starter: STARTER,
    language: 'js',
    tests: [
      { name: 'POP3 连续读取两封', args: ['pop3', 3, ['retrieve', 'retrieve']], expected: 1 },
      { name: 'IMAP 连续读取两份仍保留', args: ['imap', 3, ['retrieve', 'retrieve']], expected: 3 },
      { name: 'POP3 读取后显式删除', args: ['pop3', 2, ['retrieve', 'delete']], expected: 0 },
      { name: 'IMAP 显式删除一封', args: ['imap', 2, ['delete']], expected: 1 },
      { name: '无操作时数量不变', args: ['pop3', 1, []], expected: 1 },
      { name: 'IMAP 读取不改变数量', args: ['imap', 1, ['retrieve']], expected: 1 },
      { name: 'POP3 重复读取不会变成负数', args: ['pop3', 1, ['retrieve', 'retrieve']], expected: 0 },
      {
        name: 'IMAP 读取、删除后再读取',
        args: ['imap', 2, ['retrieve', 'delete', 'retrieve']],
        expected: 1,
      },
      { name: 'POP3 标记不影响服务器', args: ['pop3', 1, ['flag']], expected: 1 },
      { name: '空邮箱删除仍为 0', args: ['imap', 0, ['retrieve']], expected: 0 },
    ],
    hints: [
      '用变量 left 记录服务器剩余邮件数，初始为 total。',
      'POP3 下 retrieve 且 left > 0 时 left 减 1；IMAP 下 retrieve 不变。',
      'delete 且 left > 0 时 left 减 1；flag 不改 left。',
      '所有减少操作都要判空，避免出现负数。',
    ],
  },
  quiz: [
    {
      id: 'cn-mail-protocol-q1',
      stem: 'POP3 协议默认的邮件处理方式是？',
      options: [
        '下载并删除服务器上的副本',
        '只在服务器保留，永不下载',
        '只下载邮件头',
        '把邮件转发给其他服务器',
      ],
      answer: 0,
      explain: 'POP3 默认把邮件下载到本地并删除服务器副本，因此难以多设备同步；可配置保留但非默认行为。',
      syllabusId: 'C-CN-06-07',
    },
    {
      id: 'cn-mail-protocol-q2',
      stem: '需要多设备同步同一邮箱、在服务器上管理文件夹，应优先使用？',
      options: ['SMTP', 'POP3', 'IMAP', 'FTP'],
      answer: 2,
      explain: 'IMAP 把邮件保留在服务器并支持文件夹、标记与多设备同步；POP3 以本地下载为主，不适合多端同步。',
      syllabusId: 'C-CN-06-07',
    },
    {
      id: 'cn-mail-protocol-q3',
      stem: '发送电子邮件使用的协议是？',
      options: ['POP3', 'IMAP', 'SMTP', 'HTTP'],
      answer: 2,
      explain: 'SMTP 负责发送邮件，POP3/IMAP 负责从服务器读取邮件，二者职责不同。',
      syllabusId: 'C-CN-06-07',
    },
  ],
};