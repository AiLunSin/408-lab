import type { UnitContent } from './types';

const STARTER = `// initial 是初始 TCP 状态（字符串），events 是事件序列。
// 按题面给出的迁移表执行每个事件，返回最终状态；遇到非法事件返回 'ERROR'。
function solve(initial, events) {
  // TODO: 建立状态迁移表，逐个事件推进状态
  return 'CLOSED';
}
`;

export const cnTcpStateUnit: UnitContent = {
  id: 'cn-tcp-state',
  title: 'TCP 连接状态机：事件驱动的状态迁移',
  course: '计算机网络',
  chapter: '传输层',
  level: 'advanced',
  summary:
    'TCP 连接的建立与释放由状态机描述。客户端和服务器从 CLOSED 出发，经过 SYN_SENT、SYN_RCVD、ESTABLISHED 等状态完成三次握手，再经过 FIN_WAIT、CLOSE_WAIT、TIME_WAIT 等状态完成四次挥手。',
  syllabus: [
    {
      syllabusId: 'C-CN-05-11',
      text: 'TCP 连接状态机',
    },
  ],
  explain: {
    paragraphs: [
      'TCP 是面向连接的协议，连接从建立到释放经历一系列状态。标准状态机包含 CLOSED、LISTEN、SYN_SENT、SYN_RCVD、ESTABLISHED、FIN_WAIT_1、FIN_WAIT_2、CLOSE_WAIT、CLOSING、LAST_ACK、TIME_WAIT 共 11 种状态。每条报文段或应用层动作都会触发状态迁移。',
      '主动发起连接的一方从 CLOSED 状态执行 connect，发送 SYN 并进入 SYN_SENT；收到服务器的 SYN+ACK 后回复 ACK，进入 ESTABLISHED。被动打开的一方先执行 listen 进入 LISTEN；收到 SYN 后进入 SYN_RCVD 并发送 SYN+ACK；收到 ACK 后进入 ESTABLISHED。这就是三次握手对应的状态路径。',
      '连接释放通常由一方主动关闭：ESTABLISHED 下执行 close，发送 FIN 并进入 FIN_WAIT_1；收到对方的 ACK 后进入 FIN_WAIT_2；再收到对方的 FIN 后回复 ACK 并进入 TIME_WAIT。被动关闭的一方收到 FIN 后进入 CLOSE_WAIT，应用层关闭后发送 FIN 进入 LAST_ACK，收到 ACK 后回到 CLOSED。',
      'TIME_WAIT 状态需要等待 2MSL（最长报文段寿命的两倍）才回到 CLOSED。这样做的目的有两个：一是确保最后一个 ACK 能够到达对方，若 ACK 丢失，对方重传的 FIN 还能被本端收到并再次确认；二是让本连接中迟到的旧报文段在网络中消失，避免影响后续使用相同端口的新连接。',
      '408 常考状态迁移的合法性，例如 SYN_SENT 状态下不能直接执行 close、只有 ESTABLISHED 才能进入 FIN_WAIT_1、TIME_WAIT 必须经过超时才能回到 CLOSED。把状态机看成“当前状态 × 事件 → 下一状态”的表格，逐事件推进即可判断路径是否合法。',
    ],
    points: [
      'TCP 状态机共 11 种状态，CLOSED 是连接的起点和终点。',
      '客户端三次握手路径：CLOSED → SYN_SENT → ESTABLISHED。',
      '服务器三次握手路径：CLOSED → LISTEN → SYN_RCVD → ESTABLISHED。',
      '主动关闭路径包含 FIN_WAIT_1、FIN_WAIT_2、TIME_WAIT；被动关闭包含 CLOSE_WAIT、LAST_ACK。',
      'TIME_WAIT 等待 2MSL，确保最后 ACK 到达并让旧报文消失。',
    ],
  },
  viz: 'array',
  vizData: {
    cells: [0, 1, 2],
    steps: [
      {
        text: '以状态编号表示：0=CLOSED，1=SYN_SENT，2=ESTABLISHED，3=FIN_WAIT_1，4=FIN_WAIT_2，5=TIME_WAIT。',
        cells: [0],
        highlight: [0],
      },
      {
        text: '客户端执行 connect，从 CLOSED 进入 SYN_SENT，并发送 SYN。',
        cells: [0, 1],
        highlight: [1],
      },
      {
        text: '收到 SYN+ACK 后回复 ACK，从 SYN_SENT 进入 ESTABLISHED。',
        cells: [0, 1, 2],
        highlight: [2],
      },
      {
        text: '主动关闭执行 close，从 ESTABLISHED 进入 FIN_WAIT_1；收到 ACK 后进入 FIN_WAIT_2。',
        cells: [2, 3, 4],
        highlight: [1, 2],
      },
      {
        text: '收到对方的 FIN 后进入 TIME_WAIT，等待 2MSL 才回到 CLOSED。',
        cells: [2, 3, 4, 5],
        highlight: [3],
      },
    ],
  },
  exercise: {
    kind: 'function',
    id: 'cn-tcp-state-01',
    title: '按状态迁移表模拟 TCP 连接',
    statement:
      "实现 solve(initial, events)。initial 是初始状态，events 是事件字符串数组。按下表迁移（未列出的“状态+事件”组合视为非法，立即返回 'ERROR'）：CLOSED: connect→SYN_SENT, listen→LISTEN；LISTEN: recvSYN→SYN_RCVD；SYN_SENT: recvSYNACK→ESTABLISHED；SYN_RCVD: sendSYNACK→ESTABLISHED, recvACK→ESTABLISHED；ESTABLISHED: close→FIN_WAIT_1, recvFIN→CLOSE_WAIT；FIN_WAIT_1: recvACK→FIN_WAIT_2, recvFIN→CLOSING；FIN_WAIT_2: recvFIN→TIME_WAIT；CLOSING: recvACK→TIME_WAIT；CLOSE_WAIT: close→LAST_ACK；LAST_ACK: recvACK→CLOSED；TIME_WAIT: timeout→CLOSED。返回最终状态字符串。",
    entry: 'solve',
    starter: STARTER,
    language: 'js',
    tests: [
      { name: '客户端三次握手', args: ['CLOSED', ['connect', 'recvSYNACK']], expected: 'ESTABLISHED' },
      {
        name: '服务器三次握手发送 SYNACK',
        args: ['CLOSED', ['listen', 'recvSYN', 'sendSYNACK']],
        expected: 'ESTABLISHED',
      },
      {
        name: '服务器三次握手收到 ACK',
        args: ['CLOSED', ['listen', 'recvSYN', 'recvACK']],
        expected: 'ESTABLISHED',
      },
      {
        name: '主动关闭到 TIME_WAIT',
        args: ['CLOSED', ['connect', 'recvSYNACK', 'close', 'recvACK', 'recvFIN']],
        expected: 'TIME_WAIT',
      },
      {
        name: '被动关闭进入 CLOSE_WAIT',
        args: ['CLOSED', ['listen', 'recvSYN', 'recvACK', 'recvFIN']],
        expected: 'CLOSE_WAIT',
      },
      {
        name: '被动关闭完成回到 CLOSED',
        args: ['CLOSED', ['listen', 'recvSYN', 'recvACK', 'recvFIN', 'close', 'recvACK']],
        expected: 'CLOSED',
      },
      {
        name: 'TIME_WAIT 超时回到 CLOSED',
        args: ['CLOSED', ['connect', 'recvSYNACK', 'close', 'recvACK', 'recvFIN', 'timeout']],
        expected: 'CLOSED',
      },
      { name: 'SYN_SENT 下 close 非法', args: ['CLOSED', ['connect', 'close']], expected: 'ERROR' },
      { name: 'CLOSED 下收到 SYN 非法', args: ['CLOSED', ['recvSYN']], expected: 'ERROR' },
    ],
    hints: [
      '用一个对象保存迁移表，键是状态，值是“事件 → 下一状态”的映射。',
      '逐事件查找当前状态下的目标状态；查不到就返回字符串 ERROR。',
      '注意 ESTABLISHED 下 close 进入 FIN_WAIT_1，而 recvFIN 进入 CLOSE_WAIT，两者方向不同。',
    ],
  },
  quiz: [
    {
      id: 'cn-tcp-state-q1',
      stem: '客户端主动发起连接时，从 CLOSED 执行 connect 后进入哪个状态？',
      options: ['SYN_RCVD', 'SYN_SENT', 'ESTABLISHED', 'LISTEN'],
      answer: 1,
      explain: '客户端执行 connect 发送 SYN，从 CLOSED 进入 SYN_SENT，等待服务器的 SYN+ACK。',
      syllabusId: 'C-CN-05-11',
    },
    {
      id: 'cn-tcp-state-q2',
      stem: '服务器处于 LISTEN 状态收到 SYN 后进入哪个状态？',
      options: ['SYN_SENT', 'SYN_RCVD', 'ESTABLISHED', 'CLOSE_WAIT'],
      answer: 1,
      explain: '服务器收到 SYN 后进入 SYN_RCVD，并发送 SYN+ACK；收到 ACK 后才进入 ESTABLISHED。',
      syllabusId: 'C-CN-05-11',
    },
    {
      id: 'cn-tcp-state-q3',
      stem: 'TIME_WAIT 状态等待 2MSL 的主要目的不包括？',
      options: [
        '确保最后一个 ACK 能到达对方',
        '让本连接中迟到的旧报文段消失',
        '保证 SYN 报文不被拒绝',
        '若对方重传 FIN，还能再次确认',
      ],
      answer: 2,
      explain: 'TIME_WAIT 等待 2MSL 是为了保证最后 ACK 到达并清除旧报文，与“保证 SYN 不被拒绝”无关。',
      syllabusId: 'C-CN-05-11',
    },
  ],
};