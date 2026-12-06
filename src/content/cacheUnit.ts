import type { UnitContent } from './types';

const STARTER = `// 直接映射：Cache 行号 = 主存块号 mod Cache 行数，主存块号 = floor(物理地址 / 块大小)。
// 返回映射到的 Cache 行号（从 0 开始）。
function solve(addr, blockSize, cacheLines) {
  // TODO: 先求主存块号，再对 Cache 行数取模
  return 0;
}
`;

export const cacheUnit: UnitContent = {
  id: 'co-cache-direct',
  title: 'Cache 直接映射',
  course: '计算机组成原理',
  chapter: '存储系统',
  level: 'basic',
  summary:
    '直接映射规定每个主存块只能放到唯一的 Cache 行：行号 = 主存块号 mod Cache 行数。它硬件简单、命中判断快，但容易冲突。',
  syllabus: [{ syllabusId: 'C-CO-03-11', text: 'Cache 直接映射方式与地址划分' }],
  explain: {
    paragraphs: [
      'Cache 与主存按“块”交换数据。直接映射中，主存的每一块被固定映射到 Cache 的某一行：行号 = 主存块号 mod Cache 行数。',
      '物理地址可划分为：块内地址（块大小决定位数）+ 行号（Cache 行数决定）+ 标记 tag（剩余高位，用于判断是否命中）。',
      '直接映射硬件最简单、访问最快，但多个主存块会争用同一行，冲突（抖动）概率较高。',
    ],
    points: [
      '主存块号 = floor(物理地址 / 块大小)。',
      'Cache 行号 = 主存块号 mod Cache 行数。',
      '标记 tag 用来区分映射到同一行的不同主存块，判断命中。',
      '优点简单快速，缺点是冲突率高。',
    ],
  },
  viz: 'wip',
  exercise: {
    kind: 'function',
    id: 'co-cache-direct-01',
    title: '计算 Cache 直接映射行号',
    statement:
      '已知物理地址 addr、块大小 blockSize（字节）、Cache 行数 cacheLines，按直接映射求该地址所在主存块映射到的 Cache 行号。返回行号（从 0 开始）。',
    entry: 'solve',
    starter: STARTER,
    language: 'js',
    tests: [
      { name: '地址 1024 / 块 16 / 行 64', args: [1024, 16, 64], expected: 0 },
      { name: '地址 1088 / 块 16 / 行 64', args: [1088, 16, 64], expected: 4 },
      { name: '地址 100 / 块 16 / 行 8', args: [100, 16, 8], expected: 6 },
      { name: '地址 65535 / 块 32 / 行 128', args: [65535, 32, 128], expected: 127 },
    ],
    hints: [
      '主存块号 = Math.floor(addr / blockSize)。',
      '直接映射行号 = 主存块号 % cacheLines。',
      '注意使用取整，不要用浮点直接取模。',
    ],
  },
  quiz: [
    {
      id: 'q1',
      stem: '直接映射中，Cache 行号的计算方式是？',
      options: ['主存块号 mod Cache 行数', '主存块号 / Cache 行数', '物理地址 mod 块大小', 'Cache 行数 mod 主存块号'],
      answer: 0,
      explain: '直接映射：行号 = 主存块号 mod Cache 行数。',
      syllabusId: 'C-CO-03-11',
    },
    {
      id: 'q2',
      stem: '直接映射的主要缺点是？',
      options: ['硬件复杂', '命中判断慢', '冲突（抖动）概率高', '无法判断命中'],
      answer: 2,
      explain: '每个主存块只能映射到固定行，多个块争用同一行时冲突率高。',
      syllabusId: 'C-CO-03-11',
    },
  ],
};