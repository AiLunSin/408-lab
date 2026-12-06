import type { UnitContent } from './types';

const STARTER = `// 算法设计要求归类：
//   0 = 正确性  1 = 可读性  2 = 健壮性  3 = 高效率  4 = 低存储需求
// solve(items)：items 为设计要求特征标识数组，返回同长度要求编号数组。
function solve(items) {
  // TODO: 按特征标识归类为 0~4
  return items.map(() => -1);
}
`;

export const dsAlgorithmDesignUnit: UnitContent = {
  id: 'ds-algorithm-design',
  title: '算法设计要求：正确性、可读性、健壮性、高效率与低存储',
  course: '数据结构',
  chapter: '绪论',
  level: 'basic',
  summary:
    '评价一个算法通常从五个方面考察：正确性、可读性、健壮性、高效率与低存储需求。正确性是前提，保证对合法输入给出符合规格的结果；可读性便于人理解和维护；健壮性要求对非法输入也能作出合理反应而不崩溃；高效率与低存储需求则分别对应较低的时间复杂度和空间复杂度，二者常需权衡。',
  syllabus: [
    {
      syllabusId: 'C-DS-01-06',
      text: '算法设计要求：正确性、可读性、健壮性、高效率与低存储需求',
    },
  ],
  explain: {
    paragraphs: [
      '算法是对特定问题求解步骤的描述。一个好的算法不仅要“能算对”，还要易读、可靠、跑得快、占得少。教材通常把算法设计要求归纳为五个方面。',
      '正确性（correctness）是首要要求：对每一组合法的输入，算法都能在有限时间内产生满足规格说明的输出。正确性又可分为程序不含语法错误、对典型输入得到正确结果、对边界与非法输入也能正确处理等层次。',
      '可读性（readability）指算法便于人们阅读、理解和交流。结构清晰、命名规范、注释恰当的算法更易调试与维护，也更容易被移植和复用。',
      '健壮性（robustness）指输入非法数据时，算法能作出适当反应或进行相应处理，而不会产生莫名其妙的结果甚至崩溃。它强调对异常的防御能力，而不是对非法输入“装作正确”。',
      '高效率与低存储需求分别对应时间复杂度和空间复杂度。高效率要求算法执行时间短，低存储要求占用辅助空间少。二者往往存在矛盾，实际设计中需要根据场景权衡，例如用空间换时间或反之。',
    ],
    points: [
      '五项要求：正确性、可读性、健壮性、高效率、低存储需求。',
      '正确性是前提，要求合法输入得到符合规格的输出。',
      '可读性关注人能否理解、维护与交流算法。',
      '健壮性关注对非法输入或异常的处理能力。',
      '高效率与低存储分别对应时间、空间复杂度，常需权衡。',
    ],
  },
  viz: 'array',
  vizData: {
    cells: [0, 1, 2, 3, 4],
    steps: [
      {
        text: '算法五项要求依次记 0~4：正确、可读、健壮、高效、低存储。',
        cells: [0, 1, 2, 3, 4],
        highlight: [0, 1, 2, 3, 4],
      },
      {
        text: '正确性(0)：合法输入必须得到符合规格的结果，是首要前提。',
        cells: [0, 1, 2, 3, 4],
        highlight: [0],
      },
      {
        text: '可读性(1)：结构清晰、命名规范，便于理解与维护。',
        cells: [0, 1, 2, 3, 4],
        highlight: [1],
      },
      {
        text: '健壮性(2)：非法输入时给出合理处理，避免崩溃。',
        cells: [0, 1, 2, 3, 4],
        highlight: [2],
      },
      {
        text: '高效率(3)与低存储(4)对应时间复杂度与空间复杂度，常需权衡。',
        cells: [0, 1, 2, 3, 4],
        highlight: [3, 4],
      },
    ],
  },
  exercise: {
    kind: 'function',
    id: 'ds-algorithm-design-01',
    title: '算法设计要求归类',
    statement:
      '实现 solve(items)。items 是算法设计要求特征标识数组，请返回同长度编号数组：' +
      '0 = 正确性，1 = 可读性，2 = 健壮性，3 = 高效率，4 = 低存储需求。' +
      '正确性标识：correct、legal_input、meet_spec、right_result。' +
      '可读性标识：readable、clear_naming、easy_understand、maintainable。' +
      '健壮性标识：robust、illegal_input、defensive、no_crash。' +
      '高效率标识：efficient、fast、low_time、time_complexity。' +
      '低存储标识：low_memory、low_space、save_storage、space_complexity。' +
      "例如 solve(['correct','robust']) 返回 [0,2]。",
    entry: 'solve',
    starter: STARTER,
    language: 'js',
    tests: [
      { name: '正确与健壮', args: [['correct', 'robust']], expected: [0, 2] },
      { name: '可读与高效', args: [['readable', 'efficient']], expected: [1, 3] },
      { name: '低存储与正确', args: [['low_memory', 'correct']], expected: [4, 0] },
      { name: '合法输入与清晰命名', args: [['legal_input', 'clear_naming']], expected: [0, 1] },
      { name: '非法输入与低空间', args: [['illegal_input', 'low_space']], expected: [2, 4] },
      { name: '符合规格与快速', args: [['meet_spec', 'fast']], expected: [0, 3] },
      { name: '防御性与易理解', args: [['defensive', 'easy_understand']], expected: [2, 1] },
      { name: '五项混合', args: [['correct', 'readable', 'robust', 'efficient', 'low_memory']], expected: [0, 1, 2, 3, 4] },
      { name: '时间与空间复杂度', args: [['time_complexity', 'space_complexity']], expected: [3, 4] },
    ],
    hints: [
      '正确性强调合法输入得到符合规格的结果，记 0。',
      '可读性关注人能否看懂，健壮性关注非法输入，分别记 1 和 2。',
      '时间相关的高效记 3，空间相关的低存储记 4。',
    ],
  },
  quiz: [
    {
      id: 'ds-algorithm-design-q1',
      stem: '算法设计要求中，首要的、作为其他要求前提的是？',
      options: ['可读性', '正确性', '高效率', '低存储需求'],
      answer: 1,
      explain: '正确性是算法首要要求：只有对合法输入能给出符合规格的结果，讨论可读性、效率才有意义。',
      syllabusId: 'C-DS-01-06',
    },
    {
      id: 'ds-algorithm-design-q2',
      stem: '算法在输入非法数据时能作出适当处理而不崩溃，体现了哪项要求？',
      options: ['正确性', '可读性', '健壮性', '低存储需求'],
      answer: 2,
      explain: '健壮性强调对非法输入或异常情况的防御与合理处理，避免产生莫名其妙的结果或崩溃。',
      syllabusId: 'C-DS-01-06',
    },
    {
      id: 'ds-algorithm-design-q3',
      stem: '关于“高效率”与“低存储需求”的关系，正确的是？',
      options: [
        '二者完全一致，不会冲突',
        '二者分别对应时间复杂度与空间复杂度，常需权衡',
        '低存储需求就是时间复杂度低',
        '高效率一定意味着辅助空间更多',
      ],
      answer: 1,
      explain: '高效率对应较低的时间复杂度，低存储需求对应较低的空间复杂度；二者可能矛盾，实际中常通过空间换时间等方式权衡。',
      syllabusId: 'C-DS-01-06',
    },
  ],
};