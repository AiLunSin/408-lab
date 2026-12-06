import type { UnitContent } from './types';

const STARTER = `// 计算机网络按覆盖范围分类：
//   0 = PAN 个人区域网  1 = LAN 局域网  2 = MAN 城域网  3 = WAN 广域网
// solve(items)：items 为网络特征标识数组，返回同长度编号数组。
function solve(items) {
  // TODO: 按特征标识归类为 0~3
  return items.map(() => -1);
}
`;

export const cnNetworkClassUnit: UnitContent = {
  id: 'cn-network-class',
  title: '计算机网络的分类：按覆盖范围（PAN / LAN / MAN / WAN）',
  course: '计算机网络',
  chapter: '计算机网络体系结构',
  level: 'basic',
  summary:
    '计算机网络可按多种标准分类，其中最常用的是按覆盖范围划分：个人区域网 PAN（约 10 米，如蓝牙、无线鼠标）、局域网 LAN（约 1 公里内，如校园网、以太网）、城域网 MAN（一座城市范围，如城市有线电视网、宽带城域骨干）、广域网 WAN（跨城市、跨国家乃至全球，如 Internet）。此外还可按拓扑（星型、总线、环型、网状）与交换方式（电路交换、报文交换、分组交换）等分类。',
  syllabus: [
    {
      syllabusId: 'C-CN-01-02',
      text: '计算机网络的分类（按范围、拓扑、交换方式、使用者）',
    },
  ],
  explain: {
    paragraphs: [
      '计算机网络可以按多个不同标准进行分类，常见的有覆盖范围、拓扑结构、交换方式与使用者等。考试中最常考的是按覆盖范围分类。',
      '个人区域网 PAN（Personal Area Network）覆盖半径约 10 米，用于个人设备之间的短距离互联，如蓝牙耳机、无线鼠标、手机与笔记本的连接。',
      '局域网 LAN（Local Area Network）覆盖范围一般在一座建筑或校园内（约 1 公里内），传输速率高、误码率低，典型的如以太网、校园网、企业内网。',
      '城域网 MAN（Metropolitan Area Network）覆盖一座城市范围（几公里到几十公里），常由 ISP 或城市有线电视网络运营，用于把多个局域网互联成城市级骨干。',
      '广域网 WAN（Wide Area Network）覆盖跨城市、跨国家乃至全球范围，常借助公用通信网实现远距离传输，Internet 是最大的广域网。按范围由小到大依次为 PAN < LAN < MAN < WAN。',
    ],
    points: [
      '按覆盖范围分为 PAN、LAN、MAN、WAN。',
      'PAN（约 10 米）：蓝牙、无线鼠标、手机互联。',
      'LAN（约 1 公里）：以太网、校园网、企业内网。',
      'MAN（城市范围）：城市宽带骨干、有线电视网。',
      'WAN（跨城/跨国/全球）：Internet，是最大的广域网。',
    ],
  },
  viz: 'array',
  vizData: {
    cells: [0, 1, 2, 3],
    steps: [
      {
        text: '按范围由小到大：PAN 记 0，LAN 记 1，MAN 记 2，WAN 记 3。',
        cells: [0, 1, 2, 3],
        highlight: [0, 1, 2, 3],
      },
      {
        text: '蓝牙、无线鼠标属个人区域网 PAN，记 0。',
        cells: [0, 1, 2, 3],
        highlight: [0],
      },
      {
        text: '以太网、校园网属局域网 LAN，记 1；城市骨干属城域网 MAN，记 2。',
        cells: [0, 1, 2, 3],
        highlight: [1, 2],
      },
      {
        text: 'Internet 跨全球，属广域网 WAN，记 3。',
        cells: [0, 1, 2, 3],
        highlight: [3],
      },
    ],
  },
  exercise: {
    kind: 'function',
    id: 'cn-network-class-01',
    title: '网络按覆盖范围归类',
    statement:
      '实现 solve(items)。items 是网络特征标识数组，请返回同长度编号数组：' +
      '0 = PAN（个人区域网），1 = LAN（局域网），2 = MAN（城域网），3 = WAN（广域网）。' +
      'PAN 标识：pan、bluetooth、personal_area、ten_meters。' +
      'LAN 标识：lan、ethernet、campus、building。' +
      'MAN 标识：man、city、metropolitan、cable_tv。' +
      'WAN 标识：wan、internet、cross_country、worldwide。' +
      "例如 solve(['pan','wan']) 返回 [0,3]。",
    entry: 'solve',
    starter: STARTER,
    language: 'js',
    tests: [
      { name: 'PAN 与 WAN', args: [['pan', 'wan']], expected: [0, 3] },
      { name: 'LAN 与 MAN', args: [['lan', 'man']], expected: [1, 2] },
      { name: '蓝牙与因特网', args: [['bluetooth', 'internet']], expected: [0, 3] },
      { name: '校园网与城市网', args: [['campus', 'city']], expected: [1, 2] },
      { name: '个人区域与城域', args: [['personal_area', 'metropolitan']], expected: [0, 2] },
      { name: '楼宇与跨国', args: [['building', 'cross_country']], expected: [1, 3] },
      { name: '十米与全球', args: [['ten_meters', 'worldwide']], expected: [0, 3] },
      {
        name: '四类混合',
        args: [['pan', 'lan', 'man', 'wan']],
        expected: [0, 1, 2, 3],
      },
      { name: '以太网与有线电视网', args: [['ethernet', 'cable_tv']], expected: [1, 2] },
    ],
    hints: [
      '覆盖约 10 米的短距离设备互联是 PAN，记 0；约 1 公里内的是 LAN，记 1。',
      '覆盖一座城市的是 MAN，记 2；跨城市、跨国乃至全球的是 WAN，记 3。',
      '按范围由小到大记忆：PAN < LAN < MAN < WAN。',
    ],
  },
  quiz: [
    {
      id: 'cn-network-class-q1',
      stem: '按覆盖范围从大到小排列，正确的是？',
      options: [
        '广域网、城域网、局域网、个人区域网',
        '个人区域网、局域网、城域网、广域网',
        '局域网、个人区域网、广域网、城域网',
        '城域网、广域网、个人区域网、局域网',
      ],
      answer: 0,
      explain: '按覆盖范围由大到小为 WAN（广域网）> MAN（城域网）> LAN（局域网）> PAN（个人区域网）。',
      syllabusId: 'C-CN-01-02',
    },
    {
      id: 'cn-network-class-q2',
      stem: '覆盖一座城市范围、常由 ISP 或城市有线电视网络运营的网络属于？',
      options: ['LAN', 'PAN', 'MAN', 'WAN'],
      answer: 2,
      explain: '城域网 MAN 覆盖一座城市范围（几公里到几十公里），常由 ISP 或城市有线电视网络运营，用于把多个局域网互联。',
      syllabusId: 'C-CN-01-02',
    },
    {
      id: 'cn-network-class-q3',
      stem: '蓝牙耳机、无线鼠标等短距离设备互联属于？',
      options: ['个人区域网 PAN', '局域网 LAN', '城域网 MAN', '广域网 WAN'],
      answer: 0,
      explain: '蓝牙、无线鼠标等覆盖半径约 10 米，属于个人区域网 PAN。',
      syllabusId: 'C-CN-01-02',
    },
  ],
};