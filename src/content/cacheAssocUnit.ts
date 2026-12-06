import type { UnitContent } from './types';

const STARTER = `// 组相联映射：主存块映射到的“组号” = 主存块号 mod 组数。
// （组内具体放到哪一路由替换算法决定，本题只求组号。）
function solve(blockAddr, sets) {
  // TODO
  return 0;
}
`;

export const cacheAssocUnit: UnitContent = {
  id: 'co-cache-assoc',
  title: 'Cache 组相联映射',
  course: '计算机组成原理',
  chapter: '存储系统',
  level: 'basic',
  summary:
    '组相联映射是直接映射与全相联的折中：主存块先按“块号 mod 组数”映射到唯一一组，组内可用多路（way）灵活放置，兼顾命中率与硬件成本。',
  syllabus: [{ syllabusId: 'C-CO-03-13', text: 'Cache 组相联映射' }],
  explain: {
    paragraphs: [
      '组相联映射把 Cache 分成若干组，每组含若干路（way）。主存块先映射到唯一组：组号 = 主存块号 mod 组数。',
      '进入该组后，可放在组内任意一路；组内多路相当于“小规模全相联”，比直接映射冲突少，比全相联硬件简单。',
      '组相联的地址划分为：块内地址 + 组号 + 标记 tag。组数为 1 时退化为全相联，路数为 1 时退化为直接映射。',
    ],
    points: [
      '组号 = 主存块号 mod 组数。',
      '组内多路可灵活放置，冲突比直接映射少。',
      '路数=1 → 直接映射；组数=1 → 全相联。',
    ],
  },
  viz: 'wip',
  exercise: {
    kind: 'function',
    id: 'co-cache-assoc-01',
    title: '计算组相联映射的组号',
    statement: '给定主存块号 blockAddr 与 Cache 组数 sets，按组相联映射求该块映射到的组号（blockAddr mod sets）。',
    entry: 'solve',
    starter: STARTER,
    language: 'js',
    tests: [
      { name: '块号 100 / 8 组', args: [100, 8], expected: 4 },
      { name: '块号 1024 / 16 组', args: [1024, 16], expected: 0 },
      { name: '块号 37 / 8 组', args: [37, 8], expected: 5 },
      { name: '块号 0 / 4 组', args: [0, 4], expected: 0 },
    ],
    hints: [
      '直接对组数取模：blockAddr % sets。',
      '组相联先确定组号，组内放哪一路由替换算法决定。',
      '注意“路数”“组数”不同：路数是每组的路数，组数是组的总数。',
    ],
  },
  quiz: [
    {
      id: 'q1',
      stem: '组相联映射中，主存块映射到的组号如何计算？',
      options: ['块号 mod 组数', '块号 / 路数', '块号 mod 路数', '块号 / 组数'],
      answer: 0,
      explain: '组号 = 主存块号 mod 组数；组内多路再灵活放置。',
      syllabusId: 'C-CO-03-13',
    },
    {
      id: 'q2',
      stem: '当每组只有 1 路时，组相联映射退化为？',
      options: ['全相联映射', '直接映射', '页式存储', '无 Cache'],
      answer: 1,
      explain: '路数=1 时，每组只能放固定的一块，等价于直接映射。',
      syllabusId: 'C-CO-03-13',
    },
  ],
};