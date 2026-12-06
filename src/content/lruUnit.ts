import type { UnitContent } from './types';

const STARTER = `// LRU（最近最久未使用）页面置换：返回缺页次数。
// frames 为页框数，refs 为页面访问序列。
function solve(frames, refs) {
  const mem = []; // 当前页框内容（按最近使用排序，末尾为最近使用）
  let faults = 0;
  for (const page of refs) {
    // TODO: 命中 -> 更新为最近使用；缺页 -> faults++ 并按 LRU 装入/替换
  }
  return faults;
}
`;

export const lruUnit: UnitContent = {
  id: 'os-page-lru',
  title: '页面置换：LRU',
  course: '操作系统',
  chapter: '内存管理',
  level: 'basic',
  summary:
    'LRU（最近最久未使用）置换算法在缺页时淘汰“最长时间未被访问”的页面，依据局部性原理，被认为接近最优的实际算法。',
  syllabus: [{ syllabusId: 'C-OS-03-11', text: '页面置换算法：FIFO / LRU / OPT' }],
  explain: {
    paragraphs: [
      '当要访问的页面不在内存且无空闲页框时，需要按置换算法淘汰一个页面。LRU 选择“最久没有被访问过”的页面淘汰。',
      '实现上通常维护页面的访问时间/次序：命中或装入时把该页标记为“最近使用”；缺页淘汰时丢弃“最久未使用”的那一页。',
      'LRU 依据程序的局部性原理，性能较好但需要额外硬件/开销记录访问历史；与 OPT（淘汰未来最久不用）相比，LRU 用“过去”近似“未来”。',
    ],
    points: [
      '命中：不产生缺页，并刷新该页为最近使用。',
      '缺页且页框未满：装入空页框。',
      '缺页且页框已满：淘汰最久未使用的页面。',
      '返回总缺页次数。',
    ],
  },
  viz: 'array',
  vizData: {
    cells: [],
    steps: [
      { text: '初始：3 个页框为空。', cells: [], highlight: [] },
      { text: '访问 1：缺页，装入页框 [1]。', cells: [1], highlight: [0] },
      { text: '访问 2：缺页，装入 [1,2]。', cells: [1, 2], highlight: [1] },
      { text: '访问 3：缺页，装入 [1,2,3]。', cells: [1, 2, 3], highlight: [2] },
      { text: '访问 4：缺页，淘汰最久未用的 1，装入 [2,3,4]。', cells: [2, 3, 4], highlight: [0] },
      { text: '访问 1：缺页，淘汰最久未用的 2，装入 [3,4,1]。', cells: [3, 4, 1], highlight: [2] },
    ],
  },
  exercise: {
    kind: 'function',
    id: 'os-page-lru-01',
    title: '模拟 LRU 页面置换',
    statement:
      '实现 solve(frames, refs)：frames 为物理页框数，refs 为页面访问序列（数组）。按 LRU 算法模拟，返回整个过程中的缺页次数（首次装入也算缺页）。',
    entry: 'solve',
    starter: STARTER,
    language: 'js',
    tests: [
      { name: '经典序列 3 页框', args: [3, [1, 2, 3, 4, 1, 2, 5]], expected: 7 },
      { name: '有命中的序列', args: [3, [1, 2, 1, 3, 1, 2]], expected: 3 },
      { name: '2 页框', args: [2, [1, 2, 3, 1]], expected: 4 },
    ],
    hints: [
      '用一个数组 mem 保存当前页，并维持访问次序（最近使用的放末尾）。',
      '命中时：把该页移到末尾并刷新。',
      '缺页时：faults++；若 mem 长度 < frames 直接 push；否则删掉最前面（最久未用）再 push。',
    ],
  },
  quiz: [
    {
      id: 'q1',
      stem: 'LRU 置换算法淘汰的是？',
      options: ['最先进入的页面（FIFO）', '最久未被访问的页面', '未来最久不用的页面（OPT）', '随机页面'],
      answer: 1,
      explain: 'LRU = Least Recently Used，淘汰最近最久未使用的页面。',
      syllabusId: 'C-OS-03-11',
    },
    {
      id: 'q2',
      stem: '访问命中时，LRU 通常会做什么？',
      options: ['产生一次缺页', '把该页标记为最近使用', '立即淘汰该页', '清空所有页框'],
      answer: 1,
      explain: '命中不产生缺页，但要更新访问次序为“最近使用”。',
      syllabusId: 'C-OS-03-11',
    },
  ],
};