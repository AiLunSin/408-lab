import type { UnitContent } from './types';

const STARTER = `// BGP 路径选择：paths[i] = { asPath, localPref, med }。
// 依次比较 localPref 越大越优、AS_PATH 越短越优、MED 越小越优，仍相同取下标最小者。
// 返回最优路由的下标。
function solve(paths) {
  // TODO: 逐项比较候选路由，按 BGP 决策顺序选出最优下标
  return -1;
}
`;

export const cnBgpUnit: UnitContent = {
  id: 'cn-bgp',
  title: 'BGP：自治系统间的路径向量路由',
  course: '计算机网络',
  chapter: '网络层',
  level: 'advanced',
  summary:
    'BGP 是自治系统之间的外部网关协议，当前版本为 BGP-4，使用 TCP 179 端口保证可靠传输。它属于路径向量协议，路由携带 AS_PATH，可检测环路并支持基于策略的选路；选择时通常先比 LOCAL_PREF，再比 AS_PATH 长度，再比 MED。',
  syllabus: [
    {
      syllabusId: 'C-CN-04-17',
      text: '路由协议 BGP',
    },
  ],
  explain: {
    paragraphs: [
      '自治系统（Autonomous System，AS）是在单一技术管理下、采用统一路由策略的一组网络。AS 内部使用内部网关协议（IGP，如 RIP、OSPF），AS 之间使用外部网关协议（EGP）。BGP（Border Gateway Protocol）就是当前互联网使用的 AS 间路由协议，版本为 BGP-4。',
      'BGP 属于路径向量（path vector）协议。它通告的每条路由都携带 AS_PATH，即到达目的网络所经过的 AS 序列。路由器收到路由后，如果 AS_PATH 中出现自己的 AS 号，就说明存在环路并丢弃该路由，从而避免距离向量协议中的计数到无穷问题。AS_PATH 也常被用作选路依据之一。',
      'BGP 使用 TCP 连接交换路由信息，端口号为 179。使用 TCP 而非 UDP 是为了可靠、有序地传输大量路由更新。BGP 会话分为 eBGP（不同 AS 的边界路由器之间）和 iBGP（同一 AS 内部路由器之间）。常见报文有 OPEN（建立会话）、UPDATE（通告或撤销路由）、KEEPALIVE（保活）、NOTIFICATION（错误通知）。',
      'BGP 的选路是策略驱动的，实际决策顺序因厂商配置而异，常见顺序是：先比较 LOCAL_PREF（本地优先，值越大越优），再比较 AS_PATH 长度（越短越优），再比较 MED（多出口鉴别器，越小越优），之后还可能比较 ORIGIN、下一跳、路由器 ID 等。与 RIP 的跳数、OSPF 的开销不同，BGP 更强调策略与 AS 间关系。',
      '408 常考：BGP 使用 TCP 179、属于路径向量协议、AS_PATH 的环路检测作用、eBGP 与 iBGP 的区别，以及 BGP 与 RIP/OSPF 的对比。做题时先抓“AS 间、路径向量、TCP 179”三个关键词，再按题目给出的选路规则排序。',
    ],
    points: [
      'BGP 是 AS 之间的外部网关协议，当前版本 BGP-4。',
      'BGP 是路径向量协议，AS_PATH 携带经过的 AS 序列并可检测环路。',
      'BGP 使用 TCP 179 端口，常见报文有 OPEN/UPDATE/KEEPALIVE/NOTIFICATION。',
      'eBGP 用于不同 AS，iBGP 用于同一 AS 内部。',
      '常见选路顺序：LOCAL_PREF 大优先→AS_PATH 短优先→MED 小优先。',
    ],
  },
  viz: 'array',
  vizData: {
    cells: [100, 1, 100, 3, 1],
    steps: [
      {
        text: '候选路由 A：AS_PATH 长度 3、LOCAL_PREF=200、MED=0。',
        cells: [3, 200, 0],
        highlight: [0],
      },
      {
        text: '候选路由 B：AS_PATH 长度 1、LOCAL_PREF=100、MED=0。',
        cells: [3, 200, 0, 1, 100],
        highlight: [3, 4],
      },
      {
        text: '先比 LOCAL_PREF：A 的 200 大于 B 的 100，A 更优。',
        cells: [200, 100],
        highlight: [0],
      },
      {
        text: 'LOCAL_PREF 已分出胜负，不再比较 AS_PATH 长度与 MED。',
        cells: [200, 100],
        highlight: [0],
      },
      {
        text: '因此即使 B 的 AS_PATH 更短，仍选择路由 A。',
        cells: [0],
        highlight: [0],
      },
    ],
  },
  exercise: {
    kind: 'function',
    id: 'cn-bgp-01',
    title: '按 BGP 决策顺序选择最优路由',
    statement:
      '实现 solve(paths)。paths 是非空数组，paths[i] = { asPath, localPref, med }，其中 asPath 是 AS 号数组（其长度即 AS_PATH 长度），localPref 与 med 都是整数。' +
      '请按以下顺序选出最优路由并返回其下标：① localPref 越大越优；② AS_PATH 越短越优；③ MED 越小越优；④ 若三项都相同，返回下标较小者。' +
      '例如 [{asPath:[1,2,3],localPref:200,med:0},{asPath:[4],localPref:100,med:0}] 返回 0。',
    entry: 'solve',
    starter: STARTER,
    language: 'js',
    tests: [
      {
        name: '单条路由直接选中',
        args: [[{ asPath: [65001], localPref: 100, med: 0 }]],
        expected: 0,
      },
      {
        name: 'LOCAL_PREF 优先于路径长度',
        args: [
          [{ asPath: [1, 2, 3], localPref: 200, med: 0 }, { asPath: [4], localPref: 100, med: 0 }],
        ],
        expected: 0,
      },
      {
        name: 'LOCAL_PREF 相同比 AS_PATH 长度',
        args: [
          [{ asPath: [1, 2], localPref: 100, med: 0 }, { asPath: [3], localPref: 100, med: 0 }],
        ],
        expected: 1,
      },
      {
        name: '前两项相同比 MED 大小',
        args: [
          [{ asPath: [1], localPref: 100, med: 50 }, { asPath: [2], localPref: 100, med: 10 }],
        ],
        expected: 1,
      },
      {
        name: '三项相同保留下标较小者',
        args: [
          [{ asPath: [1], localPref: 100, med: 5 }, { asPath: [2], localPref: 100, med: 5 }],
        ],
        expected: 0,
      },
      {
        name: 'LOCAL_PREF 压过 MED',
        args: [
          [{ asPath: [1, 2, 3], localPref: 150, med: 99 }, { asPath: [4], localPref: 120, med: 0 }],
        ],
        expected: 0,
      },
      {
        name: 'AS_PATH 长度优先于 MED',
        args: [
          [{ asPath: [1, 2], localPref: 100, med: 0 }, { asPath: [3], localPref: 100, med: 50 }],
        ],
        expected: 1,
      },
      {
        name: '三条路由取 LOCAL_PREF 最大',
        args: [
          [{ asPath: [1], localPref: 100, med: 20 }, { asPath: [2], localPref: 120, med: 99 }, { asPath: [3], localPref: 100, med: 5 }],
        ],
        expected: 1,
      },
    ],
    hints: [
      '维护 best=0，从 i=1 开始与 paths[best] 逐项比较。',
      '比较优先级：localPref 不同时取较大者；相同时比较 asPath.length，取较小者；再相同比较 med，取较小者。',
      '三项都相同不要替换，这样自然保留下标较小者。',
    ],
  },
  quiz: [
    {
      id: 'cn-bgp-q1',
      stem: 'BGP 使用的传输层协议与端口号是？',
      options: ['UDP 520', 'TCP 179', 'UDP 179', 'IP 协议号 89'],
      answer: 1,
      explain: 'BGP 使用 TCP 建立可靠会话，端口号为 179；RIP 用 UDP 520，OSPF 直接封装在 IP 中（协议号 89）。',
      syllabusId: 'C-CN-04-17',
    },
    {
      id: 'cn-bgp-q2',
      stem: 'BGP 属于哪一类路由协议？',
      options: ['距离向量协议', '链路状态协议', '路径向量协议', '静态路由协议'],
      answer: 2,
      explain: 'BGP 通告的路由携带 AS_PATH 路径信息，属于路径向量协议，可检测 AS 级环路并支持策略选路。',
      syllabusId: 'C-CN-04-17',
    },
    {
      id: 'cn-bgp-q3',
      stem: 'eBGP 与 iBGP 的主要区别是？',
      options: [
        'eBGP 用于同一 AS 内部，iBGP 用于不同 AS',
        'eBGP 用于不同 AS 之间，iBGP 用于同一 AS 内部',
        '两者都使用 UDP',
        'iBGP 不需要建立会话',
      ],
      answer: 1,
      explain: 'eBGP（external BGP）运行在不同 AS 的边界路由器之间，iBGP（internal BGP）运行在同一 AS 内部路由器之间。',
      syllabusId: 'C-CN-04-17',
    },
  ],
};