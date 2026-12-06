import type { UnitContent } from './types';

const STARTER = `// 分析下面代码的语句频度，并给出时间复杂度：
//   sum = 0;
//   for (let i = 1; i <= n; i++)
//     for (let j = 1; j <= i; j++)
//       sum++;
// 参数：n 为问题规模（n >= 0）。
// 返回：[内层 sum++ 的执行次数, 时间复杂度字符串]。
function solve(n) {
  // TODO: 外层 i 从 1 到 n，内层对每个 i 执行 i 次，累加 1+2+...+n
  return [0, 'O(1)'];
}
`;

export const timeComplexityUnit: UnitContent = {
  id: 'ds-time-complexity',
  title: '时间复杂度与大 O 表示法',
  course: '数据结构',
  chapter: '绪论',
  level: 'advanced',
  summary:
    '大 O 表示法只保留最高阶项并忽略常数系数。分析嵌套循环时，外层每取一个值，内层执行次数可能随之变化，需用求和而非简单相乘。',
  syllabus: [
    {
      syllabusId: 'C-DS-01-07',
      text: '时间复杂度：大 O 表示法、语句频度分析、最好/最坏/平均复杂度',
    },
  ],
  explain: {
    paragraphs: [
      '时间复杂度描述算法执行时间随问题规模 n 的增长趋势，记作 T(n)=O(f(n))。大 O 只关心增长的量级：保留最高阶项、忽略常数系数与低阶项。例如 3n²+5n+7 记作 O(n²)，2n 与 100n 都记作 O(n)。',
      '分析语句频度时，顺序执行的语句取最大值，嵌套循环通常相乘；但如果内层循环次数依赖外层变量，就必须求和而不能简单相乘。本单元代码的内层执行次数依次为 1、2、…、n，总频度为 n(n+1)/2。',
      'n(n+1)/2 = (n²+n)/2，最高阶项是 n²，常数系数 1/2 可忽略，因此时间复杂度为 O(n²)。即使 n 很小时频度看起来接近线性，大 O 讨论的是 n 趋于无穷时的增长趋势。',
      '常见量级由小到大为 O(1) < O(log n) < O(n) < O(n log n) < O(n²) < O(n³) < O(2ⁿ) < O(n!)。408 选择题常给出几段循环，要求判断频度或选出正确量级，注意区分并列循环与嵌套循环。',
      '易错点：把内层依赖外层的双层循环误判为 O(n²) 时结论虽对，但频度会算错；把 O(n log n) 与 O(n²) 混淆；忽略“最好/最坏/平均”三种情况。顺序查找最好 O(1)、最坏 O(n)，快速排序最坏 O(n²)、平均 O(n log n)。',
    ],
    points: [
      '大 O 只保留最高阶项并忽略常数系数。',
      '嵌套循环一般相乘，但内层次数依赖外层时要逐项求和。',
      '1+2+…+n = n(n+1)/2，量级为 O(n²)。',
      '顺序查找最好 O(1)、最坏 O(n)；快排平均 O(n log n)、最坏 O(n²)。',
    ],
  },
  viz: 'array',
  vizData: {
    cells: [4, 1, 4, 10],
    steps: [
      { text: 'n=4：i=1 时内层执行 1 次，累计 1。', cells: [4, 1, 1, 1], highlight: [0, 1, 2, 3] },
      { text: 'i=2 执行 2 次，累计 1+2=3。', cells: [4, 2, 2, 3], highlight: [1, 2, 3] },
      { text: 'i=3 执行 3 次，累计 6；i=4 执行 4 次，累计 10。', cells: [4, 4, 4, 10], highlight: [1, 2, 3] },
      { text: '总频度 10 = 4×5/2，最高阶项 n²，故为 O(n²)。', cells: [4, 4, 4, 10], highlight: [0, 3] },
    ],
  },
  exercise: {
    kind: 'function',
    id: 'ds-time-complexity-01',
    title: '计算双层循环的语句频度与复杂度',
    statement:
      '实现 solve(n)：统计下面代码中 sum++ 的执行次数，并返回 [频度, 复杂度字符串]。代码为：for (i=1; i<=n; i++) for (j=1; j<=i; j++) sum++;。n>=0。',
    entry: 'solve',
    starter: STARTER,
    language: 'js',
    tests: [
      { name: 'n=0 时循环不执行', args: [0], expected: [0, 'O(n^2)'] },
      { name: 'n=1', args: [1], expected: [1, 'O(n^2)'] },
      { name: 'n=3', args: [3], expected: [6, 'O(n^2)'] },
      { name: 'n=4', args: [4], expected: [10, 'O(n^2)'] },
      { name: 'n=10', args: [10], expected: [55, 'O(n^2)'] },
      { name: 'n=100', args: [100], expected: [5050, 'O(n^2)'] },
    ],
    hints: [
      '外层 i 从 1 到 n，内层 j 从 1 到 i，因此内层次数依次为 1、2、…、n。',
      '总频度就是等差数列求和 n(n+1)/2。',
      '时间复杂度填字符串 "O(n^2)"，注意括号与指数写法。',
      '可以用循环累加，也可以直接用公式，两者结果必须一致。',
    ],
  },
  quiz: [
    {
      id: 'q1',
      stem: '代码 for (i=1;i<=n;i++) for (j=1;j<=i;j++) sum++; 的时间复杂度是？',
      options: ['O(n)', 'O(n²)', 'O(n log n)', 'O(2ⁿ)'],
      answer: 1,
      explain: '总频度为 1+2+…+n=n(n+1)/2，最高阶项为 n²，所以是 O(n²)。',
      syllabusId: 'C-DS-01-07',
    },
    {
      id: 'q2',
      stem: '大 O 表示法化简 3n²+5n+7 的结果是？',
      options: ['O(3n²)', 'O(n²+n)', 'O(n²)', 'O(15n)'],
      answer: 2,
      explain: '只保留最高阶项并忽略常数系数，得到 O(n²)。',
      syllabusId: 'C-DS-01-07',
    },
    {
      id: 'q3',
      stem: '在长度为 n 的线性表中顺序查找，最坏情况下的时间复杂度是？',
      options: ['O(1)', 'O(log n)', 'O(n)', 'O(n²)'],
      answer: 2,
      explain: '最坏情况需要比较全部 n 个元素，因此为 O(n)。',
      syllabusId: 'C-DS-01-07',
    },
  ],
};