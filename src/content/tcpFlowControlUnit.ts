import type { UnitContent } from './types';

const STARTER = `// TCP 流量控制：接收方通过通告窗口 rwnd 限制发送方的在途数据量。
// rwnd：接收方当前通告窗口（字节）；inFlight：已发送但尚未被确认的字节数；
// pending：发送缓冲区中待发送的字节数。
// 返回当前还能发送的字节数 = max(0, min(pending, rwnd - inFlight))。
function solve(rwnd, inFlight, pending) {
  // TODO: 计算接收窗口剩余空间，并与待发送字节数取较小值
  return 0;
}
`;

export const tcpFlowControlUnit: UnitContent = {
  id: 'cn-tcp-flow-control',
  title: 'TCP 流量控制与发送窗口',
  course: '计算机网络',
  chapter: '传输层',
  level: 'advanced',
  summary:
    'TCP 用接收方通告的窗口 rwnd 做流量控制，防止发送方发得太快把接收缓冲区撑爆。发送方实际可用的发送窗口 = min(拥塞窗口 cwnd, 接收窗口 rwnd)；在途（已发未确认）数据越多，剩余可发送空间越小。当 rwnd 减到 0 时发送方停止发送新数据，并用零窗口探测报文避免死锁。',
  syllabus: [
    {
      syllabusId: 'C-CN-05-07',
      text: 'TCP 流量控制（滑动窗口）',
    },
  ],
  explain: {
    paragraphs: [
      'TCP 是面向字节流的可靠传输协议，接收方为每个连接维护一个接收缓冲区。接收方在 TCP 首部的窗口字段中通告自己当前还能接收多少字节，这个值称为接收窗口 rwnd。发送方据此限制在途数据量，这就是流量控制。流量控制保护的是接收方，避免发送方发送速度超过接收方的处理能力。',
      '发送方为连接维护一个发送窗口。窗口内包括已发送但未确认的字节和尚未发送但允许发送的字节。发送窗口的右边界由确认号和窗口大小共同决定。任何时刻，发送方已发送但尚未被确认的字节数记为 inFlight，则接收窗口还能容纳的新数据量为 rwnd - inFlight；若该值小于等于 0，说明窗口已被在途数据占满，不能再发新数据。',
      '实际可发送量还要受发送缓冲区中待发数据量的限制：即使窗口还有空间，如果没有待发数据，也只能发 0。因此本单元约定：还能发送的字节数 = max(0, min(pending, rwnd - inFlight))，其中 pending 是发送缓冲区中等待发送的字节数。这个式子同时体现了“窗口限制”和“数据量限制”两个上界。',
      '需要注意流量控制与拥塞控制的区别：rwnd 由接收方根据缓冲区剩余空间通告，是端到端的流量控制；cwnd 由发送方根据网络拥塞状况维护，是拥塞控制。发送方真正可用的窗口取二者较小值，即 min(cwnd, rwnd)。本单元只讨论 rwnd 这一侧，因此不再引入 cwnd。',
      '特殊情形要掌握：当接收缓冲区满时，接收方通告 rwnd = 0，发送方必须停止发送新数据；但若之后接收方释放了空间而窗口更新报文丢失，双方会互相等待形成死锁。为此 TCP 规定发送方在零窗口时启动持续计时器，定期发送零窗口探测报文，接收方在响应中告知当前窗口，从而打破死锁。',
    ],
    points: [
      'rwnd 是接收方通告的接收窗口，用于流量控制。',
      '在途数据 inFlight 是已发送但尚未确认的字节数。',
      '可发送量 = max(0, min(pending, rwnd - inFlight))。',
      '实际发送窗口 = min(cwnd, rwnd)，本单元只考虑 rwnd。',
      'rwnd 为 0 时停止发送新数据，并用零窗口探测避免死锁。',
    ],
  },
  viz: 'array',
  vizData: {
    cells: [1000, 400, 300, 300],
    steps: [
      {
        text: '接收方通告窗口 rwnd = 1000 字节，发送方在途数据 inFlight = 400 字节。',
        cells: [1000, 400, 0, 0],
        highlight: [0, 1],
      },
      {
        text: '接收窗口剩余空间 = 1000 - 400 = 600 字节。',
        cells: [1000, 400, 600, 0],
        highlight: [2],
      },
      {
        text: '发送缓冲区待发 pending = 300 字节，未超过剩余空间。',
        cells: [1000, 400, 600, 300],
        highlight: [3],
      },
      {
        text: '还能发送 min(300, 600) = 300 字节；发送后窗口将被进一步占用。',
        cells: [1000, 400, 600, 300],
        highlight: [3],
      },
    ],
  },
  exercise: {
    kind: 'function',
    id: 'cn-tcp-flow-control-01',
    title: '计算接收窗口允许发送的字节数',
    statement:
      '实现 solve(rwnd, inFlight, pending)，返回当前还能发送的字节数。rwnd 是接收方通告窗口（字节），inFlight 是已发送但尚未确认的字节数，pending 是发送缓冲区中待发送的字节数。计算规则：还能发送 = max(0, min(pending, rwnd - inFlight))。当 rwnd ≤ inFlight 时返回 0；当 rwnd = 0 时同样返回 0。',
    entry: 'solve',
    starter: STARTER,
    language: 'js',
    tests: [
      { name: '窗口有余量且数据充足', args: [1000, 400, 300], expected: 300 },
      { name: '窗口被在途数据占满', args: [1000, 1000, 500], expected: 0 },
      { name: '待发数据超过窗口余量', args: [1000, 300, 900], expected: 700 },
      { name: '初始无在途数据', args: [2000, 0, 1500], expected: 1500 },
      { name: '在途数据超过通告窗口', args: [500, 600, 100], expected: 0 },
      { name: '零窗口', args: [0, 0, 100], expected: 0 },
    ],
    hints: [
      '先算接收窗口剩余空间 free = rwnd - inFlight。',
      'free ≤ 0 时直接返回 0。',
      'free > 0 时返回 min(pending, free)。',
    ],
  },
  quiz: [
    {
      id: 'cn-tcp-flow-control-q1',
      stem: 'TCP 流量控制中，接收方通告窗口 rwnd 的主要作用是？',
      options: [
        '通知发送方网络已经拥塞',
        '限制发送方在途数据量，防止接收缓冲区溢出',
        '决定 TCP 连接的三次握手次数',
        '指定路由器的转发路径',
      ],
      answer: 1,
      explain:
        'rwnd 由接收方根据接收缓冲区剩余空间通告，发送方据此限制在途数据量，属于端到端流量控制。',
      syllabusId: 'C-CN-05-07',
    },
    {
      id: 'cn-tcp-flow-control-q2',
      stem: '发送方实际可用的发送窗口通常取？',
      options: ['cwnd + rwnd', 'max(cwnd, rwnd)', 'min(cwnd, rwnd)', 'rwnd - cwnd'],
      answer: 2,
      explain:
        '发送窗口同时受拥塞窗口 cwnd 与接收窗口 rwnd 限制，因此取二者的较小值 min(cwnd, rwnd)。',
      syllabusId: 'C-CN-05-07',
    },
    {
      id: 'cn-tcp-flow-control-q3',
      stem: '接收方通告零窗口后，发送方为避免死锁应采取的措施是？',
      options: [
        '立即断开连接',
        '持续发送零窗口探测报文，等待窗口更新',
        '忽略窗口字段继续发送数据',
        '把拥塞窗口清零后永久停止发送',
      ],
      answer: 1,
      explain:
        '零窗口时发送方停止发送新数据，但启动持续计时器定期发送零窗口探测报文，接收方响应当前窗口，避免窗口更新丢失导致互相等待。',
      syllabusId: 'C-CN-05-07',
    },
  ],
};