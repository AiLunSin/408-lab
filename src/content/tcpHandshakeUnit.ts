import type { UnitContent } from './types';

const STARTER = `// TCP 三次握手：给定客户端初始序号 cIsn、服务器初始序号 sIsn，
// 返回第三次握手（客户端发送 ACK）时的 [seq, ack]。
// 序号为 32 位无符号数，加 1 后按 2^32 回绕。
function solve(cIsn, sIsn) {
  // TODO: 第三次握手 seq = cIsn+1，ack = sIsn+1，均对 2^32 取模
  return [cIsn, sIsn];
}
`;

export const tcpHandshakeUnit: UnitContent = {
  id: 'cn-tcp-handshake',
  title: 'TCP 三次握手',
  course: '计算机网络',
  chapter: '传输层',
  level: 'advanced',
  summary:
    'TCP 通过三次握手建立连接：客户端 SYN → 服务器 SYN+ACK → 客户端 ACK。三次交换各自的初始序号（ISN）并互相确认，确保双方收发能力正常、序号同步。',
  syllabus: [{ syllabusId: 'C-CN-05-04', text: 'TCP 连接管理：三次握手' }],
  explain: {
    paragraphs: [
      'TCP 是面向连接的可靠传输协议，通信前必须建立连接。三次握手完成两件事：同步双方的初始序号（ISN），并确认双方的发送与接收能力都正常。',
      '第一次握手：客户端发送 SYN=1、seq=x（客户端 ISN），进入 SYN-SENT 状态。第二次握手：服务器收到后回复 SYN=1、ACK=1、seq=y（服务器 ISN）、ack=x+1，进入 SYN-RCVD 状态。第三次握手：客户端回复 ACK=1、seq=x+1、ack=y+1，双方进入 ESTABLISHED。',
      '为什么必须三次而不是两次？两次只能确认“客户端→服务器”方向可达；第三次 ACK 让服务器确认“服务器→客户端”方向也可达，并能防止历史失效的重复 SYN 建立错误连接。',
      '序号是 32 位无符号数，达到 2^32−1 后回绕到 0。因此 ack/seq 的“加 1”要按模 2^32 计算：例如 ISN=4294967295 时，下一个序号为 0。',
      'SYN 报文不携带数据，但会消耗一个序号；因此第一次 SYN 的 seq=x 之后，客户端下一次发送数据从 x+1 开始。',
    ],
    points: [
      '三步：SYN(seq=x) → SYN+ACK(seq=y, ack=x+1) → ACK(seq=x+1, ack=y+1)。',
      '第三次握手客户端 seq=cIsn+1，ack=sIsn+1。',
      'SYN 消耗一个序号，故下一次序号要 +1。',
      '三次握手可防失效的连接请求，并同步双方 ISN。',
      '32 位序号加 1 需模 2^32 回绕。',
    ],
  },
  viz: 'array',
  vizData: {
    cells: [1000, 3000, 1001, 3001],
    steps: [
      { text: '客户端 ISN=1000，发送 SYN，seq=1000。', cells: [1000, 3000, 1001, 3001], highlight: [0] },
      { text: '服务器 ISN=3000，回复 SYN+ACK：seq=3000，ack=1001。', cells: [1000, 3000, 1001, 3001], highlight: [1, 2] },
      { text: '客户端发送 ACK：seq=1001，ack=3001，连接建立。', cells: [1000, 3000, 1001, 3001], highlight: [2, 3] },
    ],
  },
  exercise: {
    kind: 'function',
    id: 'cn-tcp-handshake-01',
    title: '计算三次握手序号',
    statement:
      '实现 solve(cIsn, sIsn)：cIsn、sIsn 分别是客户端和服务器的初始序号（0 ~ 2^32−1）。返回第三次握手（客户端发送 ACK）报文的 [seq, ack]。注意序号按 2^32 回绕。',
    entry: 'solve',
    starter: STARTER,
    language: 'js',
    tests: [
      { name: '一般情形', args: [1000, 3000], expected: [1001, 3001] },
      { name: '从 0 开始', args: [0, 0], expected: [1, 1] },
      {
        name: '序号回绕',
        args: [4294967295, 4294967294],
        expected: [0, 4294967295],
      },
      { name: '另一组一般值', args: [123456, 654321], expected: [123457, 654322] },
    ],
    hints: [
      '第三次握手的 seq = 客户端 ISN + 1，ack = 服务器 ISN + 1。',
      '32 位序号按 2^32 回绕：MOD = 2 ** 32。',
      '返回 [(cIsn + 1) % MOD, (sIsn + 1) % MOD]。',
    ],
  },
  quiz: [
    {
      id: 'q1',
      stem: 'TCP 三次握手中，第二次握手服务器发送的报文是？',
      options: ['SYN', 'ACK', 'SYN+ACK', 'FIN+ACK'],
      answer: 2,
      explain: '服务器回复 SYN=1、ACK=1，即 SYN+ACK 报文。',
      syllabusId: 'C-CN-05-04',
    },
    {
      id: 'q2',
      stem: '若客户端 ISN=1000、服务器 ISN=3000，第三次握手的 ack 是？',
      options: ['1000', '1001', '3000', '3001'],
      answer: 3,
      explain: '第三次握手 ack = 服务器 ISN + 1 = 3001。',
      syllabusId: 'C-CN-05-04',
    },
    {
      id: 'q3',
      stem: '为什么 TCP 建立连接需要三次握手而不是两次？',
      options: [
        '为了传输更多数据',
        '让服务器确认双向可达，并防止失效的重复连接请求',
        '为了分配端口号',
        '为了加密密钥协商',
      ],
      answer: 1,
      explain: '第三次 ACK 让服务器确认“服务器→客户端”方向可达，也能避免历史重复 SYN 造成错误连接。',
      syllabusId: 'C-CN-05-04',
    },
  ],
};