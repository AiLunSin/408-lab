import type { UnitContent } from './types';

const STARTER = `// 移动 IP 实体特征分类：
//   0 = 移动节点（MN，Mobile Node）
//   1 = 家乡代理（HA，Home Agent）
//   2 = 外地代理（FA，Foreign Agent）
//   3 = 通信对端（CN，Correspondent Node）
// solve(items)：items 是实体特征标识数组，返回同长度的实体编号数组。
// 题目只会给出下面列出的标识。
function solve(items) {
  // TODO: 返回每个特征所属的实体编号
  return items.map(() => -1);
}
`;

export const cnMobileIpUnit: UnitContent = {
  id: 'cn-mobile-ip',
  title: '移动 IP：家乡代理、转交地址与隧道转发',
  course: '计算机网络',
  chapter: '网络层',
  level: 'advanced',
  summary:
    '移动 IP 让移动节点漫游到外地网络后仍保持永久家乡地址不变、连接不中断。家乡代理位于家乡网络，维护家乡地址与转交地址的绑定，截获发往移动节点的报文并经隧道转发；外地代理位于外地网络，为移动节点提供转交地址并解封装转发。通信对端仍按家乡地址发送报文，转发路径可能形成三角路由。',
  syllabus: [
    {
      syllabusId: 'C-CN-04-19',
      text: '移动 IP',
    },
  ],
  explain: {
    paragraphs: [
      '移动 IP 要解决的问题是：主机在改变接入网络时，如何在不改变 IP 地址的前提下继续通信。IP 地址同时标识主机和其网络位置，若漫游后换地址，基于原地址的 TCP 连接就会断开。移动 IP 用“家乡地址 + 转交地址”的绑定来化解这一矛盾。',
      '移动节点（MN，Mobile Node）是拥有永久家乡地址、可以漫游到外地网络的主机。它离开家乡网络后，需要在外地网络获取一个转交地址（care-of address，CoA），并向家乡代理登记这个位置绑定。',
      '家乡代理（HA，Home Agent）是位于移动节点家乡网络的路由器。它维护“家乡地址 ↔ 转交地址”的映射，当通信对端把报文发往移动节点的家乡地址时，HA 截获这些报文，并用 IP 隧道把它们转发到移动节点当前的转交地址。',
      '外地代理（FA，Foreign Agent）是位于外地网络的路由器，可为来访的移动节点提供转交地址，并负责解封装隧道报文、把内层报文转发给移动节点。有些方案中移动节点也可通过 DHCP 等自行获得配置转交地址。',
      '通信对端（CN，Correspondent Node）是与移动节点通信的主机。它通常不知道移动节点已经漫游，仍把报文发往移动节点的家乡地址，因此报文会先到达家乡网络并被 HA 截获。',
      '典型过程是：移动节点到达外地网络 → 获取转交地址 → 向家乡代理注册绑定 → 通信对端发往家乡地址的报文被 HA 截获 → HA 隧道转发到转交地址 → 外地代理或移动节点解封装并交付。移动节点回程报文可以直接发给通信对端，于是去程绕经 HA、回程直达，形成“三角路由”。路由优化可让通信对端获知转交地址以减少绕行。',
    ],
    points: [
      '移动 IP 保持移动节点的永久家乡地址不变，使连接在漫游时不中断。',
      '移动节点 MN 拥有家乡地址，漫游到外地网络后获取转交地址。',
      '家乡代理 HA 维护家乡地址与转交地址的绑定，截获并隧道转发报文。',
      '外地代理 FA 提供转交地址，解封装隧道报文并转发给移动节点。',
      '转交地址 CoA 标识移动节点当前接入位置，是外地网络的临时地址。',
      '去程经 HA 绕行、回程直达会形成三角路由，可用路由优化缓解。',
    ],
  },
  viz: 'array',
  vizData: {
    cells: [0, 1, 2, 3],
    steps: [
      {
        text: '移动 IP 涉及移动节点、家乡代理、外地代理与通信对端四类实体。',
        cells: [],
        highlight: [],
      },
      {
        text: '拥有永久家乡地址、漫游到外地网络的是移动节点，记 0。',
        cells: [0],
        highlight: [0],
      },
      {
        text: '在家乡网络截获发往家乡地址报文并隧道转发的是家乡代理，记 1。',
        cells: [0, 1],
        highlight: [1],
      },
      {
        text: '在外地网络提供转交地址并解封装报文的是外地代理，记 2。',
        cells: [0, 1, 2],
        highlight: [2],
      },
      {
        text: '按家乡地址发送报文、通常不知道对方已漫游的是通信对端，记 3。',
        cells: [0, 1, 2, 3],
        highlight: [3],
      },
      {
        text: '结果 [0,1,2,3]：先判断实体位于家乡还是外地，再判断是否为通信方。',
        cells: [0, 1, 2, 3],
        highlight: [0, 1, 2, 3],
      },
    ],
  },
  exercise: {
    kind: 'function',
    id: 'cn-mobile-ip-01',
    title: '判断移动 IP 实体特征',
    statement:
      '实现 solve(items)。items 是移动 IP 实体特征标识数组，请返回同长度的实体编号数组：' +
      '0 = 移动节点 MN，1 = 家乡代理 HA，2 = 外地代理 FA，3 = 通信对端 CN。' +
      '移动节点标识：roaming_node（漫游节点）、home_address_owner（拥有永久家乡地址）、moves_to_foreign_network（移动到外地网络）、initiates_registration（发起位置注册）。' +
      '家乡代理标识：home_agent（家乡代理）、home_network_router（家乡网络路由器）、intercepts_packets_to_home（截获发往家乡地址的报文）、tunnels_to_care_of_address（隧道转发到转交地址）。' +
      '外地代理标识：foreign_agent（外地代理）、foreign_network_router（外地网络路由器）、provides_care_of_address（提供转交地址）、decapsulates_foreign_packets（解封装隧道报文）。' +
      '通信对端标识：correspondent_node（通信对端）、sends_to_home_address（按家乡地址发送报文）、remote_communicating_host（远端通信主机）。' +
      "例如 solve(['roaming_node','home_network_router','foreign_network_router','sends_to_home_address']) 返回 [0,1,2,3]。",
    entry: 'solve',
    starter: STARTER,
    language: 'js',
    tests: [
      {
        name: '四类实体依次出现',
        args: [['roaming_node', 'home_network_router', 'foreign_network_router', 'sends_to_home_address']],
        expected: [0, 1, 2, 3],
      },
      { name: '家乡地址拥有者', args: [['home_address_owner']], expected: [0] },
      { name: '截获与隧道转发', args: [['intercepts_packets_to_home', 'tunnels_to_care_of_address']], expected: [1, 1] },
      { name: '提供转交地址与解封装', args: [['provides_care_of_address', 'decapsulates_foreign_packets']], expected: [2, 2] },
      { name: '通信对端', args: [['correspondent_node']], expected: [3] },
      { name: '移动到外地并发起注册', args: [['moves_to_foreign_network', 'initiates_registration']], expected: [0, 0] },
      { name: '远端通信主机与外地代理', args: [['remote_communicating_host', 'foreign_agent']], expected: [3, 2] },
      {
        name: '四实体交叉',
        args: [['home_agent', 'home_address_owner', 'correspondent_node', 'provides_care_of_address']],
        expected: [1, 0, 3, 2],
      },
      { name: '发送家乡地址与漫游', args: [['sends_to_home_address', 'moves_to_foreign_network']], expected: [3, 0] },
    ],
    hints: [
      '先判断实体是否移动：移动节点拥有家乡地址并漫游。',
      '在家乡网络做截获与隧道的是 HA；在外地网络提供转交地址并解封装的是 FA。',
      '用四个 Set 分别存放各实体标识，遍历 items 查表。',
    ],
  },
  quiz: [
    {
      id: 'cn-mobile-ip-q1',
      stem: '移动 IP 中家乡代理（HA）的主要作用是？',
      options: ['为移动节点分配磁盘空间', '维护位置绑定，截获发往家乡地址的报文并隧道转发', '直接修改通信对端的 IP 地址', '负责链路层差错重传'],
      answer: 1,
      explain: '家乡代理位于家乡网络，维护家乡地址与转交地址的绑定，截获发往移动节点家乡地址的报文并隧道转发。',
      syllabusId: 'C-CN-04-19',
    },
    {
      id: 'cn-mobile-ip-q2',
      stem: '移动 IP 中“转交地址（care-of address）”指的是？',
      options: ['移动节点的永久家乡地址', '移动节点在外地网络获得的临时地址', '通信对端的公网地址', '家乡代理的 MAC 地址'],
      answer: 1,
      explain: '转交地址标识移动节点当前接入的外地网络位置，是外地网络提供的临时地址。',
      syllabusId: 'C-CN-04-19',
    },
    {
      id: 'cn-mobile-ip-q3',
      stem: '移动 IPv4 中常见的“三角路由”问题是指？',
      options: ['所有报文都丢失', '发往移动节点的报文经家乡代理绕行，回程报文可直接发送', '移动节点无法获得 IP 地址', '家乡代理与外地代理必须直连'],
      answer: 1,
      explain: '通信对端按家乡地址发送报文，报文先到家乡代理再隧道转发；回程可直接发出，路径不对称形成三角路由。',
      syllabusId: 'C-CN-04-19',
    },
  ],
};