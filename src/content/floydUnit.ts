import type { UnitContent } from './types';

const STARTER = `// Floyd-Warshall：计算任意两点间的最短路径长度。
// 参数：n 为顶点数；edges 为有向边数组，每项 [u, v, w]（u→v 权值 w）。
// 返回 n×n 距离矩阵，dist[i][j] 表示 i 到 j 的最短距离；不可达记为 -1，自身为 0。
// 要求允许通过中间顶点中转，权值可能为负（但不含负环）。
function solve(n, edges) {
  const dist = Array.from({ length: n }, (_, i) =>
    Array.from({ length: n }, (_, j) => (i === j ? 0 : -1))
  );
  for (const [u, v, w] of edges) {
    if (dist[u][v] === -1 || w < dist[u][v]) dist[u][v] = w;
  }
  // TODO: 依次以每个顶点 k 作为中转点，更新所有 dist[i][j]
  return dist;
}
`;

export const floydUnit: UnitContent = {
  id: 'ds-floyd',
  title: 'Floyd 多源最短路径',
  course: '数据结构',
  chapter: '图',
  level: 'advanced',
  summary:
    'Floyd-Warshall 用动态规划求任意两点间最短路径：以每个顶点 k 作为中转点，比较 dist[i][j] 与 dist[i][k]+dist[k][j] 并取较小值，时间复杂度 O(n³)，可处理负权（不能有负环）。',
  syllabus: [{ syllabusId: 'C-DS-06-12', text: '多源最短路径 Floyd' }],
  explain: {
    paragraphs: [
      'Floyd 算法解决“多源最短路径”：一次性求出图中任意两个顶点之间的最短距离，而 Dijkstra 一次只能求单源。它适用于有向图、无向图，也允许负权边（只要没有负权回路）。',
      '核心是动态规划。设 dist[i][j] 为当前允许经过的中间点集合下的最短距离。初始时只允许直达边，所以 dist[i][j] 就是边权，dist[i][i]=0，无边为无穷。',
      '随后依次把顶点 k 加入“允许中转”的集合：如果 dist[i][k] 与 dist[k][j] 都可达，就尝试用 dist[i][k]+dist[k][j] 更新 dist[i][j]。三重循环结束后，dist 就是全源最短距离。',
      '三重循环的顺序必须是 k 在最外层、i 和 j 在内层。因为 k 表示“阶段”，每一轮只允许使用编号不超过 k 的顶点作为中转；把 k 放到内层会破坏阶段依赖，结果可能错误。',
      '不能用 -1 直接参与加法。本题用 -1 表示不可达，更新前必须判断 dist[i][k] 与 dist[k][j] 都不是 -1，否则“无穷加正数”会被误算成有限值。',
    ],
    points: [
      'Floyd 求全源最短路径，时间复杂度 O(n³)，空间 O(n²)。',
      '状态转移：dist[i][j] = min(dist[i][j], dist[i][k]+dist[k][j])。',
      '最外层循环必须是中间点 k，i、j 在内层。',
      '可处理负权边，但不能有负权回路；不可达要单独判断。',
    ],
  },
  viz: 'array',
  vizData: {
    cells: [0, 4, 1, 5],
    steps: [
      { text: '初始只允许直达边：0 到 0/1/2/3 的距离为 0、4、1、5。', cells: [0, 4, 1, 5], highlight: [0] },
      { text: '以 2 为中转：0→2→1 = 1+2 = 3，比直达的 4 更短，更新为 3。', cells: [0, 3, 1, 5], highlight: [1] },
      { text: '以 1 为中转：0→1→3 = 3+1 = 4，比直达的 5 更短，更新为 4。', cells: [0, 3, 1, 4], highlight: [3] },
      { text: '所有中转点尝试完毕，得到 0 到各点的最终最短距离 [0,3,1,4]。', cells: [0, 3, 1, 4], highlight: [0, 1, 2, 3] },
    ],
  },
  exercise: {
    kind: 'function',
    id: 'ds-floyd-01',
    title: '实现 Floyd 全源最短路',
    statement:
      '实现 solve(n, edges)：n 为顶点数（0~n-1 编号）；edges 为有向边数组，每项 [u, v, w]。返回 n×n 距离矩阵，dist[i][j] 为 i 到 j 的最短距离；不可达返回 -1，自身为 0。允许经过中间顶点中转，权值可能为负，但保证无负环。',
    entry: 'solve',
    starter: STARTER,
    language: 'js',
    tests: [
      {
        name: '三角形更短的绕行',
        args: [3, [[0, 1, 1], [1, 2, 2], [0, 2, 5]]],
        expected: [[0, 1, 3], [-1, 0, 2], [-1, -1, 0]],
      },
      {
        name: '四点有向图多轮中转',
        args: [4, [[0, 1, 4], [0, 2, 1], [2, 1, 2], [1, 3, 1], [2, 3, 5]]],
        expected: [[0, 3, 1, 4], [-1, 0, -1, 1], [-1, 2, 0, 3], [-1, -1, -1, 0]],
      },
      { name: '两点无连通边', args: [2, []], expected: [[0, -1], [-1, 0]] },
      {
        name: '负权边正确更新',
        args: [3, [[0, 1, 2], [0, 2, 5], [1, 2, -4]]],
        expected: [[0, 2, -2], [-1, 0, -4], [-1, -1, 0]],
      },
    ],
    hints: [
      '初始化：i===j 为 0，其余为 -1；多条边取最小权值。',
      '三重循环 k 在最外层，i、j 在内层。',
      '更新前先判断 dist[i][k] !== -1 且 dist[k][j] !== -1，否则跳过。',
      '若 dist[i][j] === -1 或候选值更小，就更新 dist[i][j]。',
    ],
  },
  quiz: [
    {
      id: 'q1',
      stem: 'Floyd 算法三重循环中，必须放在最外层的是？',
      options: ['起点 i', '终点 j', '中间点 k', '三者顺序任意'],
      answer: 2,
      explain: 'k 表示动态规划的阶段（允许使用的中转点集合），必须在最外层；i、j 可在内层任意顺序。',
      syllabusId: 'C-DS-06-12',
    },
    {
      id: 'q2',
      stem: 'Floyd 算法的时间复杂度是？',
      options: ['O(n)', 'O(n²)', 'O(n³)', 'O(n log n)'],
      answer: 2,
      explain: '三重循环各遍历 n 个顶点，总时间 O(n³)；空间为距离矩阵 O(n²)。',
      syllabusId: 'C-DS-06-12',
    },
    {
      id: 'q3',
      stem: '关于 Floyd 算法处理负权，下列说法正确的是？',
      options: ['不能处理任何负权边', '可以处理负权边，但不能有负权回路', '只能处理负权无向图', '有负权边时复杂度会升高到 O(2ⁿ)'],
      answer: 1,
      explain: 'Floyd 通过反复中转松弛，负权边本身可以处理；若存在负权回路，最短路径无定义，结果无意义。',
      syllabusId: 'C-DS-06-12',
    },
  ],
};