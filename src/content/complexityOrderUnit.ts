import type { UnitContent } from './types';

const STARTER = `// levels 为复杂度量级名称数组，取值限定为：
// 'O(1)' 'O(log n)' 'O(n)' 'O(n log n)' 'O(n^2)' 'O(n^3)' 'O(2^n)' 'O(n!)'
// 返回按增长速度由小到大排序后的新数组。
function solve(levels) {
  // TODO: 按量级从小到大排序（不要只对字符串做字典序排序）
  return levels;
}
`;

export const complexityOrderUnit: UnitContent = {
  id: 'ds-complexity-order',
  title: '常见复杂度量级排序',
  course: '数据结构',
  chapter: '绪论',
  level: 'basic',
  summary:
    '常见时间复杂度量级由小到大为 O(1) < O(log n) < O(n) < O(n log n) < O(n²) < O(n³) < O(2ⁿ) < O(n!)。大 O 记号忽略常数因子和低阶项，比较时只看 n 足够大时的增长趋势；log 默认以 2 为底。',
  syllabus: [
    {
      syllabusId: 'C-DS-01-08',
      text: '常见复杂度量级排序',
    },
  ],
  explain: {
    paragraphs: [
      '算法的时间复杂度描述输入规模 n 增大时，基本运算执行次数的增长趋势。大 O 记号只保留增长最快的项并忽略常数系数，例如 3n² + 100n + 7 记为 O(n²)。因此比较两个复杂度时，不必纠结具体系数，而要看 n 趋于无穷时谁增长得更快。',
      '常见量级从低到高依次是：O(1) 常数、O(log n) 对数、O(n) 线性、O(n log n) 线性对数、O(n²) 平方、O(n³) 立方、O(2ⁿ) 指数、O(n!) 阶乘。408 中 log 默认以 2 为底，但底数差异只是常数因子，不影响量级排序。',
      '可以用“n 翻倍时运算量如何变化”来直观判断：O(1) 不变；O(log n) 每次只加 1；O(n) 翻倍；O(n log n) 略多于翻倍；O(n²) 变为 4 倍；O(n³) 变为 8 倍；O(2ⁿ) 呈指数爆炸；O(n!) 增长得最快，n 稍大就无法接受。',
      '典型例子：数组按下标访问是 O(1)；有序数组折半查找是 O(log n)；顺序扫描是 O(n)；归并排序、堆排序是 O(n log n)；冒泡、插入、选择等简单排序平均 O(n²)；Floyd 算法是 O(n³)；穷举子集是 O(2ⁿ)；枚举全排列是 O(n!)。',
      '解题时要注意三点：第一，同一量级的不同写法（如 O(n) 与 O(2n)）视为相同；第二，多个量级相加取最高阶，如 O(n²) + O(n log n) = O(n²)；第三，嵌套循环的复杂度是各层循环次数的乘积，而顺序执行的代码段取最大值。',
    ],
    points: [
      '量级由小到大：O(1) < O(log n) < O(n) < O(n log n) < O(n²) < O(n³) < O(2ⁿ) < O(n!)。',
      '大 O 忽略常数因子与低阶项，只保留增长最快的项。',
      'log 默认以 2 为底，换底只会带来常数差异。',
      '顺序执行取最高阶，嵌套循环相乘，并列分支取最大。',
      '指数与阶乘增长极快，n 稍大即不可用，只能处理很小规模。',
    ],
  },
  viz: 'array',
  vizData: {
    cells: [1, 2, 3, 4, 5, 6, 7, 8],
    steps: [
      {
        text: '把常见量级排成一列，格子里的数字表示从低到高的名次，1 最快增长、8 最慢增长。',
        cells: [1, 2, 3, 4, 5, 6, 7, 8],
        highlight: [],
      },
      {
        text: '最低一档是 O(1) 与 O(log n)，输入规模变大时运算量几乎不变或增长极慢。',
        cells: [1, 2, 3, 4, 5, 6, 7, 8],
        highlight: [0, 1],
      },
      {
        text: '中间是线性与线性对数：O(n)、O(n log n)，排序与扫描类算法多落在这一档。',
        cells: [1, 2, 3, 4, 5, 6, 7, 8],
        highlight: [2, 3],
      },
      {
        text: '多项式档：O(n²)、O(n³)，双重与三重循环的典型复杂度。',
        cells: [1, 2, 3, 4, 5, 6, 7, 8],
        highlight: [4, 5],
      },
      {
        text: '最高档是 O(2ⁿ) 与 O(n!)，指数与阶乘增长，只能处理很小规模的问题。',
        cells: [1, 2, 3, 4, 5, 6, 7, 8],
        highlight: [6, 7],
      },
    ],
  },
  exercise: {
    kind: 'function',
    id: 'ds-complexity-order-01',
    title: '按增长速度排列复杂度量级',
    statement:
      "实现 solve(levels)：levels 是由 'O(1)'、'O(log n)'、'O(n)'、'O(n log n)'、'O(n^2)'、'O(n^3)'、'O(2^n)'、'O(n!)' 组成的数组（可能乱序、可能重复、可能为空）。返回按增长速度由小到大排序后的新数组；相同量级保持原有相对顺序即可。不要按字符串字典序排序。",
    entry: 'solve',
    starter: STARTER,
    language: 'js',
    tests: [
      {
        name: '五个乱序量级',
        args: [['O(n^2)', 'O(n)', 'O(log n)', 'O(1)', 'O(n log n)']],
        expected: ['O(1)', 'O(log n)', 'O(n)', 'O(n log n)', 'O(n^2)'],
      },
      {
        name: '高阶量级排序',
        args: [['O(n!)', 'O(2^n)', 'O(n^3)']],
        expected: ['O(n^3)', 'O(2^n)', 'O(n!)'],
      },
      {
        name: '两个量级',
        args: [['O(n)', 'O(1)']],
        expected: ['O(1)', 'O(n)'],
      },
      {
        name: '已含相邻量级',
        args: [['O(n log n)', 'O(n^2)', 'O(n)']],
        expected: ['O(n)', 'O(n log n)', 'O(n^2)'],
      },
      {
        name: '单个量级',
        args: [['O(1)']],
        expected: ['O(1)'],
      },
      {
        name: '空数组',
        args: [[]],
        expected: [],
      },
    ],
    hints: [
      '先给每个量级一个固定名次，再用名次比较，而不是直接比较字符串。',
      '量级顺序：O(1) < O(log n) < O(n) < O(n log n) < O(n^2) < O(n^3) < O(2^n) < O(n!)。',
      '返回新数组，避免直接修改传入的 levels。',
    ],
  },
  quiz: [
    {
      id: 'ds-complexity-order-q1',
      stem: '下列复杂度量级按由小到大排列，正确的是？',
      options: [
        'O(1) < O(n) < O(log n) < O(n²)',
        'O(1) < O(log n) < O(n) < O(n log n) < O(n²)',
        'O(log n) < O(1) < O(n²) < O(n)',
        'O(n) < O(log n) < O(1) < O(n log n)',
      ],
      answer: 1,
      explain:
        '正确顺序是 O(1) < O(log n) < O(n) < O(n log n) < O(n²)；O(1) 最小，n log n 介于 n 与 n² 之间。',
      syllabusId: 'C-DS-01-08',
    },
    {
      id: 'ds-complexity-order-q2',
      stem: '在长度为 n 的有序数组上进行折半查找，其时间复杂度是？',
      options: ['O(1)', 'O(log n)', 'O(n)', 'O(n log n)'],
      answer: 1,
      explain:
        '折半查找每比较一次就把待查区间缩小一半，最多比较约 log₂n 次，因此时间复杂度为 O(log n)。',
      syllabusId: 'C-DS-01-08',
    },
    {
      id: 'ds-complexity-order-q3',
      stem: '当 n 很大时，O(n log n) 与 O(n²) 相比，下列说法正确的是？',
      options: [
        'O(n²) 增长更快，因此 O(n log n) 更优',
        'O(n log n) 增长更快，因此 O(n²) 更优',
        '两者增长一样快',
        '无法比较，必须知道常数因子',
      ],
      answer: 0,
      explain:
        'n log n 除以 n² 等于 log n / n，当 n 很大时趋于 0，说明 n log n 增长更慢，O(n log n) 的算法更优。',
      syllabusId: 'C-DS-01-08',
    },
  ],
};