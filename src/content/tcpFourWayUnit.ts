import type { UnitContent } from './types';

const STARTER = `// TCP 四次挥手（假设服务器在第二次与第三次挥手之间没有发送数据）。
// clientSeq: 客户端初始发送序号；serverSeq: 服务器初始发送序号。
// 返回四元组数组，每项 [seq, ack, isFin]：
//   1) 客户端 FIN：seq = clientSeq，ack = serverSeq，isFin = 1
//   2) 服务器 ACK：seq = serverSeq，ack = clientSeq + 1，isFin = 0
//   3) 服务器 FIN：seq = serverSeq，ack = clientSeq + 1，isFin = 1
//   4) 客户端 ACK：seq = clientSeq + 1，ack = serverSeq + 1，isFin = 0
function solve(clientSeq, serverSeq) {
  // TODO: 按 FIN 消耗一个序号的规则填充四次挥手
  return [[clientSeq, serverSeq, 0]];
}
`;

export const tcpFourWayUnit: UnitContent = {
  id: 'cn-tcp-four-way',
  title: 'TCP 四次挥手与序号变化',
  course: '计算机网络',
  chapter: '传输层',
  level: 'advanced',
  summary:
    'TCP 连接释放需要四次挥手：主动关闭方发 FIN，被动方先回 ACK，待自己数据发完后再发 FIN，主动方最后回 ACK。FIN 报文会消耗一个序号，因此确认号要加 1；主动关闭方进入 TIME_WAIT 并等待 2MSL，确保最后的 ACK 能被重传。',
  syllabus: [
    {
      syllabusId: 'C-CN-05-05',
      text: 'TCP 连接管理：四次挥手',
    },
  ],
  explain: {
    paragraphs: [
      'TCP 是全双工连接，两个方向的数据流需要分别关闭，因此释放连接通常需要四次挥手。以客户端主动关闭为例：客户端发送 FIN 报文，表示自己没有数据要发送了，但仍可以接收数据；服务器收到后先回 ACK，确认客户端的 FIN。',
      '此时连接进入半关闭状态：客户端不再发送数据，服务器仍可继续发送尚未传完的数据。等服务器的数据全部发送完毕后，服务器再发送自己的 FIN；客户端收到后回送最后一个 ACK，连接才真正释放。',
      '序号规则是计算题的核心：FIN 与 SYN 一样会占用一个序号。客户端发送 FIN 的序号为 clientSeq，服务器回 ACK 时确认号为 clientSeq + 1；服务器发送 FIN 的序号为 serverSeq，客户端最后的 ACK 确认号则为 serverSeq + 1。若服务器在两次挥手之间发送过数据，serverSeq 会相应增加。',
      '主动关闭方在发送最后一个 ACK 后进入 TIME_WAIT 状态，等待 2MSL（报文最大生存时间的两倍）才关闭。这样做的目的有两个：一是保证最后一个 ACK 丢失时，对方重传的 FIN 还能被处理并再次确认；二是让本次连接中滞留的旧报文在网络中消失，避免影响后续使用相同四元组的新连接。',
      '易错点：把四次挥手记成三次；忘记 FIN 消耗序号导致确认号少加 1；误认为服务器收到 FIN 后立即关闭（其实先进入 CLOSE_WAIT，等应用层关闭后才发 FIN）；把 TIME_WAIT 的 2MSL 写成 1MSL 或 MSL。',
    ],
    points: [
      '四次挥手：FIN → ACK → FIN → ACK，两个方向分别关闭。',
      'FIN 占用一个序号，确认号要加 1。',
      '服务器收到 FIN 后先回 ACK，进入 CLOSE_WAIT，数据发完再发 FIN。',
      '主动关闭方最后进入 TIME_WAIT，等待 2MSL。',
      'TIME_WAIT 用于保证最后 ACK 可重传，并让旧报文消散。',
    ],
  },
  viz: 'array',
  vizData: {
    cells: [1000, 5000, 1001, 5001],
    steps: [
      {
        text: '示例：客户端初始序号 clientSeq = 1000，服务器初始序号 serverSeq = 5000。',
        cells: [1000, 5000, 0, 0],
        highlight: [0, 1],
      },
      {
        text: '第一次挥手：客户端发 FIN，seq = 1000，ack = 5000，FIN 占 1 个序号。',
        cells: [1000, 5000, 0, 0],
        highlight: [0],
      },
      {
        text: '第二次挥手：服务器回 ACK，seq = 5000，ack = 1000 + 1 = 1001。',
        cells: [1000, 5000, 1001, 0],
        highlight: [2],
      },
      {
        text: '第三次挥手：服务器发 FIN，seq = 5000，ack = 1001；服务器 FIN 也占 1 个序号。',
        cells: [1000, 5000, 1001, 0],
        highlight: [1],
      },
      {
        text: '第四次挥手：客户端回 ACK，seq = 1001，ack = 5000 + 1 = 5001。',
        cells: [1000, 5000, 1001, 5001],
        highlight: [3],
      },
    ],
  },
  exercise: {
    kind: 'function',
    id: 'cn-tcp-four-way-01',
    title: '计算 TCP 四次挥手的序号与确认号',
    statement:
      '实现 solve(clientSeq, serverSeq)，返回四次挥手的数组，每项为 [seq, ack, isFin]：1) 客户端 FIN：seq = clientSeq，ack = serverSeq，isFin = 1；2) 服务器 ACK：seq = serverSeq，ack = clientSeq + 1，isFin = 0；3) 服务器 FIN：seq = serverSeq，ack = clientSeq + 1，isFin = 1；4) 客户端 ACK：seq = clientSeq + 1，ack = serverSeq + 1，isFin = 0。假设服务器在第二次与第三次挥手之间没有发送数据。',
    entry: 'solve',
    starter: STARTER,
    language: 'js',
    tests: [
      {
        name: '典型序号',
        args: [1000, 5000],
        expected: [
          [1000, 5000, 1],
          [5000, 1001, 0],
          [5000, 1001, 1],
          [1001, 5001, 0],
        ],
      },
      {
        name: '小序号',
        args: [100, 200],
        expected: [
          [100, 200, 1],
          [200, 101, 0],
          [200, 101, 1],
          [101, 201, 0],
        ],
      },
      {
        name: '服务器序号较小',
        args: [999, 1],
        expected: [
          [999, 1, 1],
          [1, 1000, 0],
          [1, 1000, 1],
          [1000, 2, 0],
        ],
      },
      {
        name: '双方序号均为 0',
        args: [0, 0],
        expected: [
          [0, 0, 1],
          [0, 1, 0],
          [0, 1, 1],
          [1, 1, 0],
        ],
      },
      {
        name: '任意初始序号',
        args: [42, 88],
        expected: [
          [42, 88, 1],
          [88, 43, 0],
          [88, 43, 1],
          [43, 89, 0],
        ],
      },
    ],
    hints: [
      'FIN 与 SYN 一样会占用一个序号，所以对方确认号要加 1。',
      '第二次和第三次挥手的发送方都是服务器，seq 均为 serverSeq。',
      '第三次挥手服务器的 FIN 也占序号，客户端最后 ACK 的确认号为 serverSeq + 1。',
      '客户端最后 ACK 的 seq 为 clientSeq + 1。',
    ],
  },
  quiz: [
    {
      id: 'cn-tcp-four-way-q1',
      stem: 'TCP 四次挥手中，FIN 报文是否占用一个序号？',
      options: ['不占用序号', '占用一个序号', '占用两个序号', '由选项字段决定'],
      answer: 1,
      explain: 'FIN 与 SYN 一样会占用一个序号，因此收到 FIN 一方的确认号必须加 1。',
      syllabusId: 'C-CN-05-05',
    },
    {
      id: 'cn-tcp-four-way-q2',
      stem: '主动关闭 TCP 连接的一方在发送最后一个 ACK 后进入什么状态？',
      options: ['CLOSE_WAIT', 'LAST_ACK', 'TIME_WAIT', 'ESTABLISHED'],
      answer: 2,
      explain:
        '主动关闭方发送最后的 ACK 后进入 TIME_WAIT，等待 2MSL 再关闭，以便处理对方重传的 FIN。',
      syllabusId: 'C-CN-05-05',
    },
    {
      id: 'cn-tcp-four-way-q3',
      stem: '服务器收到客户端 FIN 后，为什么通常不能立即发送自己的 FIN？',
      options: [
        '因为必须等待客户端再次请求',
        '因为服务器可能还有数据尚未发送完',
        '因为 FIN 只能在第三次挥手发送',
        '因为 TCP 不允许服务器主动关闭',
      ],
      answer: 1,
      explain:
        'TCP 是全双工连接，客户端关闭发送方向后，服务器仍可继续发送数据；等数据发完，服务器才发送自己的 FIN。',
      syllabusId: 'C-CN-05-05',
    },
  ],
};