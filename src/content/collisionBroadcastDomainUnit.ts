import type { UnitContent } from './types';

const STARTER = `// devices: 按连接顺序排列的设备类型数组，元素为 'hub' | 'switch' | 'router'（不区分大小写）。
// 从左到右串成一条链路，统计 [冲突域数, 广播域数]：
// - 初始 1 个冲突域、1 个广播域；
// - hub（集线器）：物理层设备，不隔离冲突域与广播域；
// - switch（交换机）：每个端口一个冲突域，冲突域 +1，广播域不变；
// - router（路由器）：每个接口一个冲突域、一个广播域，冲突域 +1、广播域 +1；
// - 其它值按直通设备处理，不改变计数。
function solve(devices) {
  // TODO: 遍历设备，按类型累加冲突域与广播域
  return [0, 0];
}
`;

export const collisionBroadcastDomainUnit: UnitContent = {
  id: 'cn-collision-broadcast-domain',
  title: '冲突域与广播域辨析',
  course: '计算机网络',
  chapter: '数据链路层',
  level: 'advanced',
  summary:
    '冲突域是可能相互发生冲突的结点集合，广播域是能够收到同一广播帧的结点集合。集线器工作在物理层，所有端口同属一个冲突域和一个广播域；交换机工作在数据链路层，每个端口隔离出一个冲突域，但默认所有端口仍在同一广播域；路由器工作在网络层，每个接口同时隔离冲突域和广播域。',
  syllabus: [
    {
      syllabusId: 'C-CN-03-19',
      text: '冲突域与广播域辨析',
    },
  ],
  explain: {
    paragraphs: [
      '冲突域（collision domain）指在同一物理网段上、彼此之间可能发生帧冲突的结点集合。早期以太网使用 CSMA/CD，同一冲突域内的结点共享信道，同时发送就会冲突，因此冲突域内的站点越多，冲突概率越大。',
      '广播域（broadcast domain）指能够接收到同一个广播帧的结点集合。广播帧的目的 MAC 地址为全 1，链路层设备会向除入端口外的其他端口泛洪；若不加隔离，广播会扩散到整个二层网络，形成较大的广播域。',
      '集线器（hub）和中继器工作在物理层，只做比特流放大与转发，不理解 MAC 地址。它们的所有端口在电气上属于同一网段，因此既不隔离冲突域，也不隔离广播域：接在集线器上的所有结点共享一个冲突域和一个广播域。',
      '交换机（网桥）工作在数据链路层，根据 MAC 地址转发帧。交换机的每个端口是一个独立的冲突域，因此交换机可以隔离冲突域、支持全双工；但交换机默认会泛洪广播帧，所以所有端口默认仍属于同一个广播域。只有划分 VLAN 后，才能在不同 VLAN 之间隔离广播域。',
      '路由器工作在网络层，根据 IP 地址转发分组。路由器的每个接口连接一个网段，默认不转发广播，因此每个接口既是一个独立的冲突域，也是一个独立的广播域。判断题目时抓住设备工作层次：物理层设备不隔离，链路层设备只隔离冲突域，网络层设备两者都隔离。',
      '本单元用简化模型练习计数：把设备按从左到右的顺序串成一条链路，初始有 1 个冲突域、1 个广播域；每遇到一台交换机，冲突域加 1；每遇到一台路由器，冲突域和广播域各加 1；集线器不改变计数。多个设备叠加时逐台累加即可。',
    ],
    points: [
      '冲突域：可能发生冲突的结点集合；广播域：能收到同一广播帧的结点集合。',
      '集线器/中继器（物理层）不隔离冲突域，也不隔离广播域。',
      '交换机/网桥（链路层）隔离冲突域，默认不隔离广播域；VLAN 可隔离广播域。',
      '路由器（网络层）每个接口同时隔离冲突域和广播域。',
      '计数模型：初始各 1；交换机使冲突域 +1；路由器使冲突域与广播域各 +1。',
    ],
  },
  viz: 'array',
  vizData: {
    cells: [1, 1],
    steps: [
      {
        text: '两格依次表示 [冲突域数, 广播域数]，链路起点为 1 个冲突域、1 个广播域。',
        cells: [1, 1],
        highlight: [0, 1],
      },
      {
        text: '串入集线器 hub：物理层设备，不隔离，计数保持 [1, 1]。',
        cells: [1, 1],
        highlight: [0, 1],
      },
      {
        text: '串入交换机 switch：每个端口一个冲突域，冲突域 +1，广播域不变 → [2, 1]。',
        cells: [2, 1],
        highlight: [0],
      },
      {
        text: '串入路由器 router：每个接口同时隔离冲突域与广播域 → [3, 2]。',
        cells: [3, 2],
        highlight: [0, 1],
      },
      {
        text: '结论：交换机只隔离冲突域，路由器才隔离广播域；集线器两者都不隔离。',
        cells: [3, 2],
        highlight: [1],
      },
    ],
  },
  exercise: {
    kind: 'function',
    id: 'cn-collision-broadcast-domain-01',
    title: '统计链路上的冲突域与广播域数量',
    statement:
      '实现 solve(devices)，返回 [冲突域数, 广播域数]。devices 是按连接顺序排列的设备类型数组，元素为 "hub" | "switch" | "router"（不区分大小写），从左到右串成一条链路。初始有 1 个冲突域、1 个广播域；每遇到 hub 计数不变；每遇到 switch 冲突域 +1、广播域不变；每遇到 router 冲突域 +1、广播域 +1；其它值按直通设备处理，不改变计数。例如 solve(["hub", "switch", "router"]) 返回 [3, 2]。',
    entry: 'solve',
    starter: STARTER,
    language: 'js',
    tests: [
      { name: '空链路', args: [[]], expected: [1, 1] },
      { name: '仅集线器', args: [['hub']], expected: [1, 1] },
      { name: '一个交换机', args: [['switch']], expected: [2, 1] },
      { name: '一个路由器', args: [['router']], expected: [2, 2] },
      { name: '集线器夹在交换机两侧', args: [['hub', 'switch', 'hub']], expected: [2, 1] },
      { name: '交换机-路由器-交换机', args: [['switch', 'router', 'switch']], expected: [4, 2] },
      { name: '两台路由器串联', args: [['router', 'router']], expected: [3, 3] },
      { name: '大小写混合', args: [['Switch', 'ROUTER']], expected: [3, 2] },
      { name: '未知设备按直通处理', args: [['hub', 'firewall', 'switch']], expected: [2, 1] },
    ],
    hints: [
      '先把设备名统一转成小写再比较。',
      '初始冲突域和广播域都是 1。',
      'switch 只加冲突域；router 同时加冲突域和广播域。',
      'hub 和未知设备不改变计数。',
    ],
  },
  quiz: [
    {
      id: 'cn-collision-broadcast-domain-q1',
      stem: '集线器（hub）对冲突域和广播域的影响是？',
      options: [
        '既隔离冲突域，也隔离广播域',
        '只隔离冲突域，不隔离广播域',
        '只隔离广播域，不隔离冲突域',
        '既不隔离冲突域，也不隔离广播域',
      ],
      answer: 3,
      explain: '集线器工作在物理层，所有端口共享同一网段，既不隔离冲突域，也不隔离广播域。',
      syllabusId: 'C-CN-03-19',
    },
    {
      id: 'cn-collision-broadcast-domain-q2',
      stem: '交换机默认能够隔离的是？',
      options: ['冲突域', '广播域', '两者都隔离', '两者都不隔离'],
      answer: 0,
      explain: '交换机每个端口是一个独立冲突域，但默认会泛洪广播帧，所有端口仍属同一广播域，需借助 VLAN 才能隔离广播域。',
      syllabusId: 'C-CN-03-19',
    },
    {
      id: 'cn-collision-broadcast-domain-q3',
      stem: '一台交换机与一台路由器串联，按本单元模型，冲突域和广播域数量分别是？',
      options: ['1 和 1', '2 和 1', '3 和 2', '2 和 2'],
      answer: 2,
      explain: '初始各 1；交换机使冲突域 +1，路由器使冲突域与广播域各 +1，因此为 [1+1+1, 1+1] = [3, 2]。',
      syllabusId: 'C-CN-03-19',
    },
  ],
};