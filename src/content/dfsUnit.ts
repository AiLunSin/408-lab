import type { UnitContent } from './types';

const STARTER = `// 邻接矩阵 adj（n×n），从 start 出发做深度优先遍历（DFS）。
// 邻居按编号从小到大访问，返回访问顺序数组（含起点）。
function solve(adj, start) {
  const n = adj.length;
  const visited = new Array(n).fill(false);
  const order = [];
  // TODO: 递归或显式栈实现 DFS
  return order;
}
`;

export const dfsUnit: UnitContent = {
  id: 'ds-graph-dfs',
  title: '图的深度优先遍历（DFS）',
  course: '数据结构',
  chapter: '图',
  level: 'basic',
  summary:
    '深度优先遍历（DFS）从起点出发，沿一条路径尽可能深入，无法前进时回退，再探索其他分支；可用递归或显式栈实现，邻接矩阵下 O(n²)、邻接表下 O(n+e)。',
  syllabus: [{ syllabusId: 'C-DS-06-07', text: '深度优先遍历（DFS）：递归/栈实现、复杂度与生成森林' }],
  explain: {
    paragraphs: [
      'DFS 从起点开始访问，然后递归地访问其第一个未访问邻接点，沿路径一直深入；无未访问邻接点时回退（回溯），再探索下一条分支。',
      '用 visited 数组标记已访问顶点防重复；递归实现最直观，非递归用栈模拟。',
      '复杂度：邻接矩阵 O(n²)，邻接表 O(n+e)。非连通图会产生生成森林。',
    ],
    points: [
      '沿路径尽可能深入，走不通则回退。',
      'visited 防重复；递归或栈实现。',
      '邻接矩阵 O(n²)、邻接表 O(n+e)。',
      '非连通图 -> 生成森林；递归过深可能栈溢出。',
    ],
  },
  viz: 'wip',
  exercise: {
    kind: 'function',
    id: 'ds-graph-dfs-01',
    title: '邻接矩阵上的 DFS',
    statement:
      '给定 n×n 邻接矩阵 adj 与起点 start，返回深度优先遍历的顶点访问顺序数组（含起点，邻居按编号从小到大访问）。',
    entry: 'solve',
    starter: STARTER,
    language: 'js',
    tests: [
      {
        name: '连通图从 0 出发',
        args: [
          [
            [0, 1, 1, 0],
            [1, 0, 0, 1],
            [1, 0, 0, 0],
            [0, 1, 0, 0],
          ],
          0,
        ],
        expected: [0, 1, 3, 2],
      },
      {
        name: '从 3 出发',
        args: [
          [
            [0, 1, 1, 0],
            [1, 0, 0, 1],
            [1, 0, 0, 0],
            [0, 1, 0, 0],
          ],
          3,
        ],
        expected: [3, 1, 0, 2],
      },
      { name: '单结点', args: [[[0]], 0], expected: [0] },
    ],
    hints: [
      'dfs(u)：标记 visited[u]=true，order.push(u)。',
      '遍历 j=0..n-1：若 adj[u][j]===1 且 !visited[j]，则 dfs(j)。',
      '从 dfs(start) 开始；按 j 升序保证邻居升序。',
    ],
  },
  quiz: [
    {
      id: 'q1',
      stem: 'DFS 的遍历特点是？',
      options: ['按层扩展', '尽可能深入，走不通回退', '总访问最近顶点', '随机访问'],
      answer: 1,
      explain: 'DFS 沿路径深入，无法前进时回退回溯。',
      syllabusId: 'C-DS-06-07',
    },
    {
      id: 'q2',
      stem: '邻接矩阵存储下，DFS 的时间复杂度是？',
      options: ['O(n)', 'O(n²)', 'O(n+e)', 'O(e)'],
      answer: 1,
      explain: '邻接矩阵需检查每个顶点整行，O(n²)。',
      syllabusId: 'C-DS-06-07',
    },
  ],
};