import type { UnitContent } from './types';

const STARTER = `// commands：若干 SMTP 命令字符串（如 "MAIL FROM:<a@x.com>"）。
// 返回每个命令所处阶段：「标识」「发件人」「收件人」「数据」「结束」；无法识别返回“其他”。
// 规则：HELO/EHLO 为标识；MAIL FROM 为发件人；RCPT TO 为收件人；DATA 为数据；QUIT 为结束。
function solve(commands) {
  // TODO: 补全收件人、数据、结束与未知命令的判定
  return commands.map((c) => (c.startsWith('MAIL FROM') ? '发件人' : '其他'));
}
`;

export const cnEmailSmtpUnit: UnitContent = {
  id: 'cn-email-smtp',
  title: '电子邮件系统与 SMTP',
  course: '计算机网络',
  chapter: '应用层',
  level: 'advanced',
  summary:
    '电子邮件系统由用户代理、邮件服务器和邮件协议组成。SMTP 负责用户发送邮件以及邮件服务器之间传递邮件，使用 TCP 25 端口；用户从服务器读取邮件使用 POP3 或 IMAP。SMTP 只能直接传输 ASCII 文本，非 ASCII 内容需用 MIME 编码。',
  syllabus: [
    {
      syllabusId: 'C-CN-06-06',
      text: '电子邮件系统与 SMTP',
    },
  ],
  explain: {
    paragraphs: [
      '电子邮件系统主要由三部分组成：用户代理（UA，如邮件客户端）、邮件服务器和邮件协议。用户代理帮助用户撰写、显示、处理和收发邮件；邮件服务器负责保存和转发邮件，并维护用户邮箱；协议则规范邮件在用户代理与服务器、服务器与服务器之间的交互。',
      'SMTP（Simple Mail Transfer Protocol，简单邮件传输协议）用于「发送」邮件：用户代理把邮件推送到发送方邮件服务器，发送方邮件服务器再把邮件推送到接收方邮件服务器。SMTP 使用 TCP 连接，默认端口 25，采用「推（push）」的方式工作。',
      '用户从接收方邮件服务器读取邮件则使用 POP3（邮局协议第 3 版，默认 TCP 110）或 IMAP（因特网邮件访问协议，默认 TCP 143）。POP3 通常把邮件下载到本地，IMAP 则支持在服务器上管理邮件文件夹，适合多设备访问。',
      'SMTP 的典型命令交互为：HELO/EHLO 标识身份，MAIL FROM 指明发件人，RCPT TO 指明收件人，DATA 开始传输邮件内容，最后以「.」结束数据并以 QUIT 断开。由于 SMTP 最初只能传输 ASCII 文本，要发送中文、附件等非 ASCII 内容，需使用 MIME（多用途因特网邮件扩展）进行编码。',
    ],
    points: [
      '电子邮件系统：用户代理、邮件服务器、邮件协议。',
      'SMTP 用于发送及服务器间传递邮件，TCP 25 端口，推方式。',
      'POP3（TCP 110）与 IMAP（TCP 143）用于读取邮件。',
      'SMTP 命令：HELO/EHLO、MAIL FROM、RCPT TO、DATA、QUIT。',
      'SMTP 仅直接传输 ASCII，非 ASCII 内容需 MIME 编码。',
    ],
  },
  viz: 'array',
  vizData: {
    cells: [1, 2, 3, 4, 5],
    steps: [
      {
        text: 'HELO / EHLO：客户端向服务器标识自己的身份域。',
        cells: [1, 2, 3, 4, 5],
        highlight: [0],
      },
      {
        text: 'MAIL FROM：指明发件人的邮箱地址。',
        cells: [1, 2, 3, 4, 5],
        highlight: [1],
      },
      {
        text: 'RCPT TO：指明一个或多个收件人的邮箱地址。',
        cells: [1, 2, 3, 4, 5],
        highlight: [2],
      },
      {
        text: 'DATA：开始传输邮件内容，以单独一行「.」结束。',
        cells: [1, 2, 3, 4, 5],
        highlight: [3],
      },
      {
        text: 'QUIT：结束 SMTP 会话并断开连接。',
        cells: [1, 2, 3, 4, 5],
        highlight: [4],
      },
    ],
  },
  exercise: {
    kind: 'function',
    id: 'cn-email-smtp-01',
    title: '识别 SMTP 命令所处阶段',
    statement:
      '实现 solve(commands)。commands 是若干 SMTP 命令字符串（如 "MAIL FROM:<a@x.com>"），返回与输入等长的新数组，给出每个命令所处阶段：「标识」「发件人」「收件人」「数据」「结束」；无法识别的返回「其他」。规则：以 HELO 或 EHLO 开头为标识；以 MAIL FROM 开头为发件人；以 RCPT TO 开头为收件人；以 DATA 开头为数据；以 QUIT 开头为结束。',
    entry: 'solve',
    starter: STARTER,
    language: 'js',
    tests: [
      {
        name: '完整 SMTP 会话命令序列',
        args: [
          [
            'HELO mail.example.com',
            'MAIL FROM:<a@x.com>',
            'RCPT TO:<b@y.com>',
            'DATA',
            'QUIT',
          ],
        ],
        expected: ['标识', '发件人', '收件人', '数据', '结束'],
      },
      {
        name: 'EHLO、收件人与数据',
        args: [['EHLO client', 'RCPT TO:<c@z.com>', 'DATA']],
        expected: ['标识', '收件人', '数据'],
      },
      {
        name: 'QUIT 属于结束',
        args: [['QUIT']],
        expected: ['结束'],
      },
      {
        name: 'NOOP 无法识别',
        args: [['NOOP']],
        expected: ['其他'],
      },
      {
        name: '空数组',
        args: [[]],
        expected: [],
      },
      {
        name: 'MAIL FROM 属于发件人',
        args: [['MAIL FROM:<x@y.com>']],
        expected: ['发件人'],
      },
      {
        name: 'RCPT TO 属于收件人',
        args: [['RCPT TO:<z@y.com>']],
        expected: ['收件人'],
      },
      {
        name: 'EHLO 与 QUIT',
        args: [['EHLO test', 'QUIT']],
        expected: ['标识', '结束'],
      },
    ],
    hints: [
      '用 startsWith 判断命令前缀，注意 HELO 与 EHLO 要分别判断。',
      '顺序：HELO/EHLO → MAIL FROM → RCPT TO → DATA → QUIT。',
      '都不匹配返回「其他」，空输入返回空数组。',
    ],
  },
  quiz: [
    {
      id: 'cn-email-smtp-q1',
      stem: 'SMTP 使用的传输层协议和默认端口是？',
      options: ['UDP 25', 'TCP 25', 'TCP 110', 'UDP 53'],
      answer: 1,
      explain: 'SMTP 使用 TCP 连接，默认端口 25；POP3 默认 TCP 110，IMAP 默认 TCP 143。',
      syllabusId: 'C-CN-06-06',
    },
    {
      id: 'cn-email-smtp-q2',
      stem: '用户从邮件服务器读取邮件常用的协议是？',
      options: ['SMTP', 'POP3 或 IMAP', 'HTTP', 'FTP'],
      answer: 1,
      explain: 'SMTP 负责发送邮件，读取邮件使用 POP3 或 IMAP；POP3 默认 TCP 110，IMAP 默认 TCP 143。',
      syllabusId: 'C-CN-06-06',
    },
    {
      id: 'cn-email-smtp-q3',
      stem: 'SMTP 最初只能传输 ASCII 文本，要发送附件或中文邮件需要借助？',
      options: ['MIME', 'HTML', 'FTP', 'ARP'],
      answer: 0,
      explain: 'MIME（多用途因特网邮件扩展）对非 ASCII 内容进行编码，使 SMTP 可以传输附件、图片和中文等。',
      syllabusId: 'C-CN-06-06',
    },
  ],
};