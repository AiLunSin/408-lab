import type { UnitContent } from './types';

const STARTER = `// 静态路由与动态路由归类：
//   0 = 静态路由特点
//   1 = 动态路由特点
//   2 = 两者的共同点
// solve(items)：items 是路由特性标识数组，返回同长度的类别编号数组。
function solve(items) {
  // TODO: 按配置方式、适应性、开销与适用规模归类
  return items.map(() => -1);
}
`;

export const cnStaticDynamicRouteUnit: UnitContent = {
  id: 'cn-static-dynamic-routing',
  title: '静态路由与动态路由',
  course: '计算机网络',
  chapter: '网络层',
  level: 'basic',
  summary:
    '路由表可以由管理员手工配置（静态路由），也可以由路由协议自动学习（动态路由）。静态路由配置简单、开销小、适合小型稳定网络，但不能自动适应拓扑变化；动态路由通过协议交换信息、自动更新路由表，适合较大网络，但占用资源且存在收敛时间。两者都依据路由表按目的地址选择下一跳转发。',
  syllabus: [
    {
      syllabusId: 'C-CN-04-03',
      text: '静态路由与动态路由',
    },
  ],
  explain: {
    paragraphs: [
      '路由器转发分组时依据路由表：查目的 IP 地址，找到匹配的表项，再从对应接口把分组发往下一跳。路由表如何建立，决定了静态路由与动态路由的区别。',
      '静态路由由网络管理员手工配置，路由表项在运行过程中一般不变。它的优点是配置直观、不占用网络带宽、不消耗路由器的计算资源，适合拓扑简单且稳定的网络，例如小型企业网、末梢网络或默认路由。',
      '静态路由的缺点是不能自动适应网络拓扑变化：链路故障或新增网段时，必须人工修改配置，否则可能造成转发错误或中断。因此它不适用于经常变化的大型网络。',
      '动态路由由路由器运行路由协议（如 RIP、OSPF、BGP）自动学习。路由器之间交换路由信息，协议根据度量值计算并更新路由表。优点是能自动发现拓扑变化、收敛后选择较优路径，适合规模较大、结构会变化的网络。',
      '动态路由的代价是需要占用 CPU、内存和链路带宽来交换与计算路由信息，并且拓扑变化后需要一定的收敛时间，收敛期间可能出现短暂环路或不可达。实际网络中通常把两者结合：核心使用动态路由，边缘或末梢使用静态路由。',
    ],
    points: [
      '静态路由由管理员手工配置，路由表项通常固定不变。',
      '静态路由开销小、适合小型稳定网络，但无自适应能力。',
      '动态路由由路由协议自动学习并更新路由表。',
      '动态路由能适应拓扑变化、适合较大网络，但占用资源且有收敛时间。',
      '两者都依据路由表按目的地址选择下一跳完成转发。',
      '实际网络常将静态路由与动态路由结合使用。',
    ],
  },
  viz: 'array',
  vizData: {
    cells: [0, 1, 2],
    steps: [
      {
        text: '三类标识：静态路由 0、动态路由 1、共同点 2。',
        cells: [0, 1, 2],
        highlight: [0, 1, 2],
      },
      {
        text: '手工配置、开销小、无自适应能力属于静态路由，记 0。',
        cells: [0],
        highlight: [0],
      },
      {
        text: '协议自动学习、能适应拓扑变化属于动态路由，记 1。',
        cells: [1],
        highlight: [1],
      },
      {
        text: '依据路由表、按目的地址选下一跳是两者共同点，记 2。',
        cells: [2],
        highlight: [2],
      },
      {
        text: '实际部署：核心用动态路由，边缘/末梢用静态路由。',
        cells: [0, 1, 2],
        highlight: [0, 1, 2],
      },
    ],
  },
  exercise: {
    kind: 'function',
    id: 'cn-static-dynamic-routing-01',
    title: '静态路由与动态路由特性归类',
    statement:
      '实现 solve(items)。items 是路由特性标识数组，请返回同长度的类别编号数组：' +
      '0 = 静态路由特点，1 = 动态路由特点，2 = 两者共同点。' +
      '静态路由标识：manual_config（手工配置）、small_network（适合小型网络）、no_adapt（无法自动适应拓扑变化）、low_overhead（协议开销小）。' +
      '动态路由标识：auto_learn（协议自动学习）、routing_protocol（运行路由协议）、adapt_topology（自动适应拓扑变化）、higher_overhead（交换与计算开销较大）。' +
      '共同点标识：forward_table（依据路由表转发）、next_hop（选择下一跳）、destination_based（按目的地址选路）。' +
      "例如 solve(['manual_config','auto_learn','next_hop']) 返回 [0,1,2]。",
    entry: 'solve',
    starter: STARTER,
    language: 'js',
    tests: [
      { name: '手工配置与自动学习', args: [['manual_config', 'auto_learn']], expected: [0, 1] },
      { name: '小型网络与适应拓扑变化', args: [['small_network', 'adapt_topology']], expected: [0, 1] },
      { name: '路由表与下一跳', args: [['forward_table', 'next_hop']], expected: [2, 2] },
      { name: '无自适应与路由协议', args: [['no_adapt', 'routing_protocol']], expected: [0, 1] },
      { name: '低开销与高开销', args: [['low_overhead', 'higher_overhead']], expected: [0, 1] },
      { name: '三项混合', args: [['manual_config', 'routing_protocol', 'destination_based']], expected: [0, 1, 2] },
      { name: '自动学习与路由表', args: [['auto_learn', 'forward_table']], expected: [1, 2] },
      { name: '手工配置与按目的地址选路', args: [['manual_config', 'destination_based']], expected: [0, 2] },
      { name: '适应变化与下一跳', args: [['adapt_topology', 'next_hop']], expected: [1, 2] },
    ],
    hints: [
      '手工配置、小型网络、开销小、无自适应能力归静态路由 0。',
      '协议自动学习、适应拓扑变化、开销较大归动态路由 1。',
      '依据路由表、按目的地址选择下一跳是两者都要做的，归共同点 2。',
    ],
  },
  quiz: [
    {
      id: 'cn-static-dynamic-routing-q1',
      stem: '静态路由最突出的缺点是？',
      options: [
        '配置过程过于复杂，必须运行 OSPF 协议',
        '不能自动适应网络拓扑变化，需人工修改配置',
        '一定会占用大量链路带宽',
        '只能用于大型骨干网络',
      ],
      answer: 1,
      explain: '静态路由由管理员手工配置，链路故障或网段变化时不会自动更新，必须人工修改，因此适合小型稳定网络。',
      syllabusId: 'C-CN-04-03',
    },
    {
      id: 'cn-static-dynamic-routing-q2',
      stem: '动态路由相对于静态路由的主要优点是？',
      options: [
        '完全不需要路由表',
        '能通过路由协议自动学习并适应拓扑变化',
        '不消耗任何 CPU 与带宽',
        '没有收敛时间',
      ],
      answer: 1,
      explain: '动态路由运行路由协议，能自动交换路由信息、发现拓扑变化并更新路由表；代价是占用资源并存在收敛时间。',
      syllabusId: 'C-CN-04-03',
    },
    {
      id: 'cn-static-dynamic-routing-q3',
      stem: '静态路由与动态路由的共同点是？',
      options: [
        '都由管理员手工配置',
        '都必须运行 BGP 协议',
        '都依据路由表按目的地址选择下一跳转发分组',
        '都能自动适应拓扑变化',
      ],
      answer: 2,
      explain: '无论路由表来自手工配置还是协议学习，路由器转发时都要查路由表、按目的地址选择下一跳，这是两者的共同点。',
      syllabusId: 'C-CN-04-03',
    },
  ],
};