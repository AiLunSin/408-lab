import type { UnitContent } from './types';

const STARTER = `// P2P（对等网络）中每个节点地位对等，既作为客户端又作为服务器，
// 没有固定的中心服务器角色；节点越多，整体服务能力越强。
// BitTorrent 把文件分成块，节点从多个 peer 并行下载不同块，同时上传自己已有的块。
// solve(items)：items 是网络行为/特征标识数组，返回同长度数组：
//   1 = P2P 特征，0 = 传统客户/服务器（C/S）特征。
// 题目只会给出下面列出的标识。
function solve(items) {
  // TODO: 区分 P2P 特征与 C/S 特征
  return [-1];
}
`;

export const cnP2pUnit: UnitContent = {
  id: 'cn-p2p',
  title: 'P2P 对等模型',
  course: '计算机网络',
  chapter: '应用层',
  level: 'advanced',
  summary:
    'P2P（Peer-to-Peer，对等网络）中每个节点既是客户端又是服务器，地位对等，没有固定的中心服务器角色。节点可自由加入退出，整个网络的服务能力随节点数增加而增强。BitTorrent 将文件分块，节点从多个对等方并行下载不同块并上传已有块，tracker 或 DHT 仅用于定位 peer，不存储文件内容。',
  syllabus: [
    {
      syllabusId: 'C-CN-06-02',
      text: 'P2P 对等模型',
    },
  ],
  explain: {
    paragraphs: [
      'P2P（Peer-to-Peer，对等网络）是一种去中心化的应用层模型。与客户/服务器（C/S）模型中客户端只请求、服务器集中提供服务不同，P2P 中的每个节点（peer）既作为客户端请求资源，又作为服务器向其他节点提供资源，节点之间地位对等，没有固定的中心服务器角色。',
      'P2P 的优点是可扩展性好：参与节点越多，可提供的带宽、存储与计算资源越多，整体服务能力反而增强；资源分散在大量节点上，不存在单一瓶颈或单点故障；部署成本低，无需高性能中心服务器。缺点是管理困难、节点动态加入退出导致可用性波动、安全与版权问题突出、缺乏统一信任机制。',
      'BitTorrent 是典型的 P2P 文件分发协议。它把文件切分成固定大小的块（chunk），下载者从多个 peer 并行获取不同块，同时把已下载的块上传给其他节点，实现“人人为我、我为人人”。tracker 只维护当前拥有该文件的 peer 列表/索引，帮助节点相互发现，并不存储文件内容；较新的实现还用 DHT（分布式哈希表）在无 tracker 的情况下定位 peer。',
      'P2P 有多种形态：集中式 P2P 仍有一个索引服务器（如早期 Napster）；纯分布式 P2P 完全去中心（如 Gnutella、DHT）；混合式 P2P 用超级节点组织普通节点（如 Skype、BitTorrent 的 tracker）。无论哪种形态，核心都是节点对等参与资源交换。',
      '衡量 P2P 性能时常关注节点上传/下载行为、分块调度的公平性与稀有块优先策略。考试中要能区分“节点对等、资源分散、可扩展”这些 P2P 特征与“专用服务器、客户端只请求、服务器瓶颈”这些 C/S 特征。',
    ],
    points: [
      'P2P 节点地位对等，既是客户端又是服务器，无固定中心服务器角色。',
      '节点越多，整体服务能力越强，可扩展性好，无单点瓶颈。',
      'BitTorrent 将文件分块，多 peer 并行下载并相互上传。',
      'tracker/DHT 只负责定位 peer，不存储文件内容。',
      'P2P 的不足：管理难、节点动态性、安全与版权问题。',
    ],
  },
  viz: 'array',
  vizData: {
    cells: [1, 1, 0],
    steps: [
      {
        text: '给定三个特征：节点上传已有块、分块交换、存在专用中心服务器。',
        cells: [],
        highlight: [],
      },
      {
        text: '节点上传已有块体现节点对等贡献资源，属于 P2P 特征，记 1。',
        cells: [1],
        highlight: [0],
      },
      {
        text: '分块交换让多个 peer 并行下载与上传，属于 P2P 特征，记 1。',
        cells: [1, 1],
        highlight: [1],
      },
      {
        text: '专用中心服务器集中提供服务，属于 C/S 特征，记 0。',
        cells: [1, 1, 0],
        highlight: [2],
      },
      {
        text: '结果 [1,1,0]：P2P 强调对等与分散，C/S 强调集中服务。',
        cells: [1, 1, 0],
        highlight: [0, 1, 2],
      },
    ],
  },
  exercise: {
    kind: 'function',
    id: 'cn-p2p-01',
    title: '识别 P2P 与客户/服务器特征',
    statement:
      '实现 solve(items)。items 是网络行为或特征标识组成的字符串数组，请逐项判断：' +
      '1 表示 P2P 特征，0 表示传统客户/服务器（C/S）特征，返回同长度数组。' +
      'P2P 标识：peer_upload（节点上传已有资源）、chunk_swap（分块交换）、' +
      'no_dedicated_server（无固定专用服务器）、node_join_leave（节点自由加入退出）、' +
      'capacity_grows_with_peers（节点越多能力越强）、dht_lookup（DHT 定位节点）。' +
      'C/S 标识：dedicated_server（专用中心服务器）、client_request_only（客户端只请求）、' +
      'server_bottleneck（服务器成为瓶颈）、star_dependence（依赖集中服务器）、server_single_point_failure（服务器单点故障）。' +
      "例如 solve(['peer_upload','dedicated_server']) 返回 [1,0]。",
    entry: 'solve',
    starter: STARTER,
    language: 'js',
    tests: [
      { name: '节点上传与专用服务器', args: [['peer_upload', 'dedicated_server']], expected: [1, 0] },
      { name: '分块交换', args: [['chunk_swap']], expected: [1] },
      { name: '无固定服务器与节点自由加入', args: [['no_dedicated_server', 'node_join_leave']], expected: [1, 1] },
      { name: '客户端只请求且服务器瓶颈', args: [['client_request_only', 'server_bottleneck']], expected: [0, 0] },
      { name: '可扩展与 DHT 定位', args: [['capacity_grows_with_peers', 'dht_lookup']], expected: [1, 1] },
      { name: '依赖集中服务器与单点故障', args: [['star_dependence', 'server_single_point_failure']], expected: [0, 0] },
      { name: '混合特征', args: [['peer_upload', 'star_dependence', 'chunk_swap', 'dedicated_server']], expected: [1, 0, 1, 0] },
      {
        name: '全部 P2P 特征',
        args: [['peer_upload', 'chunk_swap', 'no_dedicated_server', 'node_join_leave', 'capacity_grows_with_peers', 'dht_lookup']],
        expected: [1, 1, 1, 1, 1, 1],
      },
      {
        name: '全部 C/S 特征',
        args: [['dedicated_server', 'client_request_only', 'server_bottleneck', 'star_dependence', 'server_single_point_failure']],
        expected: [0, 0, 0, 0, 0],
      },
    ],
    hints: [
      'P2P 特征围绕“对等参与、分散资源、无中心、可扩展”。',
      'C/S 特征围绕“专用服务器、客户端只请求、集中瓶颈、单点故障”。',
      '把 P2P 标识放进一个 Set，遍历 items 判断即可。',
    ],
  },
  quiz: [
    {
      id: 'cn-p2p-q1',
      stem: 'P2P 对等模型最本质的特征是？',
      options: ['必须依赖中心服务器存储全部文件', '每个节点既是客户端又是服务器，地位对等', '客户端只能下载不能上传', '网络中只有一个节点提供服务'],
      answer: 1,
      explain: 'P2P 中每个节点既请求资源又提供资源，节点地位对等，没有固定的中心服务器角色。',
      syllabusId: 'C-CN-06-02',
    },
    {
      id: 'cn-p2p-q2',
      stem: 'BitTorrent 中 tracker 的主要作用是？',
      options: ['存储并分发完整文件', '维护拥有该文件的 peer 列表以供相互发现', '负责给节点分配 IP 地址', '对传输的文件进行加密压缩'],
      answer: 1,
      explain: 'tracker 只维护 peer 列表/索引帮助节点相互发现，不存储文件内容；文件传输发生在 peer 之间。',
      syllabusId: 'C-CN-06-02',
    },
    {
      id: 'cn-p2p-q3',
      stem: '与 C/S 模型相比，P2P 的典型优点是？',
      options: ['管理更简单、安全性更高', '节点越多整体服务能力越强，无明显单点瓶颈', '完全不需要任何索引或定位机制', '所有节点必须始终在线'],
      answer: 1,
      explain: 'P2P 的可扩展性好，参与节点越多可提供的带宽与资源越多，资源分散也无单一瓶颈；但管理和安全更困难。',
      syllabusId: 'C-CN-06-02',
    },
  ],
};