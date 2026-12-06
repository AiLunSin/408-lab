import type { UnitContent } from './types';

const STARTER = `// 网络标准化组织归类：
//   0 = ISO   1 = IEEE   2 = IETF   3 = ITU-T
// solve(items)：items 为标准/文档标识数组，返回同长度组织编号数组。
function solve(items) {
  // TODO: 按标准标识归入 0~3
  return items.map(() => -1);
}
`;

export const cnStandardOrgUnit: UnitContent = {
  id: 'cn-standard-org',
  title: '网络标准化组织与 RFC 的作用',
  course: '计算机网络',
  chapter: '计算机网络体系结构',
  level: 'basic',
  summary:
    '计算机网络标准主要由若干国际组织制定。ISO 制定了 OSI 参考模型（ISO 7498），为网络体系结构提供理论框架；IEEE 制定了局域网与城域网标准，如 IEEE 802.3（以太网）、802.11（无线局域网）、802.15（无线个人网）；IETF 以 RFC（Request for Comments）文档形式发布互联网标准，如 RFC 791（IP）、RFC 793（TCP）、RFC 768（UDP）；ITU-T 制定电信领域的建议书，如 X.25、V.32、G.992 等。理解各组织的分工与典型标准，是本考点的核心。',
  syllabus: [
    {
      syllabusId: 'C-CN-01-12',
      text: '网络标准化组织与相关 RFC 的作用',
    },
  ],
  explain: {
    paragraphs: [
      '标准化是计算机网络互联互通的基础。不同组织关注的层次和领域不同：ISO 偏重体系结构，IEEE 偏重局域网，IETF 偏重互联网协议，ITU-T 偏重电信传输。',
      'ISO（国际标准化组织）提出了 OSI 七层参考模型（ISO 7498），它把网络通信功能划分为物理层、数据链路层、网络层、传输层、会话层、表示层和应用层，为后续协议设计提供了理论框架。',
      'IEEE（电气电子工程师学会）的 802 委员会制定局域网和城域网标准。常见的有 IEEE 802.3（以太网，CSMA/CD）、IEEE 802.11（无线局域网 WLAN）、IEEE 802.15（无线个人区域网，如蓝牙相关的物理层基础）以及 IEEE 802.1Q（VLAN 标记）。',
      'IETF（互联网工程任务组）负责互联网标准的开发，其成果以 RFC（Request for Comments，请求评论）文档发布。RFC 791 定义了 IP 协议，RFC 793 定义了 TCP 协议，RFC 768 定义了 UDP 协议。RFC 文档公开可查，是互联网协议事实上的标准来源。',
      'ITU-T（国际电信联盟电信标准化部门）制定电信领域的建议书，覆盖电话网、传输系统、调制解调器等，例如 X.25 分组交换网接口、V.32 调制解调器标准和 G.992 系列 DSL 标准。',
      '记忆方法：看到“OSI/RM、七层模型”想到 ISO；看到“802.x、以太网、WLAN”想到 IEEE；看到“RFC 编号、IP/TCP/UDP”想到 IETF；看到“电信建议书、X.25、G.992”想到 ITU-T。',
    ],
    points: [
      'ISO：制定 OSI 参考模型（ISO 7498），提供体系结构框架。',
      'IEEE：802 委员会制定局域网/城域网标准（802.3 以太网、802.11 WLAN）。',
      'IETF：以 RFC 文档发布互联网标准（RFC 791 IP、RFC 793 TCP、RFC 768 UDP）。',
      'ITU-T：制定电信领域建议书（X.25、V.32、G.992）。',
      'RFC 是请求评论文档，互联网协议事实上的标准来源。',
    ],
  },
  viz: 'array',
  vizData: {
    cells: [0, 1, 2, 3],
    steps: [
      {
        text: '四个组织依次记 0~3：ISO、IEEE、IETF、ITU-T。',
        cells: [0, 1, 2, 3],
        highlight: [0, 1, 2, 3],
      },
      {
        text: 'OSI 参考模型（ISO 7498）→ ISO，记 0。',
        cells: [0, 1, 2, 3],
        highlight: [0],
      },
      {
        text: 'IEEE 802.3 以太网、802.11 无线局域网 → IEEE，记 1。',
        cells: [0, 1, 2, 3],
        highlight: [1],
      },
      {
        text: 'RFC 791（IP）、RFC 793（TCP）→ IETF，记 2。',
        cells: [0, 1, 2, 3],
        highlight: [2],
      },
      {
        text: 'X.25、V.32、G.992 等电信建议书 → ITU-T，记 3。',
        cells: [0, 1, 2, 3],
        highlight: [3],
      },
    ],
  },
  exercise: {
    kind: 'function',
    id: 'cn-standard-org-01',
    title: '网络标准与组织归类',
    statement:
      '实现 solve(items)。items 是标准或文档标识数组，请返回同长度组织编号数组：' +
      '0 = ISO，1 = IEEE，2 = IETF，3 = ITU-T。' +
      'ISO 标识：osi_reference_model、iso_7498、iso_osi、iso_standard。' +
      'IEEE 标识：ieee_802_3、ieee_802_11、ieee_802_15、ieee_802_1q。' +
      'IETF 标识：rfc_791、rfc_793、rfc_768、rfc_document。' +
      'ITU-T 标识：itu_t_x25、itu_t_v32、itu_t_g992、itu_t_recommendation。' +
      "例如 solve(['iso_7498','rfc_791']) 返回 [0,2]。",
    entry: 'solve',
    starter: STARTER,
    language: 'js',
    tests: [
      { name: 'OSI 模型与以太网', args: [['osi_reference_model', 'ieee_802_3']], expected: [0, 1] },
      { name: 'IP 与 TCP 的 RFC', args: [['rfc_791', 'rfc_793']], expected: [2, 2] },
      { name: '无线局域网与 UDP', args: [['ieee_802_11', 'rfc_768']], expected: [1, 2] },
      { name: 'ISO 7498 与 X.25', args: [['iso_7498', 'itu_t_x25']], expected: [0, 3] },
      { name: 'VLAN 标记与 G.992', args: [['ieee_802_1q', 'itu_t_g992']], expected: [1, 3] },
      { name: 'ISO 标准与 RFC 文档', args: [['iso_standard', 'rfc_document']], expected: [0, 2] },
      { name: '802.15 与 V.32', args: [['ieee_802_15', 'itu_t_v32']], expected: [1, 3] },
      { name: 'OSI 与 ITU-T 建议书', args: [['iso_osi', 'itu_t_recommendation']], expected: [0, 3] },
      {
        name: '四组织混合',
        args: [['iso_7498', 'ieee_802_3', 'rfc_791', 'itu_t_x25']],
        expected: [0, 1, 2, 3],
      },
    ],
    hints: [
      'OSI 七层参考模型与 ISO 7498 属于 ISO。',
      'IEEE 802.x 系列是局域网/城域网标准，如 802.3 以太网、802.11 无线局域网。',
      'RFC 791/793/768 分别是 IP/TCP/UDP，属于 IETF；X.25、V.32、G.992 属于 ITU-T。',
    ],
  },
  quiz: [
    {
      id: 'cn-standard-org-q1',
      stem: 'OSI 参考模型是由哪个组织制定的？',
      options: ['IEEE', 'IETF', 'ISO', 'ITU-T'],
      answer: 2,
      explain: 'ISO（国际标准化组织）制定了 OSI 七层参考模型（ISO 7498），为网络体系结构提供理论框架。',
      syllabusId: 'C-CN-01-12',
    },
    {
      id: 'cn-standard-org-q2',
      stem: 'RFC 791 文档定义的是？',
      options: ['TCP 协议', 'IP 协议', 'UDP 协议', '以太网标准'],
      answer: 1,
      explain: 'RFC 791 定义 IP 协议，RFC 793 定义 TCP，RFC 768 定义 UDP，这些 RFC 由 IETF 维护。',
      syllabusId: 'C-CN-01-12',
    },
    {
      id: 'cn-standard-org-q3',
      stem: 'IEEE 802.3 标准对应的是？',
      options: ['无线局域网', '以太网', 'VLAN 标记', 'IP 协议'],
      answer: 1,
      explain: 'IEEE 802.3 是以太网标准（CSMA/CD）；802.11 是无线局域网，802.1Q 是 VLAN 标记。',
      syllabusId: 'C-CN-01-12',
    },
  ],
};