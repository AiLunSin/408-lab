import type { UnitContent } from './types';

const STARTER = `// 顺序查找的平均查找长度（ASL）。
// weights[i] 是第 i+1 个位置被查找的次数，总查找次数 total = sum(weights)。
// 成功 ASL = sum((i+1) * weights[i]) / total，返回约分后的 [分子, 分母]。
// 无哨兵时失败 ASL = n，本题 n = weights.length。
// 返回 [numerator, denominator, failAsl]。
function solve(weights) {
  // TODO: 计算加权比较次数总和、总次数并约分
  return [0, 0, 0];
}
`;

export const searchAslUnit: UnitContent = {
  id: 'ds-search-asl',
  title: '查找基本概念与顺序查找 ASL',
  course: '数据结构',
  chapter: '查找',
  level: 'basic',
  summary:
    '查找表分静态与动态两类；平均查找长度 ASL = Σp_i c_i 是衡量查找效率的核心指标。顺序查找等概率成功时 ASL=(n+1)/2，无哨兵失败时 ASL=n；加权查找时按各位置查找次数计算加权平均并约分。',
  syllabus: [
    {
      syllabusId: 'C-DS-07-01',
      text: '查找基本概念：关键字、查找表、静态/动态查找表、平均查找长度 ASL',
    },
  ],
  explain: {
    paragraphs: [
      '查找就是在查找表中找出关键字等于给定值的记录。查找表按允许的操作分为静态查找表（只做查找，不插入、不删除）和动态查找表（查找过程中允许插入和删除）。关键字是记录中能唯一标识该记录的数据项。',
      '衡量查找效率的核心指标是平均查找长度 ASL（Average Search Length）：ASL = Σ p_i·c_i，其中 p_i 是查找第 i 个记录的概率，c_i 是找到它所需的比较次数。ASL 越小，查找算法平均越快。',
      '顺序查找从表的一端开始逐个比较，直到找到或走到表尾。若表长为 n、各记录等概率被查找（p_i = 1/n），成功查找的 ASL = (1/n)Σi = (n+1)/2。例如 n=10 时 ASL=5.5。',
      '若给出各位置的查找次数 weights[i]，总查找次数 total = Σweights[i]，则成功 ASL = Σ(i+1)·weights[i] / total。结果通常应约分成最简分数，便于精确比较。',
      '失败查找的 ASL：无哨兵时，每个失败查找都要与表中全部 n 个记录比较一次，因此 ASL失败 = n；若设置哨兵，比较次数为 n+1。顺序查找的优点是简单、对存储结构无要求，顺序表和链表都能用；缺点是平均比较次数多，时间复杂度 O(n)。',
    ],
    points: [
      'ASL = Σp_i·c_i，是查找算法的平均比较次数。',
      '静态查找表不插入删除，动态查找表允许插入删除。',
      '等概率顺序查找成功 ASL = (n+1)/2。',
      '无哨兵顺序查找失败 ASL = n；有哨兵为 n+1。',
      '加权查找按 Σ(i+1)·weights[i] / Σweights[i] 计算。',
    ],
  },
  viz: 'array',
  vizData: {
    cells: [4, 1, 6, 5, 2],
    steps: [
      {
        text: '表长 n=2，weights=[4,1]：第 1 个位置被查找 4 次，第 2 个位置被查找 1 次。',
        cells: [4, 1, 0, 0, 0],
        highlight: [0, 1],
      },
      {
        text: '加权比较次数 = 1×4 + 2×1 = 6。',
        cells: [4, 1, 6, 0, 0],
        highlight: [2],
      },
      {
        text: '总查找次数 = 4 + 1 = 5。',
        cells: [4, 1, 6, 5, 0],
        highlight: [3],
      },
      {
        text: '成功 ASL = 6/5（已是最简分数）。',
        cells: [4, 1, 6, 5, 2],
        highlight: [4],
      },
      {
        text: '无哨兵失败查找要走完整表，ASL失败 = n = 2。',
        cells: [4, 1, 6, 5, 2],
        highlight: [0, 1],
      },
    ],
  },
  exercise: {
    kind: 'function',
    id: 'ds-search-asl-01',
    title: '计算顺序查找的加权成功 ASL 与失败 ASL',
    statement:
      '实现 solve(weights)：weights[i] 是顺序表中第 i+1 个位置被查找的次数，保证 Σweights > 0。成功 ASL = Σ(i+1)×weights[i] ÷ Σweights[i]，把结果约分成最简分数返回 [numerator, denominator]。无哨兵时每个失败查找都要比较完整个表，失败 ASL = n，其中 n = weights.length。最终返回 [numerator, denominator, failAsl]。',
    entry: 'solve',
    starter: STARTER,
    language: 'js',
    tests: [
      { name: '三个位置各查 1 次', args: [[1, 1, 1]], expected: [2, 1, 3] },
      { name: 'weights=[4,1]', args: [[4, 1]], expected: [6, 5, 2] },
      { name: 'weights=[2,3,5]', args: [[2, 3, 5]], expected: [23, 10, 3] },
      { name: 'weights=[1,2,3,4]', args: [[1, 2, 3, 4]], expected: [3, 1, 4] },
      { name: '只有一个元素', args: [[5]], expected: [1, 1, 1] },
      { name: '首元素从未被查找', args: [[0, 1, 1]], expected: [5, 2, 3] },
    ],
    hints: [
      '加权比较次数 = Σ(i+1)×weights[i]，总次数 = Σweights[i]。',
      '用最大公约数把分子分母约到最简。',
      '失败 ASL 就是表长 n（本题不设哨兵）。',
      '返回三个整数 [分子, 分母, 失败 ASL]。',
    ],
  },
  quiz: [
    {
      id: 'ds-search-asl-q1',
      stem: '长度为 10 的顺序表采用顺序查找，各记录等概率被查找，成功查找的平均查找长度约为？',
      options: ['5', '5.5', '10', '11'],
      answer: 1,
      explain: '等概率时 ASL成功 = (n+1)/2 = (10+1)/2 = 5.5。',
      syllabusId: 'C-DS-07-01',
    },
    {
      id: 'ds-search-asl-q2',
      stem: '无哨兵的顺序查找，查找失败时的平均查找长度（表长为 n）等于？',
      options: ['1', 'n/2', 'n', 'n+1'],
      answer: 2,
      explain: '失败查找必须与表中全部 n 个记录各比较一次，所以 ASL失败 = n；有哨兵时才为 n+1。',
      syllabusId: 'C-DS-07-01',
    },
    {
      id: 'ds-search-asl-q3',
      stem: '关于静态查找表与动态查找表，下列说法正确的是？',
      options: [
        '静态查找表在查找时不能插入或删除记录',
        '动态查找表的存储空间一定固定不变',
        '静态查找表只能用顺序存储',
        '动态查找表不允许查找操作',
      ],
      answer: 0,
      explain: '静态查找表只支持查找，不插入删除；动态查找表在查找过程中允许插入和删除。',
      syllabusId: 'C-DS-07-01',
    },
  ],
};