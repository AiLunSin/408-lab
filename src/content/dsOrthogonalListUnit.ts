import type { UnitContent } from './types';

const STARTER = `// 十字链表（有向图）：
// 顶点结点同时保存 firstOut（出边表头）与 firstIn（入边表头），
// 每条弧结点同时挂在“同尾链”和“同头链”上。
// 给定顶点数 n 与弧数组 edges（每项 [u, v] 表示 u -> v），
// 返回长度为 n 的数组：第 i 项为 [i 的出边终点表, i 的入边起点表]，
// 表内元素按 edges 的出现顺序排列。
function solve(n, edges) {
  // TODO: 遍历 edges，把终点追加到 u 的出边表，把起点追加到 v 的入边表
  return [];
}
`;

export const dsOrthogonalListUnit: UnitContent = {
  id: 'ds-orthogonal-list',
  title: '十字链表：有向图的链式存储',
  course: '数据结构',
  chapter: '图',
  level: 'advanced',
  summary:
    '十字链表是有向图的一种链式存储结构：每个顶点结点同时设置 firstOut 与 firstIn 两个链域，分别指向以该顶点为尾的出边表和以该顶点为头的入边表；每条弧结点同时挂在“同尾链”和“同头链”上。它把邻接表与逆邻接表合并到一套结构中，求顶点的出度和入度都很方便。',
  syllabus: [
    {
      syllabusId: 'C-DS-06-04',
      text: '十字链表：有向图的链式存储，同时保留出边与入边',
    },
  ],
  explain: {
    paragraphs: [
      '用邻接表存有向图时，每个顶点只保留出边表，求某顶点的出度很容易，但求入度必须扫描全部顶点。十字链表在顶点结点中再加一个 firstIn 链域，使每个顶点同时拥有出边表和入边表，从而兼顾出度与入度的查询。',
      '十字链表的顶点结点一般包含三个域：data（顶点信息）、firstIn（指向第一条以该顶点为头的入弧）、firstOut（指向第一条以该顶点为尾的出弧）。弧结点包含 tailvex（弧尾顶点下标）、headvex（弧头顶点下标）、hlink（指向下一条同头弧）、tlink（指向下一条同尾弧）四个域。',
      '每插入一条弧 u→v，需要把它同时接入两条链：按弧尾 u 挂到 u 的出边链（通过 tlink 串联），按弧头 v 挂到 v 的入边链（通过 hlink 串联）。因此弧结点只保存一份，却同时属于“同尾链”和“同头链”，这是十字链表最核心的设计。',
      '由于同时保留出边与入边，十字链表可以快速求有向图中任意顶点的出度和入度，也便于删除以某顶点为头或为尾的弧。它适合存储稀疏有向图；对无向图则通常使用邻接多重表。',
      '408 常考十字链表的结构定义、顶点结点与弧结点的域含义，以及“为什么十字链表求入度比邻接表方便”。注意十字链表只针对有向图，且弧结点只存一份，不是把邻接表和逆邻接表各存一遍。',
    ],
    points: [
      '十字链表用于有向图，顶点结点含 data、firstIn、firstOut 三个域。',
      '弧结点含 tailvex、headvex、hlink（同头链）、tlink（同尾链）四个域。',
      '一条弧同时挂在同尾链与同头链上，只保存一份。',
      '出边表沿 firstOut 与 tlink 遍历，入边表沿 firstIn 与 hlink 遍历。',
      '优势：求入度、出度都方便；邻接表求入度需扫描全表。',
    ],
  },
  viz: 'array',
  vizData: {
    cells: [0, 1, 2],
    steps: [
      {
        text: '顶点 0、1、2 各自建立 firstOut 与 firstIn，初始都为空。',
        cells: [0, 1, 2],
        highlight: [],
      },
      {
        text: '加入弧 0→1：挂到 0 的出边链，同时挂到 1 的入边链。',
        cells: [0, 1, 2],
        highlight: [0, 1],
      },
      {
        text: '加入弧 1→2：1 的出边链新增 2，2 的入边链新增 1。',
        cells: [0, 1, 2],
        highlight: [1, 2],
      },
      {
        text: '加入弧 0→2：0 的出边链为 1→2，2 的入边链变为 1→0。',
        cells: [0, 1, 2],
        highlight: [0, 2],
      },
      {
        text: '结果：顶点 0 出边到 1、2；顶点 2 入边来自 1、0，出入边可同时查询。',
        cells: [0, 1, 2],
        highlight: [0, 1, 2],
      },
    ],
  },
  exercise: {
    kind: 'function',
    id: 'ds-orthogonal-list-01',
    title: '按十字链表思路同时统计出边与入边',
    statement:
      '实现 solve(n, edges)，n 为有向图顶点数，edges 为弧数组，每项 [u, v] 表示一条 u→v 的弧。' +
      '请按十字链表的结构返回长度为 n 的数组，第 i 项为 [i 的出边终点表, i 的入边起点表]：' +
      '出边终点表按 edges 中出现顺序记录所有以 i 为弧尾的终点，入边起点表按 edges 中出现顺序记录所有以 i 为弧头的起点。' +
      '允许自环与重复弧，重复的弧应重复记录。' +
      '例如 n=3、edges=[[0,1],[1,2],[0,2]] 时返回 [[[1,2],[]],[[2],[0]],[[],[1,0]]]。',
    entry: 'solve',
    starter: STARTER,
    language: 'js',
    tests: [
      {
        name: '三条弧的三角结构',
        args: [3, [[0, 1], [1, 2], [0, 2]]],
        expected: [[[1, 2], []], [[2], [0]], [[], [1, 0]]],
      },
      { name: '只有一个孤立顶点', args: [1, []], expected: [[[], []]] },
      { name: '三个顶点的空图', args: [3, []], expected: [[[], []], [[], []], [[], []]] },
      {
        name: '含自环与反向弧',
        args: [4, [[0, 0], [0, 1], [1, 0], [2, 3]]],
        expected: [[[0, 1], [0, 1]], [[0], [0]], [[3], []], [[], [2]]],
      },
      {
        name: '重复弧应重复记录',
        args: [2, [[0, 1], [0, 1], [1, 0]]],
        expected: [[[1, 1], [1]], [[0], [0, 0]]],
      },
      {
        name: '零散弧的顺序保持',
        args: [5, [[0, 2], [4, 1], [2, 3], [1, 2], [3, 4], [2, 0]]],
        expected: [[[2], [2]], [[2], [4]], [[3, 0], [0, 1]], [[4], [2]], [[1], [3]]],
      },
      { name: '单顶点自环', args: [1, [[0, 0]]], expected: [[[0], [0]]] },
      {
        name: '只有反向弧',
        args: [2, [[1, 0]]],
        expected: [[[], [1]], [[0], []]],
      },
    ],
    hints: [
      '为每个顶点准备两个空数组：out[i] 存出边终点，in[i] 存入边起点。',
      '遍历 edges 中的每条 [u, v]：out[u].push(v)，in[v].push(u)。',
      '按 edges 原顺序 push，即可保证表内顺序与弧的插入顺序一致。',
      '返回 Array.from({ length: n }, (_, i) => [out[i], in[i]])。',
    ],
  },
  quiz: [
    {
      id: 'ds-orthogonal-list-q1',
      stem: '十字链表最适合用来存储哪种结构？',
      options: ['无向图', '有向图', '完全二叉树', '顺序表'],
      answer: 1,
      explain: '十字链表通过顶点结点的 firstIn/firstOut 同时维护入边与出边，专门用于有向图的链式存储。',
      syllabusId: 'C-DS-06-04',
    },
    {
      id: 'ds-orthogonal-list-q2',
      stem: '十字链表的弧结点中，hlink 与 tlink 分别指向？',
      options: [
        '下一条同头弧、下一条同尾弧',
        '下一条同尾弧、下一条同头弧',
        '入边表头、出边表头',
        '前驱顶点、后继顶点',
      ],
      answer: 0,
      explain: 'hlink 连接同头弧（弧头相同），tlink 连接同尾弧（弧尾相同）；顶点结点才保存 firstIn/firstOut。',
      syllabusId: 'C-DS-06-04',
    },
    {
      id: 'ds-orthogonal-list-q3',
      stem: '与邻接表相比，十字链表的主要优势是？',
      options: [
        '节省一半存储空间',
        '可以存储无向图',
        '求入度和出度都方便',
        '自动对顶点排序',
      ],
      answer: 2,
      explain: '邻接表只有出边表，求入度需扫描全部顶点；十字链表同时保留出边与入边，求入度、出度都方便。',
      syllabusId: 'C-DS-06-04',
    },
  ],
};