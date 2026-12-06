import type { UnitContent } from './types';

const STARTER = `// blocks：主存块号访问序列；lines：直接映射 Cache 的行数。
// 返回命中次数。初始 Cache 为空。
function solve(blocks, lines) {
  // TODO: 用块号对行数取模找到行，比较标记是否命中
  return 0;
}
`;

export const cacheLocalityUnit: UnitContent = {
  id: 'co-cache-locality',
  title: 'Cache 基本原理与局部性',
  course: '计算机组成原理',
  chapter: '存储系统',
  level: 'basic',
  summary:
    'Cache 依据程序的时间局部性和空间局部性，把近期访问的数据块保留在高速小容量存储器中。直接映射下，主存块号对 Cache 行数取模得到行号，行中记录的块号与当前访问块号相同即为命中；统计命中次数可以量化局部性带来的收益。',
  syllabus: [
    {
      syllabusId: 'C-CO-03-10',
      text: 'Cache 基本原理与局部性',
    },
  ],
  explain: {
    paragraphs: [
      'CPU 与主存之间存在明显的速度差距，Cache 位于二者之间，容量小、速度快，用来保存主存中近期可能被访问的数据副本。Cache 能显著提升平均访问速度的根本原因，是程序访问具有局部性。',
      '时间局部性是指刚被访问过的数据或指令，在不久的将来很可能再次被访问，典型例子是循环中的循环变量和循环体。空间局部性是指一个存储单元被访问后，其相邻单元很可能很快被访问，典型例子是按顺序遍历数组、顺序执行指令。',
      '直接映射是最简单的映射方式：主存块号对 Cache 行数取模，得到该块唯一对应的 Cache 行。每个 Cache 行保存一个“标记”，记录当前缓存的是哪个主存块。访问块号 b 时，先计算行号 r = b mod 行数；若第 r 行的标记等于 b，则命中，否则缺失，并把第 r 行替换为块 b。',
      '由于取模映射，不同的主存块可能映射到同一行，产生冲突。即使 Cache 中还有空行，冲突块也会把原块替换出去，这就是直接映射的缺点。本单元用访问序列和行数模拟这一过程，统计命中次数：命中次数越多，说明访问模式的局部性越好、Cache 效果越明显。',
      '若设命中率为 h，Cache 访问时间为 t_c，主存访问时间为 t_m，则简化的平均访问时间 AMAT = h × t_c + (1 - h) × t_m。提高命中率的关键是让程序具有良好的时间与空间局部性，并选择合适的 Cache 容量与映射方式。',
    ],
    points: [
      'Cache 依据时间局部性和空间局部性工作。',
      '直接映射：Cache 行号 = 主存块号 mod Cache 行数。',
      '行中标记与访问块号相同才算命中，否则缺失并替换。',
      '冲突缺失源于多个主存块映射到同一 Cache 行。',
      '命中率越高，平均访问时间越接近 Cache 访问时间。',
    ],
  },
  viz: 'array',
  vizData: {
    cells: [0, 1, 2, 0, 1, 0],
    steps: [
      {
        text: '访问块 0，映射到第 0 行；初始为空，缺失，第 0 行装入块 0。',
        cells: [0, 1, 2, 0, 1, 0],
        highlight: [0],
      },
      {
        text: '访问块 1，映射到第 1 行；缺失，第 1 行装入块 1。',
        cells: [0, 1, 2, 0, 1, 0],
        highlight: [1],
      },
      {
        text: '访问块 2，映射到第 0 行；块 0 被块 2 替换，缺失。',
        cells: [0, 1, 2, 0, 1, 0],
        highlight: [2],
      },
      {
        text: '访问块 0，映射到第 0 行；当前是块 2，冲突缺失，替换为块 0。',
        cells: [0, 1, 2, 0, 1, 0],
        highlight: [3],
      },
      {
        text: '访问块 1，映射到第 1 行；标记仍为块 1，命中。',
        cells: [0, 1, 2, 0, 1, 0],
        highlight: [4],
      },
      {
        text: '访问块 0，映射到第 0 行；标记为块 0，命中。共命中 2 次。',
        cells: [0, 1, 2, 0, 1, 0],
        highlight: [5],
      },
    ],
  },
  exercise: {
    kind: 'function',
    id: 'co-cache-locality-01',
    title: '统计直接映射 Cache 的命中次数',
    statement:
      '实现 solve(blocks, lines)，统计直接映射 Cache 的命中次数。blocks 是主存块号访问序列，lines 是 Cache 行数（lines ≥ 1），初始 Cache 为空。对每个块号 b：行号 r = b mod lines；若第 r 行当前记录的块号等于 b，则命中次数加 1；否则把第 r 行更新为 b。返回总命中次数，不修改输入数组。',
    entry: 'solve',
    starter: STARTER,
    language: 'js',
    tests: [
      {
        name: '两次命中：1 和 0 的重复访问',
        args: [[0, 1, 2, 0, 1, 0], 2],
        expected: 2,
      },
      {
        name: '顺序访问不同行全部缺失',
        args: [[0, 1, 2, 3], 4],
        expected: 0,
      },
      {
        name: '同一块重复访问',
        args: [[5, 5, 5], 1],
        expected: 2,
      },
      {
        name: '偶块映射冲突导致全部缺失',
        args: [[0, 2, 0], 2],
        expected: 0,
      },
      {
        name: '奇块交替冲突',
        args: [[1, 3, 1, 3], 2],
        expected: 0,
      },
      {
        name: '两次命中：4 和 1 的重复访问',
        args: [[4, 0, 1, 0, 4, 1], 4],
        expected: 2,
      },
      {
        name: '空访问序列',
        args: [[], 2],
        expected: 0,
      },
      {
        name: '同余块冲突全部缺失',
        args: [[7, 15, 7, 15, 7], 8],
        expected: 0,
      },
    ],
    hints: [
      '用一个长度为 lines 的数组记录每一行当前缓存的块号，初始可设为 -1。',
      '对每个块号取模得到行号，再比较该行的标记。',
      '命中后不需要修改行内容；缺失时才把标记更新为当前块号。',
    ],
  },
  quiz: [
    {
      id: 'co-cache-locality-q1',
      stem: '时间局部性指的是？',
      options: [
        '刚被访问过的数据或指令很可能再次被访问',
        '相邻地址的数据很可能被访问',
        '所有数据被访问的概率相同',
        'Cache 容量随时间增长',
      ],
      answer: 0,
      explain: '时间局部性强调“最近访问过的还会再访问”，循环变量和循环体是典型例子。',
      syllabusId: 'C-CO-03-10',
    },
    {
      id: 'co-cache-locality-q2',
      stem: '采用直接映射，主存块号为 13，Cache 有 8 行，该块映射到的行号是？',
      options: ['0', '5', '8', '13'],
      answer: 1,
      explain: '直接映射行号 = 块号 mod 行数 = 13 mod 8 = 5。',
      syllabusId: 'C-CO-03-10',
    },
    {
      id: 'co-cache-locality-q3',
      stem: '按顺序遍历一个连续存放的数组，最能体现哪种局部性？',
      options: ['空间局部性', '时间局部性', '随机性', '全局性'],
      answer: 0,
      explain: '顺序遍历会连续访问相邻地址，体现空间局部性；循环反复访问同一数组也同时体现时间局部性，但顺序访问的核心是空间局部性。',
      syllabusId: 'C-CO-03-10',
    },
  ],
};