import type { UnitContent } from './types';

const STARTER = `// 构造同网段 ARP 请求帧的关键字段。
// localIp: 本机 IP；localMac: 本机 MAC；targetIp: 要解析的目标 IP。
// 返回 [senderMac, senderIp, dstEthMac, targetIp, isBroadcast]：
//   senderMac = 本机 MAC；senderIp = 本机 IP；
//   dstEthMac = 广播地址 "FF:FF:FF:FF:FF:FF"；targetIp 原样返回；
//   isBroadcast = 1（ARP 请求以广播发送）。
function solve(localIp, localMac, targetIp) {
  // TODO: 按 ARP 请求的广播语义构造字段
  return [localMac, localIp, targetIp, targetIp, 0];
}
`;

export const arpUnit: UnitContent = {
  id: 'cn-arp',
  title: 'ARP 地址解析协议',
  course: '计算机网络',
  chapter: '网络层',
  level: 'advanced',
  summary:
    'ARP 用于在同一局域网内把 IP 地址解析为 MAC 地址。请求报文以广播方式发送（以太网目的 MAC 全 F），携带发送方 IP/MAC 和目标 IP；目标主机识别出目标 IP 后以单播方式回应自己的 MAC。跨网段通信时，主机只解析默认网关的 MAC。',
  syllabus: [
    {
      syllabusId: 'C-CN-04-11',
      text: 'ARP 地址解析协议',
    },
  ],
  explain: {
    paragraphs: [
      'ARP（Address Resolution Protocol，地址解析协议）解决的是“知道对方 IP、但不知道对方 MAC”的问题。数据链路层真正传输帧时需要 48 位 MAC 地址，而网络层只认 IP 地址，因此同一局域网内的主机在发送 IP 数据报前，必须先通过 ARP 把下一跳的 IP 地址解析成 MAC 地址。',
      'ARP 请求报文以广播方式发送：以太网帧的目的 MAC 填全 F（FF:FF:FF:FF:FF:FF），源 MAC 填本机 MAC；ARP 报文内包含发送方 MAC、发送方 IP、目标 MAC（请求时未知，填 0）和目标 IP。局域网内所有主机都会收到这个广播帧，但只有目标 IP 与自己一致的主机才会处理。',
      '收到请求的目标主机以单播方式回应 ARP 应答：以太网目的 MAC 直接填请求方的 MAC，ARP 报文内填入自己的 MAC 和 IP。请求方收到应答后，把“IP—MAC”映射写入 ARP 缓存（通常有生存时间），后续发送就直接查缓存，避免重复广播。',
      '跨网段通信时，主机不会解析最终目标主机的 MAC。因为数据帧只在本地链路上传输，主机只需把数据报交给默认网关，所以 ARP 解析的是默认网关的 MAC；路由器收到后再在自己的下一段链路上解析下一跳，逐跳转发直到目的网络。',
      '易错点：ARP 请求是广播、ARP 应答是单播；请求报文中的目标 MAC 字段未知，但以太网帧头的目的 MAC 一定是全 F；ARP 缓存可以减少广播，但映射会过期；不要误以为跨网段时 ARP 能直接解析远端主机的 MAC。',
    ],
    points: [
      'ARP 的作用：在同一局域网内把 IP 地址解析为 MAC 地址。',
      'ARP 请求广播发送，以太网目的 MAC 为 FF:FF:FF:FF:FF:FF。',
      'ARP 应答单播返回，携带应答方的 IP 与 MAC。',
      '解析结果写入 ARP 缓存，缓存项有生存时间。',
      '跨网段通信只解析默认网关的 MAC，由路由器逐跳转发。',
    ],
  },
  viz: 'array',
  vizData: {
    cells: [1, 0, 0, 1, 0],
    steps: [
      {
        text: '主机 A（192.168.1.10，MAC 为 AA:BB:CC:DD:EE:01）要访问同网段 192.168.1.20，先查 ARP 缓存。',
        cells: [1, 0, 0, 1, 0],
        highlight: [0],
      },
      {
        text: '缓存未命中，A 构造 ARP 请求：发送方 MAC/IP 填本机，目标 IP 填 192.168.1.20。',
        cells: [1, 1, 0, 1, 0],
        highlight: [1],
      },
      {
        text: '以太网帧的目的 MAC 填全 F，即广播地址 FF:FF:FF:FF:FF:FF，广播标志置 1。',
        cells: [1, 1, 1, 1, 1],
        highlight: [2, 4],
      },
      {
        text: '192.168.1.20 收到广播后以单播回应，A 把 IP—MAC 映射写入缓存，解析完成。',
        cells: [1, 1, 1, 1, 1],
        highlight: [3],
      },
    ],
  },
  exercise: {
    kind: 'function',
    id: 'cn-arp-01',
    title: '构造同网段 ARP 请求帧的关键字段',
    statement:
      '实现 solve(localIp, localMac, targetIp)：localIp 为本机 IP，localMac 为本机 MAC，targetIp 为要解析的目标 IP。返回数组 [senderMac, senderIp, dstEthMac, targetIp, isBroadcast]：senderMac = localMac，senderIp = localIp，dstEthMac = "FF:FF:FF:FF:FF:FF"（ARP 请求广播），targetIp 原样返回，isBroadcast = 1。',
    entry: 'solve',
    starter: STARTER,
    language: 'js',
    tests: [
      {
        name: '同网段典型请求',
        args: ['192.168.1.10', 'AA:BB:CC:DD:EE:01', '192.168.1.20'],
        expected: ['AA:BB:CC:DD:EE:01', '192.168.1.10', 'FF:FF:FF:FF:FF:FF', '192.168.1.20', 1],
      },
      {
        name: '目标为网关',
        args: ['10.0.0.5', '00:11:22:33:44:55', '10.0.0.1'],
        expected: ['00:11:22:33:44:55', '10.0.0.5', 'FF:FF:FF:FF:FF:FF', '10.0.0.1', 1],
      },
      {
        name: '另一网段地址',
        args: ['172.16.0.8', '02:00:00:00:00:0A', '172.16.0.254'],
        expected: ['02:00:00:00:00:0A', '172.16.0.8', 'FF:FF:FF:FF:FF:FF', '172.16.0.254', 1],
      },
      {
        name: '本机 MAC 带前导零',
        args: ['192.168.0.2', '0A:0B:0C:0D:0E:0F', '192.168.0.3'],
        expected: ['0A:0B:0C:0D:0E:0F', '192.168.0.2', 'FF:FF:FF:FF:FF:FF', '192.168.0.3', 1],
      },
      {
        name: '目标为广播地址',
        args: ['10.1.1.1', 'FE:ED:FA:CE:00:01', '10.1.1.255'],
        expected: ['FE:ED:FA:CE:00:01', '10.1.1.1', 'FF:FF:FF:FF:FF:FF', '10.1.1.255', 1],
      },
    ],
    hints: [
      'ARP 请求在以太网中广播发送，目的 MAC 固定为全 F。',
      '发送方 MAC 与发送方 IP 都取本机参数。',
      '目标 IP 原样填入，广播标志置 1。',
      '返回顺序：senderMac、senderIp、dstEthMac、targetIp、isBroadcast。',
    ],
  },
  quiz: [
    {
      id: 'cn-arp-q1',
      stem: 'ARP 请求报文在以太网中通常以什么方式发送？',
      options: ['单播给目标主机', '广播给本局域网所有主机', '组播给路由器', '由交换机代答'],
      answer: 1,
      explain:
        'ARP 请求时还不知道目标 MAC，因此以太网目的 MAC 填全 F，以广播方式发送；目标主机收到后以单播回应。',
      syllabusId: 'C-CN-04-11',
    },
    {
      id: 'cn-arp-q2',
      stem: 'ARP 协议的主要功能是什么？',
      options: [
        '把域名解析为 IP 地址',
        '把 IP 地址解析为 MAC 地址',
        '把 MAC 地址解析为端口号',
        '把端口号解析为进程',
      ],
      answer: 1,
      explain: 'ARP 在同一局域网内根据 IP 地址查询对应的 MAC 地址，解析结果写入 ARP 缓存。',
      syllabusId: 'C-CN-04-11',
    },
    {
      id: 'cn-arp-q3',
      stem: '主机要访问另一个网段的目标主机时，ARP 请求解析的是谁的 MAC 地址？',
      options: ['最终目标主机', '默认网关', 'DNS 服务器', '本机网卡'],
      answer: 1,
      explain:
        '跨网段的数据帧只能在本链路传输，主机只需把数据报交给默认网关，因此 ARP 解析默认网关的 MAC，之后由路由器逐跳转发。',
      syllabusId: 'C-CN-04-11',
    },
  ],
};