import type { UnitContent } from './types';

const STARTER = `// Kruskal 最小生成树：n 个顶点编号 0..n-1，edges 为 [u, v, w] 的无向带权边数组。
// 返回最小生成树的权值和；若图不连通（选不够 n-1 条边），返回 -1。
function solve(n, edges) {
  // TODO: 按边权升序排序，用并查集判环，依次选边，累计权值
  return -1;
}
`;

export const kruskalUnit: UnitContent = {
  id: 'ds-kruskal',
  title: '最小生成树：Kruskal 算法',
  course: '数据结构',
  chapter: '图',
  level: 'basic',
  summary:
    'Kruskal 算法按边权从小到大排序，依次考察每条边，用并查集判断两端点是否已连通：不连通就选入生成树并合并集合，否则跳过（避免成环）。选够 n-1 条边即得最小生成树，复杂度 O(e log e)，适合稀疏图。',
  syllabus: [
    { syllabusId: 'C-DS-06-10', text: 'Kruskal 算法：按权排序选边+并查集判环，O(e log e)，适合稀疏图' },
  ],
  explain: {
    paragraphs: [
      'Kruskal 是一种全局贪心算法：先把所有边按权值从小到大排序，再依次考察每条边。若这条边的两个端点当前属于不同的连通分量（用并查集 find 判断），就把它加入最小生成树，并 union 合并这两个分量；若两端已属于同一分量，说明加入会形成环，直接跳过。',
      '当已选边数达到 n-1 时，最小生成树构造完成，可以提前结束。若把所有边都考察完仍不足 n-1 条，说明原图不连通，不存在生成树，此时按题意返回 -1。',
      '复杂度主要来自对边排序 O(e log e)，并查集的查找/合并近似 O(1)（配合路径压缩）。因此 Kruskal 适合边较少的稀疏图；而 Prim 是 O(n²)、从顶点扩展，更适合稠密图。',
      '注意：最小生成树的权值唯一，但具体形态可能不唯一（同等权值的边可互换）；MST 也不等于最短路径树，二者目标不同。',
    ],
    points: [
      '边按权值升序排序，依次考察。',
      '并查集判环：两端已同集合则跳过该边。',
      '选够 n-1 条边即停止；不足则图不连通 -> 返回 -1。',
      'O(e log e)，适合稀疏图；MST 权值唯一、形态可能不唯一。',
      '常与并查集（路径压缩、按秩合并）联合命题。',
    ],
  },
  viz: 'array',
  vizData: {
    cells: [1, 2, 3, 4, 5],
    steps: [
      {
        text: '5 条边按权升序：1(0-1)、2(1-2)、3(2-3)、4(0-2)、5(1-3)。考察权 1 的边 0-1：两端不连通，选入。',
        cells: [1, 2, 3, 4, 5],
        highlight: [0],
      },
      {
        text: '考察权 2 的边 1-2：1 与 2 不连通，选入（此时 0-1-2 合并为一个分量）。',
        cells: [1, 2, 3, 4, 5],
        highlight: [0, 1],
      },
      {
        text: '考察权 3 的边 2-3：2 与 3 不连通，选入。已选 3=n-1 条边，MST 完成，权值和=1+2+3=6。',
        cells: [1, 2, 3, 4, 5],
        highlight: [0, 1, 2],
      },
    ],
  },
  exercise: {
    kind: 'function',
    id: 'ds-kruskal-01',
    title: '实现 Kruskal 求最小生成树权值',
    statement:
      '给定顶点数 n（顶点编号 0..n-1）与无向带权边数组 edges（每个元素为 [u, v, w]），' +
      '用 Kruskal 算法求最小生成树的权值和。规则：按边权升序排序，用并查集判断两端是否连通，' +
      '不连通则选入并合并，选够 n-1 条边即完成；若图不连通（无法选够 n-1 条边）返回 -1。',
    entry: 'solve',
    starter: STARTER,
    language: 'js',
    tests: [
      {
        name: '经典 4 顶点图',
        args: [
          4,
          [
            [0, 1, 1],
            [0, 2, 4],
            [1, 2, 2],
            [1, 3, 5],
            [2, 3, 3],
          ],
        ],
        expected: 6,
      },
      { name: '单顶点无边', args: [1, []], expected: 0 },
      { name: '不连通（孤立边不足）', args: [3, [[0, 1, 5]]], expected: -1 },
      {
        name: '等权三角形',
        args: [
          3,
          [
            [0, 1, 1],
            [1, 2, 1],
            [0, 2, 1],
          ],
        ],
        expected: 2,
      },
      {
        name: '两段断开',
        args: [
          4,
          [
            [0, 1, 2],
            [2, 3, 3],
          ],
        ],
        expected: -1,
      },
      {
        name: '链式三顶点',
        args: [
          3,
          [
            [0, 1, 10],
            [1, 2, 10],
          ],
        ],
        expected: 20,
      },
    ],
    hints: [
      '用 parent 数组实现并查集，find 带路径压缩。',
      '把 edges 复制后按第 3 个元素（权值 w）升序排序。',
      '遍历每条边：若 find(u) !== find(v)，则 union 并累加 w、计数 +1；计数达到 n-1 立即 break。',
      '结束后判断计数是否等于 n-1：等于则返回累计权值，否则返回 -1（图不连通）。',
    ],
  },
  quiz: [
    {
      id: 'q1',
      stem: 'Kruskal 算法判断某条边是否会形成环，主要借助？',
      options: ['栈', '并查集', '优先队列', '邻接矩阵'],
      answer: 1,
      explain: '用并查集 find 判断边的两端是否已属同一连通分量，同集合则加入会成环。',
      syllabusId: 'C-DS-06-10',
    },
    {
      id: 'q2',
      stem: 'Kruskal 算法的时间复杂度主要取决于？',
      options: ['O(n²) 的顶点扫描', 'O(e log e) 的边排序', 'O(n) 的队列操作', 'O(log n) 的折半查找'],
      answer: 1,
      explain: 'Kruskal 需对全部边排序，O(e log e)；并查集操作近似 O(1)。',
      syllabusId: 'C-DS-06-10',
    },
    {
      id: 'q3',
      stem: '相较于 Prim 算法，Kruskal 更适合哪类图？',
      options: ['稠密图', '稀疏图', '有向图', '带负权图'],
      answer: 1,
      explain: 'Kruskal 复杂度 O(e log e) 与边数相关，适合边少的稀疏图；Prim O(n²) 适合稠密图。',
      syllabusId: 'C-DS-06-10',
    },
  ],
};