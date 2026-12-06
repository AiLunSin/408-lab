import type { UnitContent } from './types';

const STARTER = `// n：元素个数；edges：无向边 [a, b] 的数组。
// 返回无向图的连通分量个数。
function solve(n, edges) {
  // TODO: 用并查集合并每条边的两个端点，统计根不同的集合数
  return 0;
}
`;

export const dsUnionFindUnit: UnitContent = {
  id: 'ds-union-find',
  title: '并查集：Find、Union 与连通分量',
  course: '数据结构',
  chapter: '树与二叉树',
  level: 'advanced',
  summary:
    '并查集（Union-Find）用双亲表示法维护一组不相交集合，支持 Find（查代表元）和 Union（合并两个集合）。初始 n 个元素各自成集合，每成功合并两个不同集合，连通分量数就减 1，因此求出连通分量数只需执行 n 次初始化、对每条边做 Union 并计数。',
  syllabus: [
    {
      syllabusId: 'C-DS-05-18',
      text: '并查集：双亲表示法、Find/Union、路径压缩与按秩合并',
    },
  ],
  explain: {
    paragraphs: [
      '并查集是一种用于处理「不相交集合」的抽象数据结构，典型操作只有两个：Find(x) 查找元素 x 所在集合的代表元（根），Union(a, b) 把 a、b 所在的两个集合合并成一个。它常用双亲表示法实现：用数组 parent[i] 记录 i 的双亲，根结点的 parent 指向自己。',
      'Find 从结点出发沿 parent 指针一路向上走到根；Union 先分别 Find 两个元素的根，若根相同说明本来就在同一集合，无需合并，否则把其中一个根挂到另一个根下。初始时每个元素 parent[i]=i，各自构成一个集合。',
      '朴素实现的树可能退化成链，单次 Find 最坏 O(n)。两种经典优化：路径压缩在 Find 时把沿途结点的 parent 直接改成根，使后续查询接近常数；按秩（或按大小）合并在 Union 时把较矮的树挂到较高的树下，控制树高。两者结合后单次操作摊还复杂度为 O(α(n))，α 为反阿克曼函数，可视作常数。',
      '并查集最重要的应用是统计连通分量：初始连通分量数为 n，每成功合并两个不同集合就减 1，最终剩下的个数即连通分量数。它还用于 Kruskal 最小生成树判环、等价类划分、网络连通性判定等场景。',
    ],
    points: [
      '并查集用双亲表示法：parent[i] 指向双亲，根满足 parent[root]=root。',
      'Find 沿 parent 指针找根；Union 先找两个根，根不同才合并。',
      '初始 n 个元素各自成集合，成功合并一次，连通分量数减 1。',
      '路径压缩降低树高，按秩/按大小合并控制树高，摊还复杂度近 O(1)。',
      '并查集常用于连通分量统计、Kruskal 判环、等价类划分。',
    ],
  },
  viz: 'array',
  vizData: {
    cells: [0, 1, 2, 3, 4],
    steps: [
      {
        text: '初始：parent = [0,1,2,3,4]，每个元素各自成集合，连通分量数 = 5。',
        cells: [0, 1, 2, 3, 4],
        highlight: [0],
      },
      {
        text: 'Union(0,1)：根 0 与根 1 不同，把 1 挂到 0 下，parent = [0,0,2,3,4]，分量数减为 4。',
        cells: [0, 0, 2, 3, 4],
        highlight: [0, 1],
      },
      {
        text: 'Union(1,2)：1 的根是 0，2 的根是 2，把 2 挂到 0 下，parent = [0,0,0,3,4]，分量数为 3。',
        cells: [0, 0, 0, 3, 4],
        highlight: [0, 2],
      },
      {
        text: 'Union(3,4)：把 4 挂到 3 下，parent = [0,0,0,3,3]，分量数为 2。',
        cells: [0, 0, 0, 3, 3],
        highlight: [3, 4],
      },
      {
        text: 'Find(2)：沿 parent 找到根 0，路径压缩可把 2 直接指向 0。',
        cells: [0, 0, 0, 3, 3],
        highlight: [2],
      },
    ],
  },
  exercise: {
    kind: 'function',
    id: 'ds-union-find-01',
    title: '用并查集统计连通分量数',
    statement:
      '实现 solve(n, edges)。n 是结点个数（编号 0 到 n-1），edges 是无向边 [a, b] 的数组。请用并查集把每条边两端的结点合并，返回最终的连通分量个数。自环、重复边不应重复计数；空边集时每个结点各自独立，返回 n。',
    entry: 'solve',
    starter: STARTER,
    language: 'js',
    tests: [
      {
        name: '两个连通分量',
        args: [5, [
          [0, 1],
          [1, 2],
          [3, 4],
        ]],
        expected: 2,
      },
      {
        name: '没有边时各自独立',
        args: [5, []],
        expected: 5,
      },
      {
        name: '单结点',
        args: [1, []],
        expected: 1,
      },
      {
        name: '三个独立对',
        args: [6, [
          [0, 1],
          [2, 3],
          [4, 5],
        ]],
        expected: 3,
      },
      {
        name: '一条链全部连通',
        args: [4, [
          [0, 1],
          [1, 2],
          [2, 3],
        ]],
        expected: 1,
      },
      {
        name: '重复边不重复计数',
        args: [5, [
          [0, 1],
          [1, 0],
        ]],
        expected: 4,
      },
      {
        name: '自环不合并集合',
        args: [5, [[0, 0]]],
        expected: 5,
      },
      {
        name: '多块与重复边混合',
        args: [10, [
          [0, 1],
          [2, 3],
          [1, 2],
          [4, 5],
          [6, 7],
          [5, 6],
          [8, 9],
        ]],
        expected: 3,
      },
      {
        name: '存在环仍然只有一个分量',
        args: [3, [
          [0, 1],
          [1, 2],
          [0, 2],
        ]],
        expected: 1,
      },
    ],
    hints: [
      '初始化 parent[i] = i，连通分量数 count = n。',
      'Find 要一直沿 parent 走到 parent[x] === x 的根。',
      'Union 前先比较两个根，根不同才合并，并让 count 减 1。',
    ],
  },
  quiz: [
    {
      id: 'ds-union-find-q1',
      stem: '并查集中 Find 操作的作用是？',
      options: [
        '查找元素所在集合的代表元（根）',
        '合并两个集合',
        '统计集合内元素个数',
        '对集合内元素排序',
      ],
      answer: 0,
      explain:
        'Find(x) 沿双亲指针一路向上，返回 x 所在集合的根；Union 才负责合并两个集合。',
      syllabusId: 'C-DS-05-18',
    },
    {
      id: 'ds-union-find-q2',
      stem: '路径压缩的主要目的是？',
      options: [
        '降低树高，使后续 Find 接近常数时间',
        '保证集合内元素有序',
        '减少元素的存储空间',
        '支持按值删除任意元素',
      ],
      answer: 0,
      explain:
        '路径压缩在 Find 时把沿途结点直接挂到根下，显著降低树高，使后续查询的摊还代价接近 O(1)。',
      syllabusId: 'C-DS-05-18',
    },
    {
      id: 'ds-union-find-q3',
      stem: 'n 个元素初始各自成集合，成功执行 k 次「合并了两个不同集合」的 Union 后，连通分量数是？',
      options: ['n - k', 'n + k', 'k', 'n × k'],
      answer: 0,
      explain:
        '初始有 n 个集合，每次成功合并两个不同集合会使集合总数减少 1，因此执行 k 次后剩下 n - k 个。',
      syllabusId: 'C-DS-05-18',
    },
  ],
};