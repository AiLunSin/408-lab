import type { UnitContent } from './types';

const STARTER = `// ttl：分组初始 TTL；hops：分组经过的路由器数量。
// 每经过一个路由器 TTL 减 1；若 TTL 减到 0 则被丢弃，返回 -1；否则返回到达目的主机时的 TTL。
function solve(ttl, hops) {
  // TODO: 计算逐跳转发后的 TTL，并判断是否因 TTL 耗尽被丢弃
  return -1;
}
`;

export const cnRouterUnit: UnitContent = {
  id: 'cn-router-structure',
  title: '网络层设备：路由器的结构与功能',
  course: '计算机网络',
  chapter: '网络层',
  level: 'advanced',
  summary:
    '路由器是实现异构网络互联的核心网络层设备，由输入端口、输出端口、交换结构和路由处理器组成。它按转发表把分组从入端口转发到出端口，并在每一跳把 TTL 减 1，TTL 减到 0 时丢弃分组；路由器同时隔离冲突域和广播域。',
  syllabus: [
    {
      syllabusId: 'C-CN-04-20',
      text: '网络层设备：路由器结构与功能',
    },
  ],
  explain: {
    paragraphs: [
      '路由器工作在网络层，是实现异构网络互联的核心设备。它连接多个网络，根据目的 IP 地址选择路径并转发分组，同时屏蔽不同链路层技术的差异，使分组能够跨越不同类型的网络传输。',
      '从结构上看，路由器主要由输入端口、输出端口、交换结构和路由处理器（路由引擎）组成。输入端口完成物理层接收、数据链路层解封装、查表与必要的排队；交换结构把分组从输入端口送到输出端口；输出端口负责排队、封装并发送；路由处理器运行路由协议、维护路由表并管理设备。',
      '路由器的两大功能是路由选择（routing）与分组转发（forwarding）。路由选择属于控制平面：运行 RIP、OSPF、BGP 等协议计算并维护路由表；分组转发属于数据平面：根据转发表把分组从入接口送到出接口。转发表由路由表生成，转发是逐包、快速的查表动作。',
      '路由器每转发一跳都会把 IP 首部中的 TTL（生存时间）减 1。若 TTL 减到 0，路由器丢弃该分组并向源主机发送 ICMP 超时差错报告，防止分组在网络中无限循环。因此分组到达目的主机时的 TTL 等于初始 TTL 减去经过的路由器跳数。',
      '与集线器、交换机相比，路由器能隔离冲突域和广播域：每个路由器接口都是一个独立的广播域，广播分组不会跨越路由器。路由器还支持多路径、访问控制与 NAT 等功能，是构建大型互联网的关键设备。',
    ],
    points: [
      '路由器工作在网络层，是实现异构网络互联的核心设备。',
      '结构组成：输入端口、输出端口、交换结构、路由处理器。',
      '路由选择属控制平面（维护路由表），分组转发属数据平面（查转发表）。',
      '每跳 TTL 减 1，减到 0 时丢弃并回送 ICMP 超时报告。',
      '路由器同时隔离冲突域和广播域。',
    ],
  },
  viz: 'array',
  vizData: {
    cells: [64, 63, 62, 61],
    steps: [
      {
        text: '源主机发送分组，初始 TTL=64。',
        cells: [64, 63, 62, 61],
        highlight: [0],
      },
      {
        text: '经过第 1 个路由器，TTL 减为 63。',
        cells: [64, 63, 62, 61],
        highlight: [1],
      },
      {
        text: '经过第 2 个路由器，TTL 减为 62。',
        cells: [64, 63, 62, 61],
        highlight: [2],
      },
      {
        text: '到达目的主机，TTL=61；若中途减到 0 则分组被丢弃。',
        cells: [64, 63, 62, 61],
        highlight: [3],
      },
    ],
  },
  exercise: {
    kind: 'function',
    id: 'cn-router-structure-01',
    title: '计算逐跳转发后的 TTL',
    statement:
      '实现 solve(ttl, hops)。ttl 是分组初始 TTL，hops 是分组经过的路由器数量。每经过一个路由器 TTL 减 1；若 TTL 减到 0 则分组被丢弃，返回 -1；否则返回到达目的主机时的 TTL。例如 solve(64, 3) 返回 61；solve(1, 1) 返回 -1。',
    entry: 'solve',
    starter: STARTER,
    language: 'js',
    tests: [
      {
        name: '初始 64 经过 3 跳',
        args: [64, 3],
        expected: 61,
      },
      {
        name: '不经过路由器',
        args: [64, 0],
        expected: 64,
      },
      {
        name: '初始 1 不经过路由器',
        args: [1, 0],
        expected: 1,
      },
      {
        name: '初始 1 经过 1 跳被丢弃',
        args: [1, 1],
        expected: -1,
      },
      {
        name: '初始 8 经过 7 跳',
        args: [8, 7],
        expected: 1,
      },
      {
        name: '初始 8 经过 8 跳被丢弃',
        args: [8, 8],
        expected: -1,
      },
      {
        name: '初始 255 经过 10 跳',
        args: [255, 10],
        expected: 245,
      },
      {
        name: '跳数超过初始 TTL',
        args: [10, 20],
        expected: -1,
      },
    ],
    hints: [
      '先计算 ttl - hops。',
      '若结果小于等于 0，说明 TTL 在途中减到 0，分组被丢弃，返回 -1。',
      '若结果大于 0，即为到达目的主机时的 TTL。',
    ],
  },
  quiz: [
    {
      id: 'cn-router-structure-q1',
      stem: '路由器不能隔离下列哪种范围？',
      options: [
        '同一路由器同一接口下交换机所连的主机之间的冲突域',
        '广播域',
        '两个不同路由器接口所在网络之间的广播域',
        '不同子网之间的广播分组',
      ],
      answer: 0,
      explain:
        '路由器可以隔离广播域（不同接口属于不同广播域）；但同一接口所连接的交换机内部各端口的冲突域由交换机端口隔离，路由器并不负责隔离其内部冲突域。',
      syllabusId: 'C-CN-04-20',
    },
    {
      id: 'cn-router-structure-q2',
      stem: '路由器中负责运行路由协议、维护路由表的是？',
      options: ['路由处理器（路由引擎）', '输入端口', '交换结构', '输出端口'],
      answer: 0,
      explain:
        '路由处理器运行路由协议并维护路由表，属于控制平面；输入/输出端口与交换结构承担数据平面的分组转发。',
      syllabusId: 'C-CN-04-20',
    },
    {
      id: 'cn-router-structure-q3',
      stem: 'IP 分组每经过一个路由器，TTL 字段会怎样变化？',
      options: [
        '减 1，减到 0 时被路由器丢弃并回送 ICMP 超时报告',
        '加 1，直到达到最大值',
        '保持不变，由目的主机统一处理',
        '随机变化，用于负载均衡',
      ],
      answer: 0,
      explain:
        'TTL 每跳减 1，防止分组在网络中无限循环；减到 0 时路由器丢弃分组，并向源主机发送 ICMP 超时差错报告。',
      syllabusId: 'C-CN-04-20',
    },
  ],
};