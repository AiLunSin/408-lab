import type { UnitContent } from './types';

const STARTER = `// 显式链接（FAT）：fat[i] 表示第 i 块的下一块号，-1 表示文件最后一块。
// 给定文件起始块 start，返回该文件占用的块序列（按链接顺序）。
function solve(fat, start) {
  // TODO: 从 start 沿 fat 链依次收集块号，直到遇到 -1 结束
  return [];
}
`;

export const fatChainUnit: UnitContent = {
  id: 'os-fat-chain',
  title: '文件物理结构：显式链接（FAT 表）',
  course: '操作系统',
  chapter: '文件管理',
  level: 'basic',
  summary:
    '显式链接把指向下一块的指针集中存放在内存的一张链接表（FAT，文件分配表）中，表项下标为物理块号，内容为下一块号。读取文件时沿 FAT 链依次取块，支持顺序访问，且 FAT 常驻内存便于随机定位。',
  syllabus: [
    { syllabusId: 'C-OS-04-06', text: '文件物理结构：链接分配（隐式链接 / 显式链接 FAT）' },
  ],
  explain: {
    paragraphs: [
      '链接分配把文件分散存储在若干不连续的磁盘块中，每块通过指针指向下一块。隐式链接把指针直接放在每个数据块里，只能顺序访问；显式链接则把所有指针抽出，集中存放在内存中的一张文件分配表 FAT。',
      'FAT 是一张全局数组：下标是物理块号，表项值是该块的下一块号。用 -1 表示“文件到此结束”（链尾），用其他特殊值（如 -2）表示该块空闲。整个磁盘的所有块共用一张 FAT。',
      '读取文件时，从目录项记录的起始块开始，按 FAT[start] 找到下一块，再查 FAT 查下一块，如此沿链遍历直到 -1。由于 FAT 常驻内存，地址转换不必反复读盘，因此比隐式链接更快，也能较方便地支持随机访问。',
      'FAT 的代价是整张表需常驻内存，占用空间随磁盘容量增长。它是 MS-DOS/早期 Windows 使用的文件组织方式。',
    ],
    points: [
      'FAT 是常驻内存的全局链接表：下标=块号，内容=下一块号。',
      '文件目录项只需记录起始块号，沿 FAT 链遍历即可读出整个文件。',
      '-1 表示链尾（文件最后一块）。',
      '相比隐式链接，FAT 地址转换在内存完成，支持较快的随机访问。',
      '缺点：FAT 需常驻内存，表空间随磁盘容量增大。',
    ],
  },
  viz: 'array',
  vizData: {
    cells: [0, 2, 3],
    steps: [
      {
        text: '文件起始块为 0，查 FAT[0]=2，说明下一块是 2。',
        cells: [0, 2],
        highlight: [1],
      },
      {
        text: '再查 FAT[2]=3，下一块是 3。',
        cells: [0, 2, 3],
        highlight: [2],
      },
      {
        text: '继续查 FAT[3]=-1，链结束。文件块序列为 [0, 2, 3]。',
        cells: [0, 2, 3],
        highlight: [2],
      },
    ],
  },
  exercise: {
    kind: 'function',
    id: 'os-fat-chain-01',
    title: '按 FAT 表求出文件块序列',
    statement:
      '给定文件分配表 FAT 与文件起始块 start，FAT[i] 表示第 i 块的下一块号，-1 表示文件最后一块。' +
      '请沿 FAT 链从 start 开始依次收集块号，返回该文件占用的完整块序列（含起始块）。',
    entry: 'solve',
    starter: STARTER,
    language: 'js',
    tests: [
      { name: '三块链', args: [[2, -1, 3, -1], 0], expected: [0, 2, 3] },
      { name: '单块文件', args: [[-1], 0], expected: [0] },
      { name: '顺序五块', args: [[1, 2, 3, 4, -1], 0], expected: [0, 1, 2, 3, 4] },
      { name: '从中间块起始', args: [[2, -1, 3, -1], 2], expected: [2, 3] },
      { name: '倒序链接', args: [[3, -1, 1, 2], 0], expected: [0, 3, 2, 1] },
    ],
    hints: [
      '用变量 cur 记录当前块号，初始为 start，result 记录结果。',
      '循环：把 cur 加入 result，若 fat[cur] === -1 则结束，否则 cur = fat[cur]。',
      '务必在遇到 -1 时终止，避免死循环。',
    ],
  },
  quiz: [
    {
      id: 'q1',
      stem: '显式链接分配中，指向下一块的指针存放在哪里？',
      options: ['每个数据块内部', '内存中的 FAT 表', '目录项的扩展区', '磁盘的引导块'],
      answer: 1,
      explain: '显式链接把指针集中在常驻内存的文件分配表 FAT 里；隐式链接才把指针放在数据块内。',
      syllabusId: 'C-OS-04-06',
    },
    {
      id: 'q2',
      stem: 'FAT 表项中通常用哪个值表示“文件最后一块”？',
      options: ['0', '-1', '-2', '文件长度'],
      answer: 1,
      explain: 'FAT 中用 -1 表示链尾（文件结束），其他约定（如 -2）可表示空闲块。',
      syllabusId: 'C-OS-04-06',
    },
    {
      id: 'q3',
      stem: '与隐式链接相比，显式链接（FAT）的主要优势是？',
      options: [
        '不需要任何额外内存',
        '指针常驻内存，地址转换快、支持较快的随机访问',
        '不会产生外部碎片',
        '文件必须连续存放',
      ],
      answer: 1,
      explain: 'FAT 常驻内存，查表即可定位下一块，无需反复读盘，故地址转换快、随机访问更方便。',
      syllabusId: 'C-OS-04-06',
    },
  ],
};