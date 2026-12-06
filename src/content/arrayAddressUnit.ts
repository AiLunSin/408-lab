import type { UnitContent } from './types';

const STARTER = `// 二维数组的地址映射（下标从 0 开始）：
// order = 'row' 表示行优先，order = 'col' 表示列优先；
// base 为首元素 a[0][0] 的地址，rows 为行数，cols 为列数，
// elemSize 为每个元素占用的字节数。
// 返回 a[i][j] 的存储地址。
function solve(order, base, i, j, rows, cols, elemSize) {
  // TODO: 行优先先数完前 i 行，再数第 i 行前 j 个元素；
  //       列优先先数完前 j 列，再数第 j 列前 i 个元素。
  return base;
}
`;

export const arrayAddressUnit: UnitContent = {
  id: 'ds-array-address',
  title: '二维数组的存储与地址映射',
  course: '数据结构',
  chapter: '栈、队列和数组',
  level: 'advanced',
  summary:
    '二维数组在内存中只能线性排列，因此需要约定存储次序。行优先按“一行一行”存放，列优先按“一列一列”存放；地址由首地址加上前面元素的个数乘以元素大小得到。',
  syllabus: [
    {
      syllabusId: 'C-DS-03-10',
      text: '二维数组的行优先/列优先存储与地址映射公式',
    },
  ],
  explain: {
    paragraphs: [
      '二维数组 a[m][n] 有 m 行 n 列，但计算机内存是一维线性的，必须把二维下标映射到一维地址。Loc(a[i][j]) 表示元素 a[i][j] 的存储地址，Loc(a[0][0]) 称为数组的首地址（基址）。',
      '行优先（Row-major）先存第 0 行，再存第 1 行……同一行内下标递增。在 a[i][j] 之前共有 i 个整行（m 列）和本行的 j 个元素，共 i×n + j 个元素，所以 Loc(a[i][j]) = Loc(a[0][0]) + (i×n + j)×L，其中 L 为每个元素占用的字节数。',
      '列优先（Column-major）先存第 0 列，再存第 1 列……同一列内下标递增。在 a[i][j] 之前共有 j 个整列（m 行）和本列的 i 个元素，共 j×m + i 个元素，所以 Loc(a[i][j]) = Loc(a[0][0]) + (j×m + i)×L。',
      '注意公式与下标起点强相关：本单元约定下标从 0 开始。若题目下标从 1 开始，行优先公式变为 Loc(a[i][j]) = Loc(a[1][1]) + ((i−1)×n + (j−1))×L，计算前务必先确认起点，避免差一错误。',
      '常见考法：给定基址、行列数、元素大小和某个下标，求地址；或反过来由地址反推下标。C 语言多维数组按行优先存储，Fortran 按列优先存储，这是两种映射的典型代表。',
    ],
    points: [
      '行优先：Loc(a[i][j]) = base + (i×cols + j)×L。',
      '列优先：Loc(a[i][j]) = base + (j×rows + i)×L。',
      'base 是 a[0][0] 的地址，L 是单个元素的字节数。',
      '公式中的 rows/cols 分别是总行数、总列数，别用反。',
      '下标从 1 开始时公式需整体减 1，先确认起点再套公式。',
    ],
  },
  viz: 'array',
  vizData: {
    cells: [1000, 3, 4, 4, 1, 2, 1036],
    steps: [
      {
        text: '示例：a[3][4]，首地址 1000，每个元素 4 字节，求 a[1][2]。',
        cells: [1000, 3, 4, 4, 1, 2, 0],
        highlight: [0, 1, 2, 3, 4, 5],
      },
      {
        text: '行优先：a[1][2] 前面有 1 个整行（4 个元素）和 2 个元素，共 1×4+2=6 个元素。',
        cells: [1000, 3, 4, 4, 1, 2, 6],
        highlight: [4, 5, 6],
      },
      {
        text: '地址 = 1000 + 6×4 = 1024。',
        cells: [1000, 3, 4, 4, 1, 2, 1024],
        highlight: [0, 6],
      },
      {
        text: '列优先：a[1][2] 前面有 2 个整列（每列 3 个元素）和 1 个元素，地址 = 1000 + (2×3+1)×4 = 1028。',
        cells: [1000, 3, 4, 4, 1, 2, 1028],
        highlight: [1, 4, 5, 6],
      },
    ],
  },
  exercise: {
    kind: 'function',
    id: 'ds-array-address-01',
    title: '实现二维数组地址映射',
    statement:
      "实现 solve(order, base, i, j, rows, cols, elemSize)：order 为 'row' 表示行优先、'col' 表示列优先；base 为首元素 a[0][0] 的地址；i、j 为从 0 开始的行、列下标；rows、cols 为数组的行数与列数；elemSize 为每个元素的字节数。返回 a[i][j] 的存储地址（整数）。",
    entry: 'solve',
    starter: STARTER,
    language: 'js',
    tests: [
      { name: '行优先 a[2][3]，4×5 数组', args: ['row', 100, 2, 3, 4, 5, 4], expected: 152 },
      { name: '列优先 a[2][3]，4×5 数组', args: ['col', 100, 2, 3, 4, 5, 4], expected: 156 },
      { name: '行优先首元素等于基址', args: ['row', 2000, 0, 0, 3, 6, 2], expected: 2000 },
      { name: '列优先 a[2][1]，3 行 6 列', args: ['col', 2000, 2, 1, 3, 6, 2], expected: 2010 },
      { name: '行优先 a[3][4]，元素 1 字节', args: ['row', 0, 3, 4, 5, 8, 1], expected: 28 },
      { name: '列优先 a[1][2]，元素 8 字节', args: ['col', 500, 1, 2, 2, 3, 8], expected: 540 },
    ],
    hints: [
      "先判断 order：'row' 时前面元素个数为 i×cols + j。",
      "order 为 'col' 时前面元素个数为 j×rows + i。",
      '地址 = base + 前面元素个数 × elemSize。',
      '注意 rows 与 cols 别用反，i 与 j 也别对调。',
    ],
  },
  quiz: [
    {
      id: 'q1',
      stem: '二维数组 a[m][n] 按行优先存储，下标从 0 开始，Loc(a[i][j]) 等于？',
      options: [
        'Loc(a[0][0]) + (i×m + j)×L',
        'Loc(a[0][0]) + (i×n + j)×L',
        'Loc(a[0][0]) + (j×m + i)×L',
        'Loc(a[0][0]) + (j×n + i)×L',
      ],
      answer: 1,
      explain: '行优先先存前 i 个整行，每行 n 个元素，再加上本行前 j 个元素，共 i×n+j 个。',
      syllabusId: 'C-DS-03-10',
    },
    {
      id: 'q2',
      stem: '数组 a[4][5]，首地址 100，每个元素 4 字节，按列优先存储时 a[2][3] 的地址是？',
      options: ['152', '156', '164', '168'],
      answer: 1,
      explain: '列优先前面有 3 个整列，每列 4 个元素，再加 2 个：100+(3×4+2)×4=156。',
      syllabusId: 'C-DS-03-10',
    },
    {
      id: 'q3',
      stem: '关于行优先与列优先，下列说法正确的是？',
      options: [
        '两种方式下同一个元素的地址一定相同',
        '行优先与列优先只影响元素个数，不影响地址',
        '行优先按行连续存放，列优先按列连续存放',
        '只有一维数组才需要地址映射',
      ],
      answer: 2,
      explain: '两种映射的区别正在于存储次序：行优先逐行排列，列优先逐列排列。',
      syllabusId: 'C-DS-03-10',
    },
  ],
};