import type { UnitContent } from './types';

const STARTER = `// address 是主存字节地址，blockSize 是主存块大小（字节），
// cacheTags 是当前 Cache 各行保存的主存块标记（只需比较标记，不必关心行号）。
// 返回 [tag, offset, hit]：tag 为主存块号，offset 为块内地址，hit 表示是否命中。
function solve(address, blockSize, cacheTags) {
  // TODO: 用块大小划分地址，计算块号与块内地址，再判断标记是否在 Cache 中
  return [];
}
`;

export const coCacheFullyAssocUnit: UnitContent = {
  id: 'co-cache-fully-assoc',
  title: 'Cache 全相联映射：标记与块内地址',
  course: '计算机组成原理',
  chapter: '存储系统',
  level: 'advanced',
  summary:
    '全相联映射允许主存的任意一块装入 Cache 的任意一行。主存地址只划分为标记（tag）和块内地址（offset）两部分，查找时需要比较 Cache 所有行的标记。',
  syllabus: [
    {
      syllabusId: 'C-CO-03-12',
      text: 'Cache 全相联映射',
    },
  ],
  explain: {
    paragraphs: [
      'Cache 与主存之间的地址映射有三种方式：直接映射、全相联映射和组相联映射。映射方式决定了主存块可以放到 Cache 的哪些行，也决定了主存地址如何划分以及查找时需要比较多少个标记。',
      '全相联映射最灵活：主存的任意一个块都可以装入 Cache 的任意一行。因此主存地址不再需要“行号”字段，只需划分为两部分：高位是标记 tag，低位是块内地址 offset。块内地址的位数由块大小决定，offset = 地址 mod 块大小。',
      '主存块号等于地址除以块大小向下取整。查找时，用主存块号作为标记，与 Cache 中所有行的标记逐一比较；只要有一行的标记相等且该行有效，就命中并把该行数据取出。因此全相联的命中判断本质上是一次“标记是否存在于标记集合中”的查找。',
      '全相联的优点是冲突最少，块可以放到任意空行，Cache 利用率高；缺点是需要比较所有行的标记，比较器数量多、硬件成本高，而且需要额外的有效位，并配合替换算法决定换出哪一行。',
      '常见的替换算法有随机替换、先进先出（FIFO）和最近最少使用（LRU）。在全相联和组相联中，当没有空闲行时就要靠替换算法选择牺牲行。408 常考地址字段划分、标记比较以及不同映射方式的优缺点比较。',
    ],
    points: [
      '全相联映射：主存任意块可装入 Cache 任意行。',
      '地址只分标记 tag 和块内地址 offset，没有行号字段。',
      '主存块号 = floor(address / blockSize)，offset = address mod blockSize。',
      '查找时需比较 Cache 所有行的标记，冲突少但硬件成本高。',
      '无空闲行时由替换算法（随机、FIFO、LRU）决定牺牲行。',
    ],
  },
  viz: 'array',
  vizData: {
    cells: [67, 4, 3],
    steps: [
      {
        text: '设块大小 blockSize = 16 字节，主存地址 address = 67。',
        cells: [67, 4, 3],
        highlight: [0],
      },
      {
        text: '主存块号 tag = floor(67 / 16) = 4；块内地址 offset = 67 mod 16 = 3。',
        cells: [67, 4, 3],
        highlight: [1, 2],
      },
      {
        text: '若 Cache 标记集合为 [4, 9]，其中包含 4，因此命中。',
        cells: [4, 9],
        highlight: [0],
      },
      {
        text: '若 Cache 标记集合为 [9, 2]，不包含 4，因此未命中。',
        cells: [9, 2],
        highlight: [0, 1],
      },
      {
        text: '全相联下块 4 可以放在任意一行，具体行号由替换算法决定，地址本身不含行号。',
        cells: [67, 4, 3],
        highlight: [1],
      },
    ],
  },
  exercise: {
    kind: 'function',
    id: 'co-cache-fully-assoc-01',
    title: '计算全相联映射的标记与块内地址',
    statement:
      '实现 solve(address, blockSize, cacheTags)。address 是主存字节地址（非负整数），blockSize 是主存块大小（字节），cacheTags 是当前 Cache 各行保存的主存块标记数组（只比较标记，不关心行号）。返回数组 [tag, offset, hit]：tag = floor(address / blockSize)，offset = address mod blockSize，hit 表示 cacheTags 是否包含 tag（布尔值）。',
    entry: 'solve',
    starter: STARTER,
    language: 'js',
    tests: [
      { name: '地址 67 命中标记 4', args: [67, 16, [4, 9]], expected: [4, 3, true] },
      { name: '地址 67 未命中', args: [67, 16, [9, 2]], expected: [4, 3, false] },
      { name: '地址 0 命中', args: [0, 8, [0]], expected: [0, 0, true] },
      { name: '块内最大偏移', args: [255, 16, [15]], expected: [15, 15, true] },
      { name: '跨块边界后未命中', args: [256, 16, [15]], expected: [16, 0, false] },
      { name: '块大小 32 的偏移', args: [100, 32, [3]], expected: [3, 4, true] },
      { name: 'Cache 为空', args: [100, 32, []], expected: [3, 4, false] },
      { name: '较大地址', args: [4095, 64, [63]], expected: [63, 63, true] },
    ],
    hints: [
      '块号可用 Math.floor(address / blockSize) 或位运算得到（blockSize 为 2 的幂时）。',
      '块内地址用 address % blockSize。',
      '命中判断用 cacheTags.includes(tag)，返回布尔值 true / false。',
    ],
  },
  quiz: [
    {
      id: 'co-cache-fully-assoc-q1',
      stem: '在全相联映射中，主存的任意一块可以装入 Cache 的？',
      options: ['唯一指定的一行', '固定的一组行', '任意一行', '只能装入第 0 行'],
      answer: 2,
      explain: '全相联映射不限制行号，任意主存块都可以装入 Cache 的任意一行，因此冲突最少。',
      syllabusId: 'C-CO-03-12',
    },
    {
      id: 'co-cache-fully-assoc-q2',
      stem: '全相联映射下，主存地址通常划分为哪两部分？',
      options: ['行号 + 块内地址', '标记 + 块内地址', '组号 + 行号 + 块内地址', '标记 + 行号 + 组号'],
      answer: 1,
      explain: '全相联没有固定的行号字段，主存地址只划分为高位标记 tag 和低位块内地址 offset。',
      syllabusId: 'C-CO-03-12',
    },
    {
      id: 'co-cache-fully-assoc-q3',
      stem: '全相联映射最主要的缺点是？',
      options: [
        '冲突过于频繁',
        '需要比较所有行的标记，硬件成本高',
        '只能使用直接映射的替换算法',
        '主存块只能放入固定行',
      ],
      answer: 1,
      explain: '全相联查找时要将主存块号与 Cache 所有行的标记逐一比较，比较器多、硬件成本高，这是它的主要缺点。',
      syllabusId: 'C-CO-03-12',
    },
  ],
};