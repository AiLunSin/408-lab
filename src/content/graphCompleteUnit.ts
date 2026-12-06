import type { UnitContent } from './types';

const STARTER = `// 完全图的边（弧）数：
// 无向完全图 n 个顶点边数 = n(n-1)/2；有向完全图弧数 = n(n-1)。
// 每个顶点的度（有向时指出度或入度）最大为 n-1。
// 参数：n 为顶点数，directed 表示是否为有向图。
// 返回 [edges, degree]。
function solve(n, directed) {
  // TODO: 区分有向与无向计算边数；每个顶点的度都是 n-1
  return [n * (n - 1), n];
}
`;

export const graphCompleteUnit: UnitContent = {
  id: 'ds-complete-graph',
  title: '图的基本概念与完全图的边数',
  course: '数据结构',
  chapter: '图',
  level: 'basic',
  summary:
    '图由顶点集与边集组成，分有向图与无向图。任意两顶点间都有边的图称为完全图：无向完全图 n 个顶点有 n(n−1)/2 条边，有向完全图有 n(n−1) 条弧。稠密图与稀疏图按边数相对顶点数区分，是选择邻接矩阵或邻接表的依据。',
  syllabus: [
    {
      syllabusId: 'C-DS-06-01',
      text: '图的基本概念：有向/无向、完全图、稠密/稀疏、度、入度/出度、路径、连通、强连通',
    },
  ],
  explain: {
    paragraphs: [
      '图 G = (V, E) 由非空的顶点集合 V 和边集合 E 组成。边有方向的是有向图，边记为 <v, w>（弧），有箭头；边没有方向的是无向图，边记为 (v, w)。若一条边连接的两个顶点相同则称为自环，本单元讨论的完全图不含自环。',
      '完全图是任意两个不同顶点之间都有一条边的图。无向完全图 n 个顶点两两相连，每个顶点与其余 n−1 个顶点各连一条边，而每条边被两端各计一次，所以边数为 n(n−1)/2。',
      '有向完全图要求任意两个顶点之间都有方向相反的两条弧，即每对顶点间有两条弧。共有 n(n−1)/2 对顶点，每对两条弧，因此弧数为 n(n−1)。',
      '顶点的度是与该顶点相关联的边的数目。无向图中所有顶点度数之和等于边数的 2 倍；有向图中每个顶点分为出度（以它为起点的弧数）和入度（以它为终点的弧数），所有顶点出度之和 = 入度之和 = 弧数。完全图中每个顶点的度（或出度、入度）都是 n−1。',
      '按边数的相对多少，图分为稠密图与稀疏图：边数接近完全图的为稠密图，远少于完全图的为稀疏图。这一区分直接影响存储结构的选择——稠密图多用邻接矩阵（空间 O(n²)），稀疏图多用邻接表（空间 O(n+e)）。',
    ],
    points: [
      '无向完全图边数 = n(n−1)/2，每个顶点度 = n−1。',
      '有向完全图弧数 = n(n−1)，每个顶点出度 = 入度 = n−1。',
      '无向图所有顶点度数之和 = 2 × 边数。',
      '有向图出度之和 = 入度之和 = 弧数。',
      '稠密图适合邻接矩阵，稀疏图适合邻接表。',
    ],
  },
  viz: 'array',
  vizData: {
    cells: [5, 0, 10, 4],
    steps: [
      {
        text: '无向完全图，5 个顶点两两相连。',
        cells: [5, 0, 0, 0],
        highlight: [0, 1],
      },
      {
        text: '边数 = 5×4/2 = 10，每个顶点度为 4。',
        cells: [5, 0, 10, 4],
        highlight: [2, 3],
      },
      {
        text: '若改为有向完全图，弧数 = 5×4 = 20。',
        cells: [5, 1, 20, 4],
        highlight: [1, 2],
      },
      {
        text: '有向图中每个顶点出度、入度都各为 4。',
        cells: [5, 1, 20, 4],
        highlight: [3],
      },
    ],
  },
  exercise: {
    kind: 'function',
    id: 'ds-complete-graph-01',
    title: '计算完全图的边数与顶点度',
    statement:
      '实现 solve(n, directed)：n 为顶点数（不含自环），directed 为布尔值表示是否是有向图。返回 [edges, degree]：无向完全图 edges = n(n−1)/2，有向完全图 edges = n(n−1)；degree 为每个顶点的度（有向时为出度或入度），恒为 n−1。',
    entry: 'solve',
    starter: STARTER,
    language: 'js',
    tests: [
      { name: '无向完全图 n=5', args: [5, false], expected: [10, 4] },
      { name: '有向完全图 n=5', args: [5, true], expected: [20, 4] },
      { name: '单顶点无向图', args: [1, false], expected: [0, 0] },
      { name: '单顶点有向图', args: [1, true], expected: [0, 0] },
      { name: '无向完全图 n=4', args: [4, false], expected: [6, 3] },
      { name: '有向完全图 n=4', args: [4, true], expected: [12, 3] },
      { name: '无向完全图 n=10', args: [10, false], expected: [45, 9] },
    ],
    hints: [
      '无向：edges = n × (n − 1) ÷ 2。',
      '有向：edges = n × (n − 1)。',
      '每个顶点的度（出度/入度）都是 n − 1。',
      '返回数组 [edges, degree]。',
    ],
  },
  quiz: [
    {
      id: 'ds-complete-graph-q1',
      stem: '含 6 个顶点的无向完全图共有多少条边？',
      options: ['30', '15', '12', '36'],
      answer: 1,
      explain: '无向完全图边数 = n(n−1)/2 = 6×5/2 = 15。',
      syllabusId: 'C-DS-06-01',
    },
    {
      id: 'ds-complete-graph-q2',
      stem: '含 4 个顶点的有向完全图共有多少条弧？',
      options: ['6', '8', '12', '16'],
      answer: 2,
      explain: '有向完全图弧数 = n(n−1) = 4×3 = 12（每对顶点两条方向相反的弧）。',
      syllabusId: 'C-DS-06-01',
    },
    {
      id: 'ds-complete-graph-q3',
      stem: '关于无向图中顶点度数与边数的关系，正确的是？',
      options: [
        '所有顶点度数之和等于边数',
        '所有顶点度数之和等于边数的 2 倍',
        '边数等于顶点数',
        '每个顶点度数都相等',
      ],
      answer: 1,
      explain: '每条边贡献 2 个度（两端各一），故无向图所有顶点度数之和 = 2 × 边数。',
      syllabusId: 'C-DS-06-01',
    },
  ],
};