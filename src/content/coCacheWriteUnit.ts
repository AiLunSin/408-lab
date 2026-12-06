import type { UnitContent } from './types';

const STARTER = `// items：若干 Cache 写策略的描述。返回每项属于
// 「写直达」「写回」「写分配」「非写分配」中的哪一种；无法识别返回「未知」。
function solve(items) {
  // TODO: 按关键词区分四种写策略
  return items.map(() => '未知');
}
`;

export const coCacheWriteUnit: UnitContent = {
  id: 'co-cache-write',
  title: 'Cache 写策略：写直达/写回与写分配/非写分配',
  course: '计算机组成原理',
  chapter: '存储系统',
  level: 'advanced',
  summary:
    'Cache 写命中时有写直达和写回两种策略：写直达每次写都同时更新 Cache 与主存，写回只修改 Cache 并置脏位，块被替换时才写回主存。写缺失时又有写分配与非写分配：写分配先把块调入 Cache 再写，非写分配直接写主存。',
  syllabus: [
    {
      syllabusId: 'C-CO-03-15',
      text: 'Cache 写策略（写直达/写回、写分配/非写分配）',
    },
  ],
  explain: {
    paragraphs: [
      'Cache 写策略要分两个层面看：写命中时如何保持 Cache 与主存的一致，以及写缺失时要不要把数据块调入 Cache。这两个层面可以组合使用，常见的搭配是“写直达 + 非写分配”和“写回 + 写分配”。',
      '写直达（Write Through）：每次写命中都同时写 Cache 和主存，主存始终是最新的。优点是实现简单、一致性容易维护；缺点是每次写都要访问主存，写操作开销大，通常配合写缓冲（Write Buffer）减少 CPU 等待。',
      '写回（Write Back）：写命中时只修改 Cache 中的副本，并置“脏位”（Dirty Bit）标记该块已被修改；只有当该块被替换出去时，才把脏块写回主存。优点是减少了写主存的次数；缺点是需要维护脏位，且主存可能暂时是旧数据，多处理机环境下一致性更复杂。',
      '写分配（Write Allocate）：写缺失时，先把包含目标地址的数据块从主存调入 Cache，再在 Cache 中完成写操作。它常与写回配合，因为后续对同一块的写可以命中 Cache。非写分配（No-Write-Allocate，也称写不分配）：写缺失时直接把数据写入主存，不把块调入 Cache。它常与写直达配合，避免为一次写而读入整块。',
      '408 选择题常考策略搭配与特点：写直达 + 非写分配实现简单、主存始终最新；写回 + 写分配减少主存写次数、需要脏位。注意“写分配/非写分配”讨论的是写缺失时的处理，“写直达/写回”讨论的是写命中后如何同步主存，两者不要混为一谈。',
    ],
    points: [
      '写直达：每次写命中都同时写 Cache 与主存，主存始终最新。',
      '写回：写命中只改 Cache 并置脏位，块被替换时才写回主存。',
      '写分配：写缺失时先把块调入 Cache，再在 Cache 中写。',
      '非写分配：写缺失时直接写主存，不调入 Cache。',
      '常见组合：写直达 + 非写分配；写回 + 写分配。',
    ],
  },
  viz: 'array',
  vizData: {
    cells: [0, 1, 2, 3],
    steps: [
      {
        text: '用 0 表示写直达，1 表示写回，2 表示写分配，3 表示非写分配。',
        cells: [0, 1, 2, 3],
        highlight: [0, 1, 2, 3],
      },
      {
        text: '写直达：写命中时 Cache 与主存同时更新，主存始终是最新副本。',
        cells: [0, 1, 2, 3],
        highlight: [0],
      },
      {
        text: '写回：写命中只改 Cache 并置脏位，替换时才把脏块写回主存。',
        cells: [0, 1, 2, 3],
        highlight: [1],
      },
      {
        text: '写分配：写缺失先把块调入 Cache 再写，常与写回搭配。',
        cells: [0, 1, 2, 3],
        highlight: [2],
      },
      {
        text: '非写分配：写缺失直接写主存，不调入 Cache，常与写直达搭配。',
        cells: [0, 1, 2, 3],
        highlight: [3],
      },
    ],
  },
  exercise: {
    kind: 'function',
    id: 'co-cache-write-01',
    title: '归类 Cache 写策略描述',
    statement:
      '实现 solve(items)。items 是若干 Cache 写策略描述组成的数组，返回与输入等长的数组，给出每项所属策略：「写直达」「写回」「写分配」「非写分配」；无法识别的返回「未知」。判定语义：写直达强调每次写「同时写 Cache 和主存」或含「写直达/写穿透/write-through」；写回含「脏位」「替换时写回」或「写回/write-back」；写分配强调写缺失时「先调入 Cache」或含「写分配/write-allocate」；非写分配强调「不调入 Cache」「直接写主存」或含「非写分配/写不分配/no-write-allocate」。注意「非写分配」中虽然含有「写分配」字样，应优先判定为「非写分配」。',
    entry: 'solve',
    starter: STARTER,
    language: 'js',
    tests: [
      {
        name: '四种策略各一条',
        args: [['写直达', '写回', '写分配', '非写分配']],
        expected: ['写直达', '写回', '写分配', '非写分配'],
      },
      {
        name: '同时写 Cache 和主存',
        args: [['每次写操作同时写 Cache 和主存']],
        expected: ['写直达'],
      },
      {
        name: '脏位与替换时写回',
        args: [['为数据块设置脏位，替换时写回主存']],
        expected: ['写回'],
      },
      {
        name: '写缺失先调入块',
        args: [['写缺失时先调入 Cache 再写']],
        expected: ['写分配'],
      },
      {
        name: '写缺失直接写主存',
        args: [['写缺失时直接写主存，不调入 Cache']],
        expected: ['非写分配'],
      },
      {
        name: '英文写直达与写回',
        args: [['write-through', 'write-back']],
        expected: ['写直达', '写回'],
      },
      {
        name: '空数组',
        args: [[]],
        expected: [],
      },
      {
        name: '无法识别返回未知',
        args: [['一段与写策略无关的描述']],
        expected: ['未知'],
      },
    ],
    hints: [
      '先判断非写分配（非写分配/写不分配/no-write-allocate），避免被“写分配”误匹配。',
      '再判断写分配、写直达（写穿透/write-through）、写回（write-back/脏位）。',
      '都不匹配返回「未知」；空输入返回空数组。',
    ],
  },
  quiz: [
    {
      id: 'co-cache-write-q1',
      stem: '写回策略中，Cache 块被修改后如何标记？',
      options: ['置有效位为 0', '置脏位为 1', '立即写回主存', '删除该块'],
      answer: 1,
      explain:
        '写回策略在写命中时只修改 Cache 并置脏位（Dirty Bit）为 1，待该块被替换时才写回主存。',
      syllabusId: 'C-CO-03-15',
    },
    {
      id: 'co-cache-write-q2',
      stem: '写缺失时直接把数据写入主存、不调入 Cache，这种策略称为？',
      options: ['写分配', '非写分配', '写直达', '写回'],
      answer: 1,
      explain:
        '非写分配（No-Write-Allocate，写不分配）在写缺失时直接写主存，不把块调入 Cache；它常与写直达配合。',
      syllabusId: 'C-CO-03-15',
    },
    {
      id: 'co-cache-write-q3',
      stem: '下列哪一组策略搭配最常见且逻辑一致？',
      options: [
        '写直达 + 写分配',
        '写回 + 非写分配',
        '写直达 + 非写分配，写回 + 写分配',
        '写回 + 写直达',
      ],
      answer: 2,
      explain:
        '写直达常与非写分配搭配，避免为一次写而读入整块；写回常与写分配搭配，使后续对同一块的写能命中 Cache。',
      syllabusId: 'C-CO-03-15',
    },
  ],
};