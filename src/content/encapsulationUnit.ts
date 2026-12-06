import type { UnitContent } from './types';

const STARTER = `// 封装计算：应用数据长度为 payload，依次经过传输层、网络层、数据链路层。
// headerLens 是按封装顺序给出的各层首部长度数组，例如 [20, 20, 18]。
// 返回每一层封装后的总长度数组，例如 payload=100、headerLens=[20,20,18] 时返回 [120,140,158]。
// 若 headerLens 为空，返回 [payload]。
function solve(payload, headerLens) {
  // TODO: 每层长度 = 上层长度 + 本层首部长度
  return [];
}
`;

export const encapsulationUnit: UnitContent = {
  id: 'cn-encapsulation',
  title: '封装、解封装与 PDU 长度计算',
  course: '计算机网络',
  chapter: '计算机网络体系结构',
  level: 'advanced',
  summary:
    '数据自上而下逐层封装：应用数据交给传输层加上 TCP/UDP 首部形成报文段，网络层加上 IP 首部形成分组，链路层加上帧首部和帧尾部形成帧，物理层变成比特流。每一层的 PDU 长度等于上层 PDU 长度加本层首部长度。',
  syllabus: [
    {
      syllabusId: 'C-CN-01-09',
      text: '封装与解封装、对等通信、协议数据单元 PDU',
    },
  ],
  explain: {
    paragraphs: [
      '封装（encapsulation）是发送方把数据自上而下逐层加工的过程。应用层产生报文（message），传输层在其前面加上 TCP 或 UDP 首部，形成报文段（segment）；网络层再加上 IP 首部，形成分组或数据报（packet/datagram）；数据链路层加上帧首部和帧尾部，形成帧（frame）；物理层最终把帧转换为比特流发送。',
      '每一层只添加本层的控制信息，不会替其他层添加首部。因此若上层 PDU 长度为 L，本层首部长度为 H，则本层 PDU 长度为 L+H。例如应用数据 100 字节，TCP 首部 20 字节，则报文段 120 字节；再加 IP 首部 20 字节，分组为 140 字节；再加以太网帧首部 14 字节和尾部 4 字节（合计 18 字节），帧长为 158 字节。',
      '接收方执行相反的过程，称为解封装（decapsulation）：物理层收到比特流后还原成帧，链路层检查帧并去掉帧首部与帧尾，网络层去掉 IP 首部，传输层去掉 TCP/UDP 首部，最后把应用数据交给应用程序。每层只处理本层首部，并把剩余数据向上交付，这就是“对等通信、下层服务上层”的体现。',
      '协议数据单元（PDU）是各层数据单元的统一称呼：应用层报文、传输层报文段、网络层分组、链路层帧、物理层比特。做题时常用“数据 + 各层首部”计算最终帧长，再结合 MTU 判断是否需要分片。注意帧尾部也算开销，不能只加首部。',
      '易错点：漏加帧尾部；把每层首部都加到原始数据上却忘记累加（每层应在上一层结果上继续加）；把 MTU 当成帧首部长度；混淆封装顺序与解封装顺序。',
    ],
    points: [
      '封装自上而下：应用数据 → 报文段 → 分组 → 帧 → 比特流。',
      '本层 PDU 长度 = 上层 PDU 长度 + 本层首部长度。',
      '以太网帧开销包括首部与尾部，共 18 字节（不加前导码）。',
      '解封装自下而上，逐层剥离本层首部后向上交付。',
    ],
  },
  viz: 'array',
  vizData: {
    cells: [100, 120, 140, 158],
    steps: [
      { text: '应用层数据长度为 100 字节。', cells: [100, 0, 0, 0], highlight: [0] },
      { text: '传输层加 20 字节 TCP 首部：100+20=120。', cells: [100, 120, 0, 0], highlight: [1] },
      { text: '网络层加 20 字节 IP 首部：120+20=140。', cells: [100, 120, 140, 0], highlight: [2] },
      { text: '链路层加 14 字节帧首部与 4 字节帧尾：140+18=158。', cells: [100, 120, 140, 158], highlight: [3] },
      { text: '最终帧长 158 字节，逐层反方向剥离即为解封装。', cells: [100, 120, 140, 158], highlight: [0, 1, 2, 3] },
    ],
  },
  exercise: {
    kind: 'function',
    id: 'cn-encapsulation-01',
    title: '计算逐层封装后的 PDU 长度',
    statement:
      '实现 solve(payload, headerLens)：payload 为应用数据长度，headerLens 为按封装顺序（传输层、网络层、链路层）给出的各层首部长度数组。返回每一层封装后的总长度数组；headerLens 为空时返回 [payload]。',
    entry: 'solve',
    starter: STARTER,
    language: 'js',
    tests: [
      { name: '典型 TCP/IP 封装', args: [100, [20, 20, 18]], expected: [120, 140, 158] },
      { name: 'UDP 小数据', args: [0, [8, 20, 14]], expected: [8, 28, 42] },
      { name: '数据链路层只加首尾一次', args: [46, [8, 20, 18]], expected: [54, 74, 92] },
      { name: '较大载荷', args: [1000, [20, 20, 18]], expected: [1020, 1040, 1058] },
      { name: '只有一层首部', args: [64, [20]], expected: [84] },
      { name: '空首部数组', args: [100, []], expected: [100] },
      { name: '零载荷与零首部', args: [0, [0, 0]], expected: [0, 0] },
    ],
    hints: [
      '用一个变量保存当前长度，初始为 payload。',
      '每次加上一个首部长度后，把当前长度 push 到结果数组。',
      '不要每次都用原始 payload 去加，否则会漏掉之前层的首部。',
      'headerLens 为空时直接返回 [payload]。',
    ],
  },
  quiz: [
    {
      id: 'q1',
      stem: '应用数据 100 字节，TCP 首部 20 字节，IP 首部 20 字节，以太网帧首部 14 字节、尾部 4 字节，最终帧长为？',
      options: ['144 字节', '154 字节', '158 字节', '178 字节'],
      answer: 2,
      explain: '100+20+20+14+4 = 158 字节，帧尾部的 4 字节开销不能漏掉。',
      syllabusId: 'C-CN-01-09',
    },
    {
      id: 'q2',
      stem: '下列 PDU 与层的对应关系中，正确的是？',
      options: ['网络层——帧', '传输层——报文段', '数据链路层——分组', '物理层——报文'],
      answer: 1,
      explain: '传输层的 PDU 是报文段（segment）；网络层是分组，链路层是帧，物理层是比特。',
      syllabusId: 'C-CN-01-09',
    },
    {
      id: 'q3',
      stem: '关于封装与解封装，下列说法正确的是？',
      options: ['发送方自下而上添加首部', '接收方自上而下剥离首部', '每层只添加本层首部，接收方逆向剥离', '封装时各层首部由物理层统一添加'],
      answer: 2,
      explain: '发送方自上而下逐层封装，每层只加本层首部；接收方自下而上逐层剥离，顺序相反。',
      syllabusId: 'C-CN-01-09',
    },
  ],
};