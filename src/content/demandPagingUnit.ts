import type { UnitContent } from './types';

const STARTER = `// 请求分页地址变换：按页大小拆分逻辑地址，再查页表做地址映射。
// 参数：logicalAddr 为逻辑地址（字节）；pageSize 为页大小；
//       pageTable 为页表，pageTable[页号] 为物理块号，-1 表示该页不在内存。
// 返回：物理地址；页号越界或缺页（-1）时返回 -1。
function solve(logicalAddr, pageSize, pageTable) {
  // TODO: 页号 = floor(logicalAddr / pageSize)，页内偏移 = logicalAddr % pageSize
  return logicalAddr;
}
`;

export const demandPagingUnit: UnitContent = {
  id: 'os-demand-paging',
  title: '请求分页的地址变换',
  course: '操作系统',
  chapter: '内存管理',
  level: 'advanced',
  summary:
    '请求分页中，逻辑地址被拆成页号与页内偏移：页号 = ⌊逻辑地址/页大小⌋，偏移 = 逻辑地址 mod 页大小。查页表得到物理块号后，物理地址 = 块号×页大小 + 偏移；缺页或越界则无法直接访问。',
  syllabus: [
    {
      syllabusId: 'C-OS-03-10',
      text: '请求分页管理（页表扩充字段、缺页中断、地址变换）',
    },
  ],
  explain: {
    paragraphs: [
      '请求分页系统把进程的逻辑地址空间划分为大小相等的页，把物理内存划分为同样大小的块（页框）。页大小通常是 2 的幂（如 4KB），因此地址拆分可以用位运算完成。',
      '地址变换分两步：先由逻辑地址求页号 p = ⌊A / 页大小⌋ 与页内偏移 d = A mod 页大小；再用页号查页表，得到该页所在的物理块号 b，物理地址 = b × 页大小 + d。',
      '请求分页的页表项在基本分页基础上扩充了若干字段：存在位（是否在内存）、访问位（最近是否被访问）、修改位（脏位，是否被写过）、外存地址等。存在位为 0 时访问该页会触发缺页中断。',
      '缺页中断由硬件在地址变换时发现存在位为 0 而引发，操作系统随即选择牺牲页、必要时写回外存，再把所需页调入内存并更新页表，最后重新执行被中断的指令。整个过程对进程透明。',
      '易错点：缺页不等于地址越界——页号超出页表范围才是越界；缺页是合法页但不在内存。另外页内偏移在映射前后保持不变，改变的只是页号对应的块号。',
    ],
    points: [
      '页号 = ⌊逻辑地址 / 页大小⌋，偏移 = 逻辑地址 mod 页大小。',
      '物理地址 = 物理块号 × 页大小 + 页内偏移。',
      '页表项含存在位、访问位、修改位、外存地址等。',
      '存在位为 0 触发缺页中断；页号越界属于非法访问。',
    ],
  },
  viz: 'array',
  vizData: {
    cells: [2500, 1024, 2, 452, 3524],
    steps: [
      { text: '页大小 1024 字节，逻辑地址 A=2500。', cells: [2500, 1024, 0, 0, 0], highlight: [0, 1] },
      { text: '页号 p = ⌊2500/1024⌋ = 2，页内偏移 d = 2500 mod 1024 = 452。', cells: [2500, 1024, 2, 452, 0], highlight: [2, 3] },
      { text: '查页表：第 2 页对应物理块号 b=3。', cells: [2500, 1024, 2, 452, 3], highlight: [2, 4] },
      { text: '物理地址 = 3×1024 + 452 = 3524。', cells: [2500, 1024, 2, 452, 3524], highlight: [4] },
    ],
  },
  exercise: {
    kind: 'function',
    id: 'os-demand-paging-01',
    title: '实现请求分页地址变换',
    statement:
      '实现 solve(logicalAddr, pageSize, pageTable)：logicalAddr 为逻辑地址（字节），pageSize 为页大小，pageTable[页号] 为对应物理块号（-1 表示缺页）。返回物理地址；若页号超出页表范围或缺页，返回 -1。',
    entry: 'solve',
    starter: STARTER,
    language: 'js',
    tests: [
      { name: '页内偏移为 0', args: [0, 1024, [5, 8, 3]], expected: 5120 },
      { name: '恰好页边界', args: [1024, 1024, [5, 8, 3]], expected: 8192 },
      { name: '页号 2、偏移 452', args: [2500, 1024, [5, 8, 3]], expected: 3524 },
      { name: '缺页', args: [1500, 1024, [5, -1, 3]], expected: -1 },
      { name: '页号越界', args: [4096, 1024, [5, 8]], expected: -1 },
      { name: '页大小 4096', args: [3000, 4096, [7]], expected: 31672 },
    ],
    hints: [
      '先算页号 p = Math.floor(logicalAddr / pageSize)。',
      '若 p 大于等于 pageTable.length 或 pageTable[p] === -1，返回 -1。',
      '偏移 d = logicalAddr % pageSize。',
      '物理地址 = pageTable[p] * pageSize + d。',
    ],
  },
  quiz: [
    {
      id: 'q1',
      stem: '页大小 1024 字节，逻辑地址 2500 的页号和页内偏移分别是？',
      options: ['2 和 452', '2 和 500', '1 和 1476', '3 和 428'],
      answer: 0,
      explain: '2500 = 2×1024 + 452，所以页号 2、偏移 452。',
      syllabusId: 'C-OS-03-10',
    },
    {
      id: 'q2',
      stem: '请求分页中，页表项的存在位（有效位）为 0 表示？',
      options: ['该页已被修改', '该页不在内存，访问会缺页', '该页是只读的', '该页号非法'],
      answer: 1,
      explain: '存在位为 0 表示该页当前不在内存，访问时会触发缺页中断；页号越界才是非法访问。',
      syllabusId: 'C-OS-03-10',
    },
    {
      id: 'q3',
      stem: '地址变换前后，页内偏移会怎样变化？',
      options: ['保持不变', '乘以块号', '变为 0', '加上页号'],
      answer: 0,
      explain: '页内偏移在逻辑地址和物理地址中相同，映射只改变页号对应的物理块号。',
      syllabusId: 'C-OS-03-10',
    },
  ],
};