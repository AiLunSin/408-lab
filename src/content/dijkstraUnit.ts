import type { UnitContent } from './types';

const STARTER = `// 单源最短路径（Dijkstra）：返回从 src 到各顶点的最短距离，不可达填 -1。
// n 为顶点数，edges[i] = [u, v, w] 表示有向边 u -> v，权值 w >= 0。
function solve(n, edges, src) {
  // TODO: 初始化距离数组，反复选择未确定且距离最小的顶点，松弛它的所有出边
  return new Array(n).fill(-1);
}
`;

export const dijkstraUnit: UnitContent = {
  id: 'ds-dijkstra',
  title: '单源最短路径：Dijkstra 算法',
  course: '数据结构',
  chapter: '图',
  level: 'advanced',
  summary:
    'Dijkstra 用贪心策略求非负权图的单源最短路径：每轮从未确定的顶点中选出距离最小者，确定它的最短距离，再用它松弛所有出边。朴素实现 O(n²)，不适用于含负权边的图。',
  syllabus: [
    {
      syllabusId: 'C-DS-06-11',
      text: '单源最短路径 Dijkstra：贪心+松弛，O(n²)，不适用于负权边',
    },
  ],
  explain: {
    paragraphs: [
      'Dijkstra 解决的是单源最短路径问题：给定源点 src，求它到其余每个顶点的最短距离。算法要求所有边权非负，这是它能“贪心确定”一个顶点的前提。',
      '算法维护 dist 数组：dist[src]=0，其余先记为无穷大；再维护“已确定”集合。' +
      '每轮在未确定的顶点中选择 dist 最小者 u，把 u 标记为已确定，然后遍历 u 的所有出边 (u,v,w)，' +
      '若 dist[u]+w < dist[v] 就更新 dist[v]，这一步称为松弛。',
      '为什么可以确定 u？因为所有边权非负，任何绕经其他未确定顶点的路径都不可能比当前 dist[u] 更短；' +
      '一旦 u 被确定，它的最短距离以后不会再变小。重复 n 轮即可得到全部结果。',
      '实现细节：①用 done 数组标记已确定顶点；②每轮线性扫描找最小 dist，复杂度 O(n²)，适合稠密图；' +
      '③不可达顶点保持无穷大，输出时按题意填 -1；' +
      '④若存在负权边，已确定顶点仍可能被更短路径更新，贪心前提被破坏，应改用 Bellman-Ford 或 Floyd。',
    ],
    points: [
      'Dijkstra 求单源最短路径，要求边权非负。',
      '每轮选未确定顶点中 dist 最小者，标记确定后松弛其出边。',
      '松弛条件：dist[u] + w < dist[v] 时更新 dist[v]。',
      '朴素实现 O(n²)；堆优化可做到 O((n+e)log n)。',
      '负权边会使贪心失效，应改用 Bellman-Ford/Floyd。',
    ],
  },
  viz: 'array',
  vizData: {
    cells: [0, -1, -1, -1],
    steps: [
      {
        text: '示例：4 个顶点，边 0→1(1)、0→2(4)、1→2(2)、2→3(1)。格子为距离，-1 表示无穷。初始 dist=[0,∞,∞,∞]。',
        cells: [0, -1, -1, -1],
        highlight: [0],
      },
      {
        text: '选未确定中距离最小的 0，确定 0；松弛 0→1 得 1，0→2 得 4。dist=[0,1,4,∞]。',
        cells: [0, 1, 4, -1],
        highlight: [0, 1, 2],
      },
      {
        text: '选距离最小的 1，确定 1；松弛 1→2：1+2=3<4，更新 dist[2]=3。dist=[0,1,3,∞]。',
        cells: [0, 1, 3, -1],
        highlight: [1, 2],
      },
      {
        text: '选距离最小的 2，确定 2；松弛 2→3：3+1=4，更新 dist[3]=4。',
        cells: [0, 1, 3, 4],
        highlight: [2, 3],
      },
      {
        text: '最后确定 3，最短距离为 [0,1,3,4]。',
        cells: [0, 1, 3, 4],
        highlight: [0, 1, 2, 3],
      },
    ],
  },
  exercise: {
    kind: 'function',
    id: 'ds-dijkstra-01',
    title: '实现 Dijkstra 求单源最短距离',
    statement:
      '实现 solve(n, edges, src)：n 为顶点数（编号 0..n-1），edges 为有向边数组，' +
      '每个元素是 [u, v, w]（u→v，权值 w 为非负整数），src 为源点。' +
      '返回长度为 n 的数组，第 i 项为 src 到 i 的最短距离；不可达填 -1。允许重复边；src 本身距离为 0。',
    entry: 'solve',
    starter: STARTER,
    language: 'js',
    tests: [
      {
        name: '经典四顶点图',
        args: [
          4,
          [
            [0, 1, 1],
            [0, 2, 4],
            [1, 2, 2],
            [2, 3, 1],
          ],
          0,
        ],
        expected: [0, 1, 3, 4],
      },
      {
        name: '链式图',
        args: [
          3,
          [
            [0, 1, 5],
            [1, 2, 2],
          ],
          0,
        ],
        expected: [0, 5, 7],
      },
      {
        name: '存在不可达顶点',
        args: [
          3,
          [[0, 1, 1]],
          0,
        ],
        expected: [0, 1, -1],
      },
      {
        name: '源点不是 0',
        args: [
          3,
          [
            [0, 1, 2],
            [1, 2, 3],
          ],
          1,
        ],
        expected: [-1, 0, 3],
      },
      {
        name: '单顶点',
        args: [1, [], 0],
        expected: [0],
      },
      {
        name: '绕行更短',
        args: [
          4,
          [
            [0, 1, 10],
            [0, 2, 1],
            [2, 1, 1],
          ],
          0,
        ],
        expected: [0, 2, 1, -1],
      },
    ],
    hints: [
      '建邻接表 g，dist 初始化为 Infinity，dist[src]=0，done 全部为 false。',
      '每轮扫描所有未确定顶点，选出 dist 最小的 u；若找不到（剩余都不可达）就结束。',
      '确定 u 后遍历 g[u] 中的每条边 [v,w]，若 dist[u]+w < dist[v] 就更新 dist[v]。',
      '最后把 Infinity 映射为 -1；不要用 0 表示不可达，否则会与真实距离 0 混淆。',
    ],
  },
  quiz: [
    {
      id: 'q1',
      stem: 'Dijkstra 算法每轮从哪个集合中选取顶点进行确定？',
      options: ['所有顶点中编号最小者', '尚未确定且当前距离最小的顶点', '出度最大的顶点', '刚刚被松弛过的顶点'],
      answer: 1,
      explain: 'Dijkstra 的贪心选择是：在尚未确定的顶点中，取当前 dist 最小者并确定其最短距离。',
      syllabusId: 'C-DS-06-11',
    },
    {
      id: 'q2',
      stem: 'Dijkstra 不能直接处理负权边的主要原因是？',
      options: [
        '负权边会让邻接表失效',
        '已确定的顶点仍可能通过负权边获得更短路径，贪心前提被破坏',
        '负权边一定构成环',
        '负权边无法存入数组',
      ],
      answer: 1,
      explain:
        'Dijkstra 假定边权非负，因此已确定顶点的距离不会再变小；负权边可能让后来发现的路径更短，使该假设失效。',
      syllabusId: 'C-DS-06-11',
    },
    {
      id: 'q3',
      stem: '朴素 Dijkstra（邻接矩阵 + 线性扫描）的时间复杂度是？',
      options: ['O(n)', 'O(n log n)', 'O(n²)', 'O(n³)'],
      answer: 2,
      explain: '每轮线性扫描 n 个顶点找最小值，共 n 轮，因此为 O(n²)；适合稠密图。',
      syllabusId: 'C-DS-06-11',
    },
  ],
};