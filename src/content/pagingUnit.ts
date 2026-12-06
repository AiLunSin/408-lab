import type { UnitContent } from './types';

const STARTER = `// 分页存储管理：把逻辑地址转换成物理地址。
// 参数：logicalAddr 逻辑地址，pageSize 页大小，pageTable 页表（下标为页号，值为物理页号，-1 表示缺页）。
// 返回物理地址；若缺页或页号越界则返回 -1。
// TODO: 先算页号与页内偏移，再查页表拼出物理地址。
function solve(logicalAddr, pageSize, pageTable) {
  return -1;
}
`;

export const pagingUnit: UnitContent = {
  id: 'os-paging-address',
  title: '分页管理的地址变换',
  course: '操作系统',
  chapter: '内存管理',
  level: 'basic',
  summary:
    '分页管理把逻辑地址划分为“页号 + 页内偏移”，通过页表把页号映射为物理页号，物理地址 = 物理页号 × 页大小 + 页内偏移。',
  syllabus: [
    { syllabusId: 'C-OS-03-06', text: '分页管理（页表、地址变换、两级页表）' },
  ],
  explain: {
    paragraphs: [
      '分页把进程的逻辑地址空间和内存的物理地址空间都划分为大小相等的块，逻辑空间称页，物理空间称页框（页帧），页与页框大小相同。',
      '逻辑地址 = 页号 P + 页内偏移 W，其中 P = 逻辑地址 ÷ 页大小（取整），W = 逻辑地址 mod 页大小。页表以页号为索引保存对应的物理页号。',
      '地址变换时用页号查页表得到物理页号，再拼接页内偏移：物理地址 = 物理页号 × 页大小 + 页内偏移。若页表项为 -1（未调入内存），则发生缺页，需由操作系统处理。',
    ],
    points: [
      '页号 = 逻辑地址 / 页大小，偏移 = 逻辑地址 % 页大小。',
      '页表项存放物理页号；缺页时页表项无效。',
      '物理地址 = 物理页号 × 页大小 + 页内偏移。',
      '分页有页内碎片，没有外部碎片；页表项大小与页大小无关。',
    ],
  },
  viz: 'array',
  vizData: {
    cells: [3, 7, 9, 11],
    steps: [
      { text: '页大小 1024，逻辑地址 5000：页号 = 5000 ÷ 1024 = 4，偏移 = 904。', cells: [3, 7, 9, 11], highlight: [3] },
      { text: '查页表：页号 4 对应物理页号 5（页表项为 5）。', cells: [3, 7, 9, 11], highlight: [3] },
      { text: '物理地址 = 5 × 1024 + 904 = 6024。', cells: [3, 7, 9, 11], highlight: [3] },
      { text: '若页表项为 -1，说明该页缺页，需要先调入内存。', cells: [3, -1, 9, 11], highlight: [1] },
    ],
  },
  exercise: {
    kind: 'function',
    id: 'os-paging-address-01',
    title: '实现分页地址变换',
    statement:
      '实现 solve(logicalAddr, pageSize, pageTable)：logicalAddr 为逻辑地址，pageSize 为页大小，pageTable[i] 为页号 i 对应的物理页号（-1 表示缺页）。返回物理地址；缺页或页号越界返回 -1。',
    entry: 'solve',
    starter: STARTER,
    language: 'js',
    tests: [
      { name: '页 0 偏移 0', args: [0, 1024, [3, 7, 9, 11]], expected: 3072 },
      { name: '页 4 偏移 904', args: [5000, 1024, [3, 7, 9, 11, 5]], expected: 6024 },
      { name: '缺页', args: [1024, 1024, [3, -1, 9]], expected: -1 },
      { name: '页大小 4096', args: [0, 4096, [2]], expected: 8192 },
      { name: '页 7 偏移 832', args: [8000, 1024, [3, 7, 9, 11, 5, 2, 8, 4]], expected: 4928 },
    ],
    hints: [
      '用 Math.floor(logicalAddr / pageSize) 得页号，用 % pageSize 得偏移。',
      '先判断页号是否超出 pageTable 长度，再判断 pageTable[页号] 是否为 -1。',
      '合法时返回 pageTable[页号] * pageSize + 偏移。',
    ],
  },
  quiz: [
    {
      id: 'q1',
      stem: '分页地址变换中，逻辑地址如何拆分？',
      options: ['页号 = 地址 / 页大小，偏移 = 地址 % 页大小', '偏移 = 地址 / 页大小', '直接加上页表项', '对整个地址按位取反'],
      answer: 0,
      explain: '逻辑地址高位部分是页号，低位部分是页内偏移。',
      syllabusId: 'C-OS-03-06',
    },
    {
      id: 'q2',
      stem: '本单元约定页表项为 -1 表示？',
      options: ['页号为负', '缺页（该页不在内存）', '物理地址为 -1', '页大小为 1'],
      answer: 1,
      explain: '无效页表项代表该页尚未调入内存，访问会触发缺页中断。',
      syllabusId: 'C-OS-03-06',
    },
    {
      id: 'q3',
      stem: '页大小为 1024 时，逻辑地址 5000 的页内偏移是？',
      options: ['4', '904', '5000', '1024'],
      answer: 1,
      explain: '5000 = 4×1024 + 904，因此页号为 4、偏移为 904。',
      syllabusId: 'C-OS-03-06',
    },
  ],
};