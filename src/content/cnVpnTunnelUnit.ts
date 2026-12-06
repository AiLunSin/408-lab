import type { UnitContent } from './types';

const STARTER = `// VPN 与 IP 隧道相关概念分类：
//   0 = 私有地址（RFC 1918）
//   1 = IP 隧道封装
//   2 = VPN 类型或特性
// solve(items)：items 是概念标识数组，返回同长度的类别编号数组。
// 题目只会给出下面列出的标识。
function solve(items) {
  // TODO: 返回每个标识所属的类别编号
  return items.map(() => -1);
}
`;

export const cnVpnTunnelUnit: UnitContent = {
  id: 'cn-vpn-tunnel',
  title: '虚拟专用网 VPN 与 IP 隧道',
  course: '计算机网络',
  chapter: '网络层',
  level: 'advanced',
  summary:
    '私有地址（10.0.0.0/8、172.16.0.0/12、192.168.0.0/16）不能在公网直接路由。VPN 利用公网构建逻辑专用网络，通过 IP 隧道把内层私有 IP 包封装进外层公网 IP 包，并常配合加密与认证，使异地私有网络像直连一样通信。隧道不改变内层地址，与改写地址的 NAT 不同。',
  syllabus: [
    {
      syllabusId: 'C-CN-04-21',
      text: '虚拟专用网 VPN 与 IP 隧道',
    },
  ],
  explain: {
    paragraphs: [
      '私有地址是只允许在内部网络使用的 IP 地址段。RFC 1918 规定的三块私有地址为：10.0.0.0/8、172.16.0.0/12、192.168.0.0/16。这些地址不会在公网上被路由，因此不同组织可以重复使用它们，也正因如此，私有网络跨公网互联时需要 NAT 或隧道。',
      '虚拟专用网（VPN）利用公网作为传输载体，构建一个逻辑上的专用网络，让分布在不同地点的私有网络或远程用户像直接连在同一局域网中一样通信。VPN 通常依靠隧道技术并配合加密、认证，保证数据在公网传输时的机密性与完整性。',
      '常见 VPN 类型有站点到站点 VPN（site-to-site VPN，把两个或多个分支机构的私有网络通过公网互联）和远程接入 VPN（remote access VPN，让单个远程用户安全接入企业内网）。',
      'IP 隧道是 VPN 的核心封装机制。它把完整的私有 IP 包作为载荷，装进一个新的外层公网 IP 包中，即“IP-in-IP”。外层 IP 头的源和目的地址是隧道两端接口的公网地址，内层 IP 头保留原有的私有源/目的地址。',
      '封装的目的是让私有 IP 包能够跨过公网而不被公网路由器直接路由：公网只看到外层地址，内层私有地址隐藏在外层载荷里。报文到达隧道对端后，由对端解封装，取出内层私有 IP 包，再转发给内网主机。',
      '隧道封装与 NAT 的关键区别是：隧道不修改内层 IP 地址，只是在其外再包一层；NAT 则改写 IP 头中的地址（有时还有端口）。此外，VPN 隧道常在外层加上加密与认证等安全机制，IPsec 就是常见实现。',
    ],
    points: [
      '私有地址三块：10.0.0.0/8、172.16.0.0/12、192.168.0.0/16。',
      '私有地址不能在公网直接路由，跨公网互联需 NAT 或隧道。',
      'VPN 利用公网构建逻辑专用网络，常配合隧道、加密与认证。',
      'VPN 类型：站点到站点 VPN、远程接入 VPN。',
      'IP 隧道把内层私有 IP 包封装进外层公网 IP 包（IP-in-IP）。',
      '外层头地址是隧道两端公网地址，内层私有地址保持不变。',
      '隧道不改变内层地址；NAT 改写地址，二者不同。',
    ],
  },
  viz: 'array',
  vizData: {
    cells: [0, 1, 2],
    steps: [
      {
        text: 'VPN 与 IP 隧道涉及私有地址、隧道封装动作和 VPN 类型/特性三类概念。',
        cells: [],
        highlight: [],
      },
      {
        text: '10.0.0.0/8、172.16.0.0/12、192.168.0.0/16 是私有地址，记 0。',
        cells: [0],
        highlight: [0],
      },
      {
        text: '把内层私有包封装进外层公网包（IP-in-IP）是隧道封装，记 1。',
        cells: [0, 1],
        highlight: [1],
      },
      {
        text: '站点到站点、远程接入、加密隧道属于 VPN 类型或特性，记 2。',
        cells: [0, 1, 2],
        highlight: [2],
      },
      {
        text: '封装时外层头使用公网地址，内层私有地址保持不变。',
        cells: [0, 1, 2],
        highlight: [1],
      },
      {
        text: '结果分类 [0,1,2]：地址段归私有地址，包套包归隧道，组网方式归 VPN。',
        cells: [0, 1, 2],
        highlight: [0, 1, 2],
      },
    ],
  },
  exercise: {
    kind: 'function',
    id: 'cn-vpn-tunnel-01',
    title: '区分私有地址、隧道封装与 VPN 类型',
    statement:
      '实现 solve(items)。items 是 VPN 与 IP 隧道概念标识数组，请返回同长度的类别编号数组：' +
      '0 = 私有地址，1 = IP 隧道封装，2 = VPN 类型或特性。' +
      '私有地址标识：10.0.0.0/8、172.16.0.0/12、192.168.0.0/16。' +
      '隧道封装标识：inner_private_packet（内层私有 IP 包）、outer_public_header（外层公网 IP 头）、ip_in_ip（IP-in-IP 封装）、encapsulation（封装）、decapsulation（解封装）。' +
      'VPN 类型或特性标识：site_to_site_vpn（站点到站点 VPN）、remote_access_vpn（远程接入 VPN）、encrypted_tunnel（加密隧道）、virtual_private_network（虚拟专用网）。' +
      "例如 solve(['10.0.0.0/8','ip_in_ip']) 返回 [0,1]。",
    entry: 'solve',
    starter: STARTER,
    language: 'js',
    tests: [
      { name: '私有地址与 IP-in-IP', args: [['10.0.0.0/8', 'ip_in_ip']], expected: [0, 1] },
      { name: '两个私有地址段', args: [['172.16.0.0/12', '192.168.0.0/16']], expected: [0, 0] },
      { name: '内层包与外层头', args: [['inner_private_packet', 'outer_public_header']], expected: [1, 1] },
      { name: '两类 VPN', args: [['site_to_site_vpn', 'remote_access_vpn']], expected: [2, 2] },
      { name: '封装与解封装', args: [['encapsulation', 'decapsulation']], expected: [1, 1] },
      { name: '虚拟专用网', args: [['virtual_private_network']], expected: [2] },
      { name: '加密隧道、私有地址与外层头', args: [['encrypted_tunnel', '10.0.0.0/8', 'outer_public_header']], expected: [2, 0, 1] },
      { name: 'VPN 类型、隧道与私有地址', args: [['site_to_site_vpn', 'ip_in_ip', '172.16.0.0/12']], expected: [2, 1, 0] },
      { name: '内层包与远程接入', args: [['inner_private_packet', 'remote_access_vpn']], expected: [1, 2] },
    ],
    hints: [
      '看到具体的私有地址段（10/8、172.16/12、192.168/16）归 0。',
      '出现“封装/解封装、内层/外层、IP-in-IP”归隧道封装 1。',
      '出现“站点到站点、远程接入、加密隧道、虚拟专用网”归 VPN 2。',
    ],
  },
  quiz: [
    {
      id: 'cn-vpn-tunnel-q1',
      stem: '下列哪组全部属于 RFC 1918 私有地址？',
      options: ['8.8.8.0/24、1.1.1.0/24', '10.0.0.0/8、172.16.0.0/12、192.168.0.0/16', '224.0.0.0/4、240.0.0.0/4', '127.0.0.0/8、169.254.0.0/16'],
      answer: 1,
      explain: 'RFC 1918 规定三块私有地址：10.0.0.0/8、172.16.0.0/12、192.168.0.0/16。',
      syllabusId: 'C-CN-04-21',
    },
    {
      id: 'cn-vpn-tunnel-q2',
      stem: 'IP 隧道封装时，外层 IP 头中的源和目的地址通常是？',
      options: ['两个内网私有地址', '隧道两端接口的公网地址', '通信对端的 MAC 地址', '广播地址'],
      answer: 1,
      explain: '外层 IP 头使用隧道两端接口的公网地址，使封装后的报文能在公网上路由；内层私有地址保持不变。',
      syllabusId: 'C-CN-04-21',
    },
    {
      id: 'cn-vpn-tunnel-q3',
      stem: 'IP 隧道与 NAT 的主要区别是？',
      options: ['隧道改写内层地址，NAT 不改', '隧道不改变内层地址而是外层再包一层，NAT 改写地址', '两者完全相同', '隧道只能用于 IPv6'],
      answer: 1,
      explain: 'IP 隧道把内层私有包整体封装进外层公网包，不修改内层地址；NAT 则改写 IP 头中的地址（及端口）。',
      syllabusId: 'C-CN-04-21',
    },
  ],
};