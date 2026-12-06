import type { UnitContent } from './types';

const STARTER = `// Cache 替换算法：capacity 为 Cache 行数，accesses 为访问的块号序列，
// policy 为 'FIFO'、'LRU' 或 'LFU'。返回整个访问序列中的命中次数。
function solve(capacity, accesses, policy) {
  // TODO: 维护 Cache 中的行，按指定替换算法统计命中
  return 0;
}
`;

export const coCacheReplaceUnit: UnitContent = {
  id: 'co-cache-replace',
  title: 'Cache 替换算法：FIFO、LRU 与 LFU',
  course: '计算机组成原理',
  chapter: '存储系统',
  level: 'advanced',
  summary:
    '当 Cache 已满且发生缺失时，需要按替换算法选出一行换出。FIFO 淘汰最早进入的行，LRU 淘汰最久未被访问的行，LFU 淘汰访问次数最少的行。三者都利用程序的局部性，但命中时是否更新状态不同。',
  syllabus: [
    {
      syllabusId: 'C-CO-03-14',
      text: 'Cache 替换算法（FIFO/LRU/LFU/随机）',
    },
  ],
  explain: {
    paragraphs: [
      'Cache 的容量远小于主存，当访问的块不在 Cache 中（缺失）且所有行都已占用时，必须从现有行中选择一行换出，这就是替换算法要解决的问题。替换算法的目标是尽量保留将来还会被访问的块，从而提高命中率。',
      'FIFO（先进先出）按行进入 Cache 的先后顺序淘汰，最早进入的行最先被换出。实现简单，但可能出现 Belady 异常：增加 Cache 容量反而使命中率下降。FIFO 在命中时不改变队列顺序。',
      'LRU（最近最少使用）淘汰最长时间没有被访问的行。每次命中都把这个行标记为“刚刚使用”，因此命中会更新替换顺序。LRU 较好地利用时间局部性，命中率通常高于 FIFO，但需要额外的硬件记录访问历史，实现代价较高。',
      'LFU（最不经常使用）统计每行被访问的次数，淘汰访问次数最少的行。它利用的是访问频率的局部性。实现时需要为每行维护计数器，计数器还要定期清零以适应程序行为的变化；当多个行访问次数相同时，通常再按进入时间或随机选择淘汰。',
      '408 选择题常给出访问序列要求统计命中次数，或者比较不同算法在特定序列下的表现。解题时注意：FIFO 命中不调整顺序，LRU 命中要把该行移到“最近使用”一端，LFU 命中要累加计数。替换算法与 Cache 映射方式相互独立，直接映射无需替换算法，全相联和组相联才需要。',
    ],
    points: [
      'FIFO 淘汰最早进入 Cache 的行，命中不改变顺序，可能出现 Belady 异常。',
      'LRU 淘汰最久未被访问的行，命中会更新该行的最近使用次序。',
      'LFU 淘汰访问次数最少的行，需要维护计数器并处理计数相同的情况。',
      '替换算法用于全相联和组相联 Cache；直接映射不需要替换算法。',
      '统计命中次数时，缺失后的载入也算一次占用行，满了才淘汰。',
    ],
  },
  viz: 'array',
  vizData: {
    cells: [1, 2, 3],
    steps: [
      {
        text: 'Cache 容量 3 行，访问序列 1,2,3，前三次都缺失，Cache 装入 1、2、3。',
        cells: [1, 2, 3],
        highlight: [0, 1, 2],
      },
      {
        text: '再访问 1，命中。LRU 会把 1 移到最近使用端，FIFO 保持原顺序。',
        cells: [2, 3, 1],
        highlight: [2],
      },
      {
        text: '访问 4 缺失且 Cache 已满。FIFO 淘汰最早进入的 1；LRU 淘汰最久未用的 2。',
        cells: [3, 1, 4],
        highlight: [2],
      },
      {
        text: '接着访问 1：LRU 下 1 仍在 Cache 中命中；FIFO 下 1 已被换出而缺失。',
        cells: [3, 1, 4],
        highlight: [1],
      },
      {
        text: '访问 2 缺失，LRU 淘汰 3 装入 2，最终命中次数比 FIFO 多。',
        cells: [1, 4, 2],
        highlight: [2],
      },
    ],
  },
  exercise: {
    kind: 'function',
    id: 'co-cache-replace-01',
    title: '统计 Cache 命中次数',
    statement:
      '实现 solve(capacity, accesses, policy)。capacity 为 Cache 行数（≥1），accesses 为访问的块号数组，policy 为字符串 \'FIFO\'、\'LRU\' 或 \'LFU\'。初始 Cache 为空。每次访问：块已在 Cache 中记为一次命中；否则为缺失，若未满直接装入，若已满先按算法淘汰一行再装入。返回整个序列的命中次数。LFU 出现次数相同的行时，淘汰其中最早进入 Cache 的行。',
    entry: 'solve',
    starter: STARTER,
    language: 'js',
    tests: [
      { name: 'FIFO 三行容量', args: [3, [1, 2, 3, 1, 4, 1, 2], 'FIFO'], expected: 1 },
      { name: 'LRU 三行容量', args: [3, [1, 2, 3, 1, 4, 1, 2], 'LRU'], expected: 2 },
      { name: 'FIFO 命中不调整顺序', args: [2, [1, 2, 1, 3, 1], 'FIFO'], expected: 1 },
      { name: 'LRU 命中调整顺序', args: [2, [1, 2, 1, 3, 1], 'LRU'], expected: 2 },
      { name: 'LFU 按访问次数淘汰', args: [2, [1, 1, 2, 3, 2, 1], 'LFU'], expected: 2 },
      { name: '单行 FIFO', args: [1, [1, 1, 2, 2, 1], 'FIFO'], expected: 2 },
      { name: '单行 LRU', args: [1, [1, 1, 2, 2, 1], 'LRU'], expected: 2 },
      { name: '容量足够全部命中', args: [4, [1, 2, 3, 4, 1, 2, 3], 'LRU'], expected: 3 },
    ],
    hints: [
      '用一个数组保存 Cache 中当前的块号，遍历访问序列逐个处理。',
      '命中时：LRU 需要把该块移到数组末尾，LFU 需要把它的计数加 1。',
      '缺失时：未满就追加；已满则按算法选行删除，再追加新块并初始化计数。',
    ],
  },
  quiz: [
    {
      id: 'co-cache-replace-q1',
      stem: 'LRU 替换算法淘汰的是？',
      options: ['最早进入 Cache 的行', '最久未被访问的行', '访问次数最少的行', '随机选择一行'],
      answer: 1,
      explain: 'LRU（Least Recently Used）按最近使用时间淘汰，最久未被访问的行最先被换出。',
      syllabusId: 'C-CO-03-14',
    },
    {
      id: 'co-cache-replace-q2',
      stem: '下列哪种 Cache 映射方式不需要替换算法？',
      options: ['直接映射', '全相联映射', '组相联映射', '以上都需要'],
      answer: 0,
      explain: '直接映射中每个主存块只能放到唯一一行，没有选择余地，因此不需要替换算法。',
      syllabusId: 'C-CO-03-14',
    },
    {
      id: 'co-cache-replace-q3',
      stem: 'FIFO 替换算法在命中时通常会？',
      options: [
        '把命中行移到队尾',
        '保持 Cache 中行的进入顺序不变',
        '淘汰命中行',
        '清零该行的计数器',
      ],
      answer: 1,
      explain: 'FIFO 只按进入顺序淘汰，命中不会改变行的先后次序；只有 LRU 命中才会更新最近使用位置。',
      syllabusId: 'C-CO-03-14',
    },
  ],
};