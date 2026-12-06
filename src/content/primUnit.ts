import type { UnitContent } from './types';

const STARTER = `// 用 Prim 算法求无向连通网的最小生成树总权值。
// 参数：n 为顶点数，edges 为边数组，每条边 [u, v, w] 表示 u、v 之间权值为 w。
// 返回最小生成树的总权值；图不连通时返回 -1。
// TODO: 维护已选顶点集合与到已选集合的最小距离，每次加入距离最小的未选顶点。
function solve(n, edges) {
  return -1;
}
`;

export const primUnit: UnitContent = {
  id: 'ds-prim-mst',
  title: 'Prim 最小生成树算法',
  course: '数据结构',
  chapter: '图',
  level: 'advanced',
  summary:
    'Prim 算法从任一顶点出发，每次把连接“已选集合”与“未选顶点”的最小权边加入生成树，直到覆盖全部顶点，时间复杂度 O(n²)。',
  syllabus: [
    { syllabusId: 'C-DS-06-09', text: 'Prim 算法：从顶点出发贪心扩展，O(n²)，适合稠密图' },
  ],
  explain: {
    paragraphs: [
      '最小生成树（MST）是连通网中权值之和最小的生成树，包含全部 n 个顶点且恰有 n-1 条边。Prim 算法从任意一个顶点开始，把它加入已选集合。',
      '每轮在“一端已选、一端未选”的边中挑权值最小的一条，把对应的未选顶点加入集合，并把这条边计入生成树；重复 n-1 次即可覆盖所有顶点。',
      '用邻接矩阵和 dist 数组实现时，每轮扫描 dist 找最小值为 O(n)，共 n 轮，因此时间复杂度 O(n²)，适合稠密图。若某轮找不到可加入的顶点，说明图不连通，不存在生成树。',
    ],
    points: [
      '每次选择连接已选集合与未选顶点的最小权边。',
      '生成树恰有 n-1 条边；权值和唯一，但树形可能不唯一。',
      '邻接矩阵实现时间复杂度 O(n²)，适合稠密图。',
      '图不连通时无法得到最小生成树。',
    ],
  },
  viz: 'array',
  vizData: {
    cells: [0, 1, 2, 3],
    steps: [
      { text: '从顶点 0 出发，已选 {0}；候选边中最小的是 (0,1) 权 1。', cells: [0, 1, 2, 3], highlight: [0, 1] },
      { text: '加入顶点 1；候选最小边为 (1,2) 权 2，加入顶点 2。', cells: [0, 1, 2, 3], highlight: [0, 1, 2] },
      { text: '加入顶点 2；候选最小边为 (2,3) 权 3，加入顶点 3，MST 完成。', cells: [0, 1, 2, 3], highlight: [0, 1, 2, 3] },
      { text: '总权值 = 1 + 2 + 3 = 6；共 n-1 = 3 条边。', cells: [0, 1, 2, 3], highlight: [0, 1, 2, 3] },
    ],
  },
  exercise: {
    kind: 'function',
    id: 'ds-prim-mst-01',
    title: '实现 Prim 算法',
    statement:
      '实现 solve(n, edges)：n 为顶点数（编号 0..n-1），edges 为无向边数组，每条边 [u,v,w]。返回最小生成树的总权值；若图不连通则返回 -1。',
    entry: 'solve',
    starter: STARTER,
    language: 'js',
    tests: [
      {
        name: '稠密图取最小生成树',
        args: [4, [[0, 1, 1], [1, 2, 2], [2, 3, 3], [0, 3, 10], [0, 2, 4]]],
        expected: 6,
      },
      { name: '链状图', args: [3, [[0, 1, 5], [1, 2, 7]]], expected: 12 },
      { name: '单顶点', args: [1, []], expected: 0 },
      { name: '不连通', args: [4, [[0, 1, 1], [2, 3, 2]]], expected: -1 },
      { name: '三角形取两条小边', args: [3, [[0, 1, 2], [0, 2, 3], [1, 2, 1]]], expected: 3 },
    ],
    hints: [
      '建邻接矩阵，dist[i] 表示顶点 i 到已选集合的最小边权，初始为 Infinity。',
      '每轮选出未选顶点中 dist 最小者加入集合，累加其 dist。',
      '用新加入的顶点松弛其它未选顶点的 dist；某轮最小值仍为 Infinity 说明图不连通。',
    ],
  },
  quiz: [
    {
      id: 'q1',
      stem: 'Prim 算法每一步选择哪条边加入生成树？',
      options: ['任意一条未处理的边', '连接已选顶点集合与未选顶点的最小权边', '图中权值最大的边', '与起点直接相连的所有边'],
      answer: 1,
      explain: 'Prim 是一种贪心算法，每次跨越“已选/未选”割集选最小权边。',
      syllabusId: 'C-DS-06-09',
    },
    {
      id: 'q2',
      stem: 'Prim 算法更适合哪类图？',
      options: ['稀疏图', '稠密图', '含负权环的有向图', '不连通图'],
      answer: 1,
      explain: '邻接矩阵实现为 O(n²)，与边数无关，因此适合稠密图；稀疏图常用 Kruskal。',
      syllabusId: 'C-DS-06-09',
    },
    {
      id: 'q3',
      stem: '含 n 个顶点的连通图，其生成树的边数是？',
      options: ['n', 'n-1', 'n+1', '2n'],
      answer: 1,
      explain: '生成树包含全部 n 个顶点且无回路，恰有 n-1 条边。',
      syllabusId: 'C-DS-06-09',
    },
  ],
};