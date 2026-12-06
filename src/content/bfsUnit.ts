import type { UnitContent } from './types';

const STARTER = `// 邻接矩阵 adj（n×n，adj[i][j]===1 表示 i 到 j 有边），从 start 出发做 BFS。
// 邻居按编号从小到大访问，返回访问顺序数组（含起点）。
function solve(adj, start) {
  const n = adj.length;
  const visited = new Array(n).fill(false);
  const order = [];
  // TODO: 用队列实现 BFS，标记 visited 防重复
  return order;
}
`;

export const bfsUnit: UnitContent = {
  id: 'ds-graph-bfs',
  title: '图的广度优先遍历（BFS）',
  course: '数据结构',
  chapter: '图',
  level: 'basic',
  summary:
    '广度优先遍历（BFS）从起点出发，借助队列按“由近及远、逐层扩展”的顺序访问顶点，邻接矩阵下复杂度 O(n²)、邻接表下 O(n+e)。',
  syllabus: [{ syllabusId: 'C-DS-06-06', text: '广度优先遍历（BFS）：队列实现、层次扩展、复杂度与生成树' }],
  explain: {
    paragraphs: [
      'BFS 从起点开始，先访问起点并入队；然后不断出队，把其未访问的邻接点依次访问并入队，直到队列为空。',
      'BFS 按层（距离）扩展，先访问离起点近的顶点；用一个 visited 数组避免重复访问。',
      '复杂度：邻接矩阵 O(n²)，邻接表 O(n+e)。BFS 生成树的高度最小（无权图最短路径）。',
    ],
    points: [
      '用队列：起点入队并标记 visited。',
      '出队一个顶点，遍历其未访问邻接点：访问、标记、入队。',
      '层次扩展，先近后远。',
      '邻接矩阵 O(n²)、邻接表 O(n+e)。',
    ],
  },
  viz: 'wip',
  exercise: {
    kind: 'function',
    id: 'ds-graph-bfs-01',
    title: '邻接矩阵上的 BFS',
    statement:
      '给定 n×n 邻接矩阵 adj（adj[i][j]===1 表示顶点 i 到 j 有边）与起点 start，返回广度优先遍历的顶点访问顺序数组（含起点，邻居按编号从小到大访问）。',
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
        expected: [0, 1, 2, 3],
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
      'queue=[start]，visited[start]=true，order.push(start)。',
      'while 队列非空：u=shift()；for j=0..n-1：若 adj[u][j]===1 且 !visited[j]，则访问+标记+入队。',
      '按 j 从小到大遍历即可保证邻居升序访问。',
    ],
  },
  quiz: [
    {
      id: 'q1',
      stem: 'BFS 通常借助哪种数据结构实现？',
      options: ['栈', '队列', '堆', '散列表'],
      answer: 1,
      explain: 'BFS 用队列，按出队顺序逐层扩展；DFS 用栈（或递归）。',
      syllabusId: 'C-DS-06-06',
    },
    {
      id: 'q2',
      stem: '邻接矩阵存储下，BFS 的时间复杂度是？',
      options: ['O(n)', 'O(n²)', 'O(n+e)', 'O(e)'],
      answer: 1,
      explain: '邻接矩阵需检查每个顶点的整行，O(n²)；邻接表为 O(n+e)。',
      syllabusId: 'C-DS-06-06',
    },
  ],
};