import type { UnitContent } from './types';

const STARTER = `// 返回顺序表中下标为 index 的元素的存储地址；越界返回 -1。
// base 是首元素地址，elemSize 是每个元素占用的字节数，n 是元素个数。
// 顺序表地址连续：address = base + index * elemSize（下标从 0 开始）。
function solve(base, elemSize, n, index) {
  // TODO: 先判断 index 是否在 [0, n) 内，再计算地址
  return -1;
}
`;

export const seqListAddressUnit: UnitContent = {
  id: 'ds-seq-list-address',
  title: '顺序表的存储结构与随机存取',
  course: '数据结构',
  chapter: '线性表',
  level: 'basic',
  summary:
    '顺序表用一组地址连续的存储单元依次存放线性表元素，逻辑相邻即物理相邻。第 i 个元素的地址可由首地址直接算出：LOC(ai) = LOC(a1) + (i-1)×L，因此按位访问是 O(1) 随机存取。',
  syllabus: [
    {
      syllabusId: 'C-DS-02-02',
      text: '顺序表的存储结构：用连续地址存储，支持随机存取（按位访问 O(1)）',
    },
  ],
  explain: {
    paragraphs: [
      '顺序表是线性表的顺序存储实现：用一组地址连续的存储单元，按元素在线性表中的逻辑次序依次存放各元素。因为存储单元连续，逻辑上相邻的两个元素在物理位置上也相邻，这就是“逻辑相邻即物理相邻”。',
      '设首元素 a1 的存储地址为 LOC(a1)，每个元素占用 L 个字节，则第 i 个元素 ai 的地址为 LOC(ai) = LOC(a1) + (i-1)×L（位序 i 从 1 开始）。若改用从 0 开始的下标 index，公式就是 address = base + index×elemSize，其中 base 是首元素地址。',
      '地址能由公式直接计算，意味着无论访问第几个元素，都只需一次乘加运算，时间与元素个数 n 无关，这就是随机存取，时间复杂度 O(1)。顺序表因此支持按下标高效访问，这是链表不具备的能力。',
      '代价在于插入和删除：为了保持元素连续，插入第 i 个元素要把 i 之后的所有元素后移，删除则要前移，平均移动约 n/2 个元素，时间复杂度 O(n)。此外顺序表需要一块连续的存储空间，容量固定时扩容要整体搬迁。',
      '使用下标访问时必须检查边界：合法下标范围是 0 ≤ index < n。越界访问在 C 语言中不会自动报错，可能读到其他变量甚至崩溃，所以实现按位访问时应先判断 index 是否在 [0, n) 内，越界时按约定返回 -1。',
    ],
    points: [
      '顺序表用连续存储单元按逻辑次序存放元素，逻辑相邻即物理相邻。',
      '地址公式：LOC(ai) = LOC(a1) + (i-1)×L；0 起下标为 base + index×elemSize。',
      '随机存取 O(1)：地址可直接计算，访问时间与 n 无关。',
      '插入删除平均移动约 n/2 个元素，时间复杂度 O(n)，且需要连续空间。',
      '按下标访问前必须检查 0 ≤ index < n，越界要按约定处理。',
    ],
  },
  viz: 'array',
  vizData: {
    cells: [1000, 1004, 1008, 1012],
    steps: [
      {
        text: '顺序表首地址 base = 1000，每个元素占 4 字节，4 个元素在内存中连续排列。',
        cells: [1000, 1004, 1008, 1012],
        highlight: [],
      },
      {
        text: '下标 0：address = 1000 + 0×4 = 1000，直接定位到首元素。',
        cells: [1000, 1004, 1008, 1012],
        highlight: [0],
      },
      {
        text: '下标 1：1000 + 1×4 = 1004；下标 2：1000 + 2×4 = 1008。',
        cells: [1000, 1004, 1008, 1012],
        highlight: [1, 2],
      },
      {
        text: '下标 3：1000 + 3×4 = 1012，仍是一次乘加，时间复杂度 O(1)。',
        cells: [1000, 1004, 1008, 1012],
        highlight: [3],
      },
      {
        text: '若 n = 4，下标 4 已越界（合法范围 0~3），应返回 -1 而不是继续计算地址。',
        cells: [1000, 1004, 1008, 1012],
        highlight: [],
      },
    ],
  },
  exercise: {
    kind: 'function',
    id: 'ds-seq-list-address-01',
    title: '计算顺序表元素的存储地址',
    statement:
      '实现 solve(base, elemSize, n, index)。base 是顺序表首元素地址，elemSize 是每个元素占用的字节数，n 是当前元素个数，index 是从 0 开始的元素下标。合法下标（0 ≤ index < n）返回该元素的存储地址 base + index × elemSize；下标越界（index < 0 或 index ≥ n）返回 -1。要求返回一个数字。',
    entry: 'solve',
    starter: STARTER,
    language: 'js',
    tests: [
      { name: '首元素地址就是 base', args: [1000, 4, 5, 0], expected: 1000 },
      { name: '第 3 个元素（下标 2）', args: [1000, 4, 5, 2], expected: 1008 },
      { name: '末元素（下标 n-1）', args: [2000, 8, 10, 9], expected: 2072 },
      { name: '下标等于 n 越界', args: [1000, 4, 5, 5], expected: -1 },
      { name: '负下标越界', args: [1000, 4, 5, -1], expected: -1 },
      { name: '空表任何下标都越界', args: [1000, 4, 0, 0], expected: -1 },
      { name: '单元素表', args: [500, 2, 1, 0], expected: 500 },
      { name: '大下标但仍合法', args: [64, 16, 100, 99], expected: 1648 },
    ],
    hints: [
      '先判断 index < 0 或 index >= n，越界直接返回 -1。',
      '地址计算用 base + index * elemSize，下标从 0 开始。',
      '注意不要写成 base + index * elemSize + elemSize，那会多偏移一个元素。',
    ],
  },
  quiz: [
    {
      id: 'ds-seq-list-address-q1',
      stem: '顺序表按下标访问第 i 个元素的时间复杂度是？',
      options: ['O(1)', 'O(log n)', 'O(n)', 'O(n²)'],
      answer: 0,
      explain: '顺序表地址连续，可由 base + index×elemSize 直接计算地址，访问时间与元素个数无关，因此是 O(1) 随机存取。',
      syllabusId: 'C-DS-02-02',
    },
    {
      id: 'ds-seq-list-address-q2',
      stem: '设首元素地址为 LOC(a1)，每个元素占 L 字节，则第 i 个元素（位序从 1 开始）的地址是？',
      options: [
        'LOC(a1) + i×L',
        'LOC(a1) + (i-1)×L',
        'LOC(a1) + (i+1)×L',
        'LOC(a1) + i',
      ],
      answer: 1,
      explain: '首元素 a1 之前没有元素，第 i 个元素前面有 i-1 个元素，因此地址为 LOC(a1) + (i-1)×L。',
      syllabusId: 'C-DS-02-02',
    },
    {
      id: 'ds-seq-list-address-q3',
      stem: '与链表相比，顺序表最突出的优点是？',
      options: [
        '插入删除不需要移动元素',
        '支持 O(1) 随机存取且存储密度高',
        '结点可以分散存放在任意位置',
        '容量可以随意动态扩展而不搬迁',
      ],
      answer: 1,
      explain: '顺序表地址连续，支持按下标 O(1) 随机存取，且不需要指针域，存储密度高；插入删除要移动元素、扩容要搬迁是其缺点。',
      syllabusId: 'C-DS-02-02',
    },
  ],
};