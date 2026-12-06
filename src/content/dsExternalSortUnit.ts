import type { UnitContent } from './types';

const STARTER = `// k 路外部归并排序的归并趟数：r 为初始归并段数，k 为归并路数。
// 返回把 r 个有序段归并成 1 个有序段所需的趟数；r <= 1 时返回 0。
function solve(r, k) {
  // TODO: 每趟把段数从 r 缩小为 ceil(r / k)，统计多少趟后变为 1
  return 0;
}
`;

export const dsExternalSortUnit: UnitContent = {
  id: 'ds-external-sort',
  title: '外部排序：多路归并与最佳归并树',
  course: '数据结构',
  chapter: '排序',
  level: 'advanced',
  summary:
    '外部排序先由内存生成若干初始归并段，再做多路归并。k 路归并每趟把段数缩小为 ceil(r/k)，归并趟数为 ceil(log_k r)；增加归并路数可减少趟数与 I/O，但受内存缓冲限制。败者树让 k 路选最小的比较次数降为 log2(k)，最佳归并树用哈夫曼思想使带权路径长度最小。',
  syllabus: [
    {
      syllabusId: 'C-DS-08-11',
      text: '外部排序：多路归并、败者树、置换-选择排序、最佳归并树',
    },
  ],
  explain: {
    paragraphs: [
      '外部排序处理的数据量大于内存，不能一次全部装入，需要借助外存。它通常分两个阶段：第一阶段把待排文件分成若干块读入内存排序，写回外存形成若干初始归并段（run）；第二阶段对这些有序段反复做多路归并，直到合并成一个完整的有序文件。',
      'k 路归并每次从 k 个有序段中取最小记录输出，因此每趟归并后段数变为 ceil(r/k)（r 为当前段数）。把 r 个段归并成 1 个段所需的趟数为 ceil(log_k r)，即不断令 r = ceil(r/k) 直到 r = 1。每趟都要把全部数据读入、写出一次，所以归并趟数直接决定外存 I/O 次数。',
      '增加归并路数 k 能减少归并趟数，从而减少 I/O；但 k 越大，归并时需要的内存缓冲区越多，k 受可用内存限制。败者树（loser tree）是 k 路归并的常用数据结构，它用完全二叉树记录各段当前最小值的“败者”，每次只需沿一条路径比较 log2(k) 次就能选出新的最小值，把朴素的 O(k) 比较降为 O(log2 k)。',
      '置换-选择排序（replacement selection）用于生成更长的初始归并段：在内存工作区未满时不断读入记录，输出当前最小值；当新读入记录比刚输出值还小时，它不能进入当前段，暂存在工作区等待下一段。这样生成的初始段平均长度约为 2W（W 为工作区可容纳记录数），可显著减少初始段数目。',
      '当各初始归并段长度不等时，先归并短段、后归并长段可以减少总读写量，这就是最佳归并树：把各段长度作为叶子权值，构造 k 叉哈夫曼树，使带权路径长度（总 I/O）最小。若叶子数不足以构成严格 k 叉树，需要补若干长度为 0 的虚段，补段数为 (k-1 - (r-1) mod (k-1)) mod (k-1)。408 常考归并趟数、I/O 次数、败者树比较次数和虚段数量。',
    ],
    points: [
      '外部排序 = 生成初始归并段 + 多路归并两个阶段。',
      'k 路归并每趟段数变为 ceil(r/k)，归并趟数为 ceil(log_k r)。',
      '归并趟数决定 I/O 次数；增大 k 可减少趟数，但受内存缓冲限制。',
      '败者树使 k 路选最小的比较次数为 O(log2 k)。',
      '最佳归并树按 k 叉哈夫曼构造，段数不足时补长度为 0 的虚段。',
    ],
  },
  viz: 'array',
  vizData: {
    cells: [9, 9, 3, 3, 1],
    steps: [
      {
        text: '以 9 个初始归并段、3 路归并为例，当前段数 r=9。',
        cells: [9],
        highlight: [0],
      },
      {
        text: '第 1 趟每 3 个段合并成 1 个，段数变为 ceil(9/3)=3。',
        cells: [9, 3],
        highlight: [1],
      },
      {
        text: '第 2 趟继续 3 路归并，段数变为 ceil(3/3)=1，归并结束。',
        cells: [9, 3, 1],
        highlight: [2],
      },
      {
        text: '共需 2 趟，恰好等于 ceil(log_3 9)=2；每趟读写全部数据一次。',
        cells: [9, 3, 1],
        highlight: [1, 2],
      },
      {
        text: '若改为 9 路归并，段数 9 一趟即变为 1，但需要 9 个输入缓冲区。',
        cells: [9, 1],
        highlight: [1],
      },
    ],
  },
  exercise: {
    kind: 'function',
    id: 'ds-external-sort-01',
    title: '计算 k 路归并的趟数',
    statement:
      '实现 solve(r, k)。r 为初始归并段数（非负整数），k 为归并路数（k >= 2 的整数）。' +
      '每趟把当前 r 个有序段按每 k 个一组归并，段数变为 ceil(r/k)。请返回把 r 个段归并成 1 个段所需的趟数；r <= 1 时返回 0。' +
      '例如 r=9、k=3 时，9→3→1，共 2 趟。',
    entry: 'solve',
    starter: STARTER,
    language: 'js',
    tests: [
      { name: '单段无需归并', args: [1, 2], expected: 0 },
      { name: '两段二路归并', args: [2, 2], expected: 1 },
      { name: '三段二路归并', args: [3, 2], expected: 2 },
      { name: '五段二路归并', args: [5, 2], expected: 3 },
      { name: '九段三路归并', args: [9, 3], expected: 2 },
      { name: '十段三路归并', args: [10, 3], expected: 3 },
      { name: '百段十路归并', args: [100, 10], expected: 2 },
      { name: '八段四路归并', args: [8, 4], expected: 2 },
    ],
    hints: [
      '维护 passes=0，当 r>1 时反复令 r=Math.ceil(r/k)，并将 passes 加 1。',
      '这正是以 k 为底取对数再向上取整的整数写法，避免浮点误差。',
      'r=0 或 r=1 时已经只有不超过一个段，趟数为 0。',
    ],
  },
  quiz: [
    {
      id: 'ds-external-sort-q1',
      stem: '把 r 个初始归并段做 k 路归并，所需归并趟数是？',
      options: ['ceil(log_k r)', 'ceil(log_r k)', 'r/k 向下取整', 'k 趟'],
      answer: 0,
      explain: '每趟段数变为 ceil(r/k)，因此趟数为 ceil(log_k r)；例如 9 段 3 路归并只需 2 趟。',
      syllabusId: 'C-DS-08-11',
    },
    {
      id: 'ds-external-sort-q2',
      stem: '败者树在 k 路归并中的主要作用是？',
      options: [
        '把数据压缩存储',
        '减少每次选出最小记录的比较多，达到 O(log2 k)',
        '把 k 路归并变成两路归并',
        '消除所有外存 I/O',
      ],
      answer: 1,
      explain:
        '败者树用完全二叉树记录比较过程，每次调整只沿一条根到叶的路径比较 log2(k) 次，比每次线性扫描 k 个段更快。',
      syllabusId: 'C-DS-08-11',
    },
    {
      id: 'ds-external-sort-q3',
      stem: '构造最佳归并树时，若 3 路归并、初始段数 r=8，需要补充几个长度为 0 的虚段？',
      options: ['0 个', '1 个', '2 个', '3 个'],
      answer: 1,
      explain:
        '补虚段数为 (k-1 - (r-1) mod (k-1)) mod (k-1) = (2 - 7 mod 2) mod 2 = 1，补 1 个虚段才能构成严格 3 叉哈夫曼树。',
      syllabusId: 'C-DS-08-11',
    },
  ],
};