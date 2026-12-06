import type { UnitContent } from './types';

const STARTER = `// keys 是待散列的关键字数组，tableSize 是散列表长度。
// 用除留余数法 h(key) = key mod tableSize 计算每个关键字的散列地址。
// 返回与 keys 等长的地址数组；负数按数学取模，结果应落在 [0, tableSize-1]。
function solve(keys, tableSize) {
  // TODO: 对每个 key 取模，并把负余数调整到非负范围
  return [];
}
`;

export const dsHashModUnit: UnitContent = {
  id: 'ds-hash-mod',
  title: '散列函数构造：除留余数法',
  course: '数据结构',
  chapter: '查找',
  level: 'advanced',
  summary:
    '除留余数法取关键字对某个不大于散列表长的整数取模，得到散列地址。模数通常选不大于表长的最大质数，以减少关键字与模数公因子造成的聚集，使地址分布更均匀。',
  syllabus: [
    {
      syllabusId: 'C-DS-07-10',
      text: '散列函数构造：除留余数法、直接定址法、数字分析法、平方取中法、折叠法',
    },
  ],
  explain: {
    paragraphs: [
      '散列（哈希）函数把关键字映射为散列表中的地址，理想情况下不同关键字应尽量均匀地分布到不同地址。由于地址空间通常小于关键字集合，冲突不可避免，散列函数设计的目标是减少冲突并让计算尽量简单。',
      '除留余数法是最常用的构造方法：h(key) = key mod p，其中 p 是模数。若散列表长度为 m，通常取 p 为不大于 m 的最大质数。选择质数可以降低关键字与 p 存在公因子的概率，避免大量关键字被映射到少数地址上。',
      '例如表长 m = 8 时，可取 p = 7。关键字 12、25、38、15 的地址分别为 12 mod 7 = 5、25 mod 7 = 4、38 mod 7 = 3、15 mod 7 = 1。若 p 取 8，则所有偶数关键字都会落到偶数地址，分布明显变差。',
      '编程实现时要注意负数取模：许多语言中 −1 mod 7 的结果是 −1 而不是 6。若关键字可能为负，应先用 ((key % p) + p) % p 把余数调整到 [0, p−1] 区间。',
      '除留余数法之外，还有直接定址法（h(key) = a × key + b）、数字分析法（挑选分布均匀的若干位）、平方取中法（取平方值的中间几位）和折叠法（把关键字分段相加）。实际选择取决于关键字集合的分布特点。',
    ],
    points: [
      '除留余数法：h(key) = key mod p。',
      'p 通常取不大于散列表长的最大质数，以减少冲突与聚集。',
      '地址必须落在 [0, p−1]；负数要用 ((key % p) + p) % p 修正。',
      '直接定址、数字分析、平方取中、折叠法都是常见的散列函数构造方法。',
      '散列函数无法完全避免冲突，还需配合开放定址或链地址等冲突处理方法。',
    ],
  },
  viz: 'array',
  vizData: {
    cells: [12, 5, 25, 4, 38, 3, 15, 1],
    steps: [
      {
        text: '表长 m = 8，取不大于 8 的最大质数 p = 7 作为模数。',
        cells: [12, 5],
        highlight: [0, 1],
      },
      {
        text: 'key = 12：12 mod 7 = 5，散列地址为 5。',
        cells: [12, 5, 25, 4],
        highlight: [0, 1],
      },
      {
        text: 'key = 25：25 mod 7 = 4，散列地址为 4。',
        cells: [12, 5, 25, 4, 38, 3],
        highlight: [2, 3],
      },
      {
        text: 'key = 38：38 mod 7 = 3，散列地址为 3。',
        cells: [12, 5, 25, 4, 38, 3, 15, 1],
        highlight: [4, 5],
      },
      {
        text: 'key = 15：15 mod 7 = 1，散列地址为 1。四个地址依次为 5、4、3、1。',
        cells: [12, 5, 25, 4, 38, 3, 15, 1],
        highlight: [6, 7],
      },
    ],
  },
  exercise: {
    kind: 'function',
    id: 'ds-hash-mod-01',
    title: '用除留余数法计算散列地址',
    statement:
      '实现 solve(keys, tableSize)。keys 是关键字数组，tableSize 是散列表长度。对每个关键字用除留余数法计算散列地址 key mod tableSize，并返回与 keys 等长的地址数组。若 key 为负数，按数学取模处理，保证地址落在 [0, tableSize−1]。tableSize 为正整数。',
    entry: 'solve',
    starter: STARTER,
    language: 'js',
    tests: [
      { name: '常规关键字', args: [[12, 25, 38, 15], 7], expected: [5, 4, 3, 1] },
      { name: '空数组', args: [[], 7], expected: [] },
      { name: '取模后都为 0', args: [[0, 7, 14], 7], expected: [0, 0, 0] },
      { name: '负数关键字', args: [[-1, -7, -8], 7], expected: [6, 0, 6] },
      { name: '单个关键字', args: [[100], 13], expected: [9] },
      { name: '表长为 1', args: [[1, 2, 3], 1], expected: [0, 0, 0] },
      { name: '表长为 4 时的偶数关键字', args: [[10, 20, 30, 40], 4], expected: [2, 0, 2, 0] },
      { name: '关键字小于表长', args: [[5], 10], expected: [5] },
    ],
    hints: [
      '直接用 key % tableSize 得到余数，再统一处理负余数。',
      '负余数修正公式：((key % tableSize) + tableSize) % tableSize。',
      '用 map 依次处理每个关键字即可。',
    ],
  },
  quiz: [
    {
      id: 'ds-hash-mod-q1',
      stem: '除留余数法的散列函数形式是？',
      options: ['h(key) = key mod p', 'h(key) = key + p', 'h(key) = key × p', 'h(key) = key / p 取整'],
      answer: 0,
      explain: '除留余数法用关键字除以模数 p 的余数作为散列地址，即 h(key) = key mod p。',
      syllabusId: 'C-DS-07-10',
    },
    {
      id: 'ds-hash-mod-q2',
      stem: '除留余数法中，模数 p 通常如何选取？',
      options: [
        '取任意偶数',
        '取不大于表长的最大质数',
        '取大于表长的任意整数',
        '固定取 2 的幂',
      ],
      answer: 1,
      explain: 'p 取不大于表长的最大质数，可减少关键字与模数的公因子，使散列地址分布更均匀。',
      syllabusId: 'C-DS-07-10',
    },
    {
      id: 'ds-hash-mod-q3',
      stem: '下列哪一项不是常见的散列函数构造方法？',
      options: ['直接定址法', '平方取中法', '折叠法', '折半查找法'],
      answer: 3,
      explain: '折半查找是一种查找算法，不是散列函数构造方法；直接定址、平方取中、折叠法都属于构造散列函数的方法。',
      syllabusId: 'C-DS-07-10',
    },
  ],
};