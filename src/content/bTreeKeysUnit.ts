import type { UnitContent } from './types';

const STARTER = `// m 阶 B 树：每个结点关键字个数有上下界。
// m：B 树的阶；n：待检查结点的关键字个数；isRoot：是否根结点。
// 返回 true 表示关键字个数合法。
// 上限：m - 1；根结点下限：1；非根结点下限：ceil(m / 2) - 1。
function solve(m, n, isRoot) {
  // TODO: 先求下限 min，再判断 n 是否落在 [min, m - 1] 之间
  return false;
}
`;

export const bTreeKeysUnit: UnitContent = {
  id: 'ds-b-tree-keys',
  title: 'B 树结点的关键字数范围',
  course: '数据结构',
  chapter: '查找',
  level: 'advanced',
  summary:
    'm 阶 B 树中，每个结点最多有 m 个孩子、m - 1 个关键字。非根结点至少有 ceil(m/2) 个孩子，因此关键字数不少于 ceil(m/2) - 1；根结点非空时至少有 1 个关键字。判断某个结点的关键字数是否合法，就是检查它是否落在对应的上下界内。',
  syllabus: [
    {
      syllabusId: 'C-DS-07-07',
      text: 'B 树：m 阶定义、结点关键字数范围、查找/插入/删除与分裂合并',
    },
  ],
  explain: {
    paragraphs: [
      'B 树是一种平衡的多路查找树，常用于磁盘等外存储器上的索引结构。把 B 树的阶记为 m，表示每个结点最多有 m 个孩子。由于含 k 个关键字的结点恰好有 k + 1 个孩子，所以关键字个数的上限就是 m - 1，即每个结点最多 m - 1 个关键字。',
      '为了保持平衡并保证空间利用率，B 树对结点关键字个数还有下限。除根结点外，每个结点至少有 ceil(m/2) 个孩子，对应关键字数至少为 ceil(m/2) - 1。例如 5 阶 B 树，ceil(5/2) = 3，非根结点至少有 2 个关键字、至多 4 个关键字。',
      '根结点是特殊的：如果 B 树非空，根结点至少要有 1 个关键字；如果根结点同时是叶子，它就是整棵树唯一的结点，同样满足 1 到 m - 1 的范围。因此根结点关键字数范围是 [1, m - 1]，非根结点范围是 [ceil(m/2) - 1, m - 1]。',
      '用上下界可以快速判断插入/删除后某个结点是否还满足 B 树定义：低于下限需要向兄弟借关键字，借不到就合并；高于上限需要分裂。考试中常直接给出阶数和结点关键字数，让你判断该结点是否合法，或者问某阶 B 树某类结点最多、最少能有几个关键字。',
    ],
    points: [
      'm 阶 B 树每个结点最多 m - 1 个关键字。',
      '非根结点关键字数下限为 ceil(m/2) - 1。',
      '非空根结点关键字数下限为 1。',
      '结点关键字数超过上限要分裂，低于下限要借或合并。',
    ],
  },
  viz: 'array',
  vizData: {
    cells: [5, 2, 4, 3],
    steps: [
      {
        text: '取 5 阶 B 树：每个结点最多 4 个关键字（m - 1 = 4）。',
        cells: [5, 2, 4, 3],
        highlight: [0, 2],
      },
      {
        text: '非根结点下限 = ceil(5/2) - 1 = 3 - 1 = 2 个关键字。',
        cells: [5, 2, 4, 3],
        highlight: [1],
      },
      {
        text: '检查一个非根结点有 3 个关键字：2 ≤ 3 ≤ 4，合法。',
        cells: [5, 2, 4, 3],
        highlight: [3],
      },
      {
        text: '若该非根结点只有 1 个关键字，则低于下限 2，非法。',
        cells: [5, 1, 4, 3],
        highlight: [1],
      },
    ],
  },
  exercise: {
    kind: 'function',
    id: 'ds-b-tree-keys-01',
    title: '判断 B 树结点的关键字数是否合法',
    statement:
      '实现 solve(m, n, isRoot)，判断 m 阶 B 树中一个结点的关键字个数 n 是否合法。m 是阶数（m ≥ 3），isRoot 表示该结点是否为根结点。上限为 m - 1；根结点下限为 1；非根结点下限为 ceil(m/2) - 1。返回布尔值：合法返回 true，否则返回 false。',
    entry: 'solve',
    starter: STARTER,
    language: 'js',
    tests: [
      { name: '5 阶非根结点 2 个关键字合法', args: [5, 2, false], expected: true },
      { name: '5 阶非根结点 1 个关键字低于下限', args: [5, 1, false], expected: false },
      { name: '5 阶非根结点 4 个关键字合法', args: [5, 4, false], expected: true },
      { name: '5 阶非根结点 5 个关键字超过上限', args: [5, 5, false], expected: false },
      { name: '5 阶根结点 1 个关键字合法', args: [5, 1, true], expected: true },
      { name: '5 阶根结点 0 个关键字非法', args: [5, 0, true], expected: false },
      { name: '3 阶非根结点 1 个关键字合法', args: [3, 1, false], expected: true },
      { name: '3 阶非根结点 3 个关键字超过上限', args: [3, 3, false], expected: false },
    ],
    hints: [
      '上限统一为 max = m - 1。',
      '下限 min = isRoot ? 1 : Math.ceil(m / 2) - 1。',
      '返回 n >= min && n <= max。',
    ],
  },
  quiz: [
    {
      id: 'ds-b-tree-keys-q1',
      stem: 'm 阶 B 树中，非根结点的关键字个数范围是？',
      options: [
        '[ceil(m/2), m]',
        '[ceil(m/2) - 1, m - 1]',
        '[1, m]',
        '[m/2, m]',
      ],
      answer: 1,
      explain:
        '非根结点至少有 ceil(m/2) 个孩子，即 ceil(m/2) - 1 个关键字；最多 m 个孩子，即 m - 1 个关键字。',
      syllabusId: 'C-DS-07-07',
    },
    {
      id: 'ds-b-tree-keys-q2',
      stem: '非空 m 阶 B 树的根结点至少有几个关键字？',
      options: ['0 个', '1 个', 'ceil(m/2) - 1 个', 'm - 1 个'],
      answer: 1,
      explain: '非空 B 树的根结点至少含 1 个关键字；根结点同时是叶子时也满足该范围。',
      syllabusId: 'C-DS-07-07',
    },
    {
      id: 'ds-b-tree-keys-q3',
      stem: '5 阶 B 树的非根结点最多和最少各有多少个关键字？',
      options: ['最多 5，最少 2', '最多 4，最少 2', '最多 4，最少 3', '最多 5，最少 1'],
      answer: 1,
      explain:
        '5 阶上限为 5 - 1 = 4；非根下限为 ceil(5/2) - 1 = 3 - 1 = 2。',
      syllabusId: 'C-DS-07-07',
    },
  ],
};