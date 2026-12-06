import type { UnitContent } from './types';

const STARTER = `// OSPF 用链路状态与 Dijkstra 计算路由。
// n 个路由器（0..n-1），edges 为无向链路 [u, v, cost]，cost > 0，允许重边（取较小值）。
// 返回从 src 到 dst 的最短代价路径上的 [nextHop, totalCost]：
//   nextHop：从 src 出发的第一跳路由器编号；
//   totalCost：整条路径的代价之和。
// 若 src === dst 返回 [src, 0]；不可达返回 [-1, -1]。保证最短路径唯一。
function solve(n, edges, src, dst) {
  // TODO: 用 Dijkstra 计算最短路径，并记录 src 的下一跳
  return [-1, -1];
}
`;

export const ospfUnit: UnitContent = {
  id: 'cn-ospf-routing',
  title: 'OSPF 路由协议：链路状态与最短代价路由',
  course: '计算机网络',
  chapter: '网络层',
  level: 'advanced',
  summary:
    'OSPF（开放最短路径优先）是典型的链路状态路由协议，直接运行在 IP 之上。' +
    '每个路由器泛洪链路状态通告（LSA），建立全网链路状态数据库，' +
    '再用 Dijkstra 算法计算以自己为根的最短路径树，得到到各目的网络的路由。' +
    'OSPF 支持分区域、等价多路径和快速收敛，链路代价通常与带宽相关。',
  syllabus: [
    {
      syllabusId: 'C-CN-04-16',
      text: '路由协议 OSPF（链路状态、区域、报文与最短路径计算）',
    },
  ],
  explain: {
    paragraphs: [
      'OSPF 是内部网关协议（IGP）中的链路状态协议，用于一个自治系统内部的路由选择。' +
        '与距离向量协议 RIP 不同，OSPF 的每个路由器不直接交换整张路由表，' +
        '而是把本地的链路状态（接口、邻居、代价）封装成链路状态通告 LSA，' +
        '通过可靠泛洪发送给同一区域内的所有路由器。',
      '每个路由器收集 LSA 后形成相同的链路状态数据库（LSDB），即全网拓扑。' +
        '然后以自己为根，用 Dijkstra 算法计算最短路径树：维护已确定集合和未确定集合，' +
        '每轮选择当前代价最小的顶点加入已确定集合，并松弛其邻居，' +
        '直到所有顶点确定或剩余顶点不可达。',
      'OSPF 的链路代价（metric）通常由带宽决定，带宽越高代价越小；也可以由管理员手工配置。' +
        '计算出的最短路径代价写入路由表，下一跳是该路径上从本路由器出发的第一台路由器。' +
        '若存在多条代价相同的路径，OSPF 支持等价多路径（ECMP）负载均衡。',
      'OSPF 支持划分区域（Area）以降低泛洪规模。所有区域必须与骨干区域 Area 0 相连，' +
        '区域间路由通过区域边界路由器（ABR）汇总传播。' +
        '广播多路访问网络中还会选举指定路由器 DR 和备份指定路由器 BDR，减少 LSA 的泛洪次数。',
      'OSPF 使用五种报文：Hello 报文用于发现和维护邻居；DD（数据库描述）报文用于交换 LSDB 摘要；' +
        'LSR（链路状态请求）请求缺失的 LSA；LSU（链路状态更新）携带完整 LSA；' +
        'LSAck 对收到的 LSA 进行确认。OSPF 直接封装在 IP 数据报中，协议号为 89。',
      '做路由计算题时，可把路由器看作顶点、链路看作带权无向边，重边取最小代价；先求 src 到 dst 的最短路径，再取路径上 src 的下一跳和总代价。注意不可达与 src === dst 两种边界情况。',
    ],
    points: [
      'OSPF 是链路状态协议，路由器泛洪 LSA 建立全网 LSDB。',
      '用 Dijkstra 计算以自己为根的最短路径树。',
      '路由表项包含目的网络、下一跳和代价；等价路径可负载均衡。',
      'OSPF 支持分区域，骨干区域为 Area 0，边界路由器为 ABR。',
      '五种报文：Hello、DD、LSR、LSU、LSAck；直接封装在 IP 中，协议号 89。',
    ],
  },
  viz: 'array',
  vizData: {
    cells: [1, 2, 3, 4],
    steps: [
      {
        text: '示例拓扑：0-1 代价 1，1-2 代价 2，0-2 代价 5，2-3 代价 1。',
        cells: [0, 0, 0, 0],
        highlight: [],
      },
      {
        text: '以 0 为根，初始距离：dist[0]=0，dist[1]=1，其余无穷大。',
        cells: [0, 1, 999, 999],
        highlight: [0, 1],
      },
      {
        text: '选距离最小的 1 加入已确定集合，用 1 松弛 2：dist[2]=1+2=3。',
        cells: [0, 1, 3, 999],
        highlight: [1, 2],
      },
      {
        text: '选 2，松弛 3：dist[3]=3+1=4；到 2 的直连代价 5 不更优。',
        cells: [0, 1, 3, 4],
        highlight: [2, 3],
      },
      {
        text: '最短路径为 0→1→2→3，总代价 4，0 的下一跳是 1，即返回 [1, 4]。',
        cells: [0, 1, 3, 4],
        highlight: [0, 1, 2, 3],
      },
    ],
  },
  exercise: {
    kind: 'function',
    id: 'cn-ospf-routing-01',
    title: '计算 OSPF 最短代价路径的下一跳与总代价',
    statement:
      '实现 solve(n, edges, src, dst)，返回 [nextHop, totalCost]。' +
        'edges 是若干无向链路 [u, v, cost]，cost > 0，允许重边，重边取最小代价。' +
        '要求从 src 到 dst 的最小总代价路径；nextHop 是路径上从 src 出发的第一跳路由器编号，' +
        'totalCost 是整条路径的代价和。若 src === dst 返回 [src, 0]；' +
        '若 dst 不可达返回 [-1, -1]。题目保证最短路径唯一。',
    entry: 'solve',
    starter: STARTER,
    language: 'js',
    tests: [
      {
        name: '绕经中间路由器比直连更优',
        args: [
          4,
          [
            [0, 1, 1],
            [1, 2, 2],
            [0, 2, 5],
            [2, 3, 1],
          ],
          0,
          3,
        ],
        expected: [1, 4],
      },
      {
        name: '目标就是直连邻居',
        args: [2, [[0, 1, 7]], 0, 1],
        expected: [1, 7],
      },
      {
        name: '源点与目标相同',
        args: [3, [[0, 1, 1]], 2, 2],
        expected: [2, 0],
      },
      {
        name: '目标不可达',
        args: [
          4,
          [
            [0, 1, 1],
            [2, 3, 1],
          ],
          0,
          3,
        ],
        expected: [-1, -1],
      },
      {
        name: '重边取较小代价',
        args: [
          2,
          [
            [0, 1, 9],
            [0, 1, 3],
          ],
          0,
          1,
        ],
        expected: [1, 3],
      },
      {
        name: '经低代价中间点绕行',
        args: [
          3,
          [
            [0, 1, 10],
            [0, 2, 1],
            [2, 1, 1],
          ],
          0,
          1,
        ],
        expected: [2, 2],
      },
      {
        name: '从非 0 起点计算',
        args: [
          4,
          [
            [0, 1, 5],
            [1, 2, 1],
            [2, 3, 1],
          ],
          3,
          0,
        ],
        expected: [2, 7],
      },
      {
        name: '两跳绕行路径优于三跳路径',
        args: [
          5,
          [
            [0, 2, 3],
            [2, 4, 2],
            [0, 1, 10],
            [1, 4, 1],
          ],
          0,
          4,
        ],
        expected: [2, 5],
      },
    ],
    hints: [
      '先构建邻接矩阵，无向边两个方向都写，重边保留最小代价。',
      'Dijkstra 松弛时记录每个顶点的前驱，便于回溯路径。',
      '路径唯一时，从 dst 沿前驱回溯到 src，src 的前驱就是下一跳。',
      '也可以直接记录 src 的邻居中哪个能把 src 连到最短路径上。',
      '处理 src === dst 和不可达两个边界情况。',
    ],
  },
  quiz: [
    {
      id: 'cn-ospf-routing-q1',
      stem: 'OSPF 属于下列哪一类路由协议？',
      options: ['距离向量协议', '链路状态协议', '路径向量协议', '静态路由协议'],
      answer: 1,
      explain: 'OSPF 通过泛洪 LSA 建立链路状态数据库，属于链路状态协议；RIP 是距离向量协议，BGP 是路径向量协议。',
      syllabusId: 'C-CN-04-16',
    },
    {
      id: 'cn-ospf-routing-q2',
      stem: 'OSPF 路由器计算最短路径树时采用哪种算法？',
      options: ['Bellman-Ford', 'Dijkstra', 'Floyd', 'Prim'],
      answer: 1,
      explain: 'OSPF 以自己为根，用 Dijkstra 算法计算最短路径树。',
      syllabusId: 'C-CN-04-16',
    },
    {
      id: 'cn-ospf-routing-q3',
      stem: 'OSPF 划分区域时，所有区域都必须连接的骨干区域是？',
      options: ['Area 0', 'Area 1', 'Area 255', 'Area 100'],
      answer: 0,
      explain: 'OSPF 的骨干区域是 Area 0，其他区域通过区域边界路由器与骨干区域相连。',
      syllabusId: 'C-CN-04-16',
    },
    {
      id: 'cn-ospf-routing-q4',
      stem: 'OSPF 中用于发现和维护邻居的报文是？',
      options: ['Hello 报文', 'DD 报文', 'LSR 报文', 'LSU 报文'],
      answer: 0,
      explain: 'Hello 报文周期性发送，用于发现邻居、维护邻居关系和选举 DR/BDR。',
      syllabusId: 'C-CN-04-16',
    },
  ],
};