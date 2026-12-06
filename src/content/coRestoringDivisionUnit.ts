import type { UnitContent } from './types';

const STARTER = `// 定点数除法：恢复余数法 / 加减交替法（不恢复余数法）。
// 给定非负整数被除数 dividend 与正整数除数 divisor，
// 返回 [商, 余数]（均为十进制整数）。
// 注意：本题只求数值结果，等价于恢复余数法逐位试减 n 次后的商与余数。
function solve(dividend, divisor) {
  // TODO: 用逐位试减（恢复余数）思路求商与余数
  return [-1, -1];
}
`;

export const coRestoringDivisionUnit: UnitContent = {
  id: 'co-restoring-division',
  title: '定点数除法：恢复余数法与加减交替法',
  course: '计算机组成原理',
  chapter: '数据的表示和运算',
  level: 'advanced',
  summary:
    '恢复余数法是定点数除法的基本算法：逐位左移余数并试减除数，若余数为负就加回除数恢复、商位置 0；若余数非负则商位置 1。加减交替法（不恢复余数法）利用“余数为负时下一步改为加除数”的规律，省去恢复操作，两者结果相同。',
  syllabus: [
    {
      syllabusId: 'C-CO-02-09',
      text: '定点数除法（恢复余数法、加减交替法）',
    },
  ],
  explain: {
    paragraphs: [
      '定点数除法可用原码或补码实现。原码除法中符号位单独处理（两数符号异或得到商符），数值部分取绝对值做无符号除法。恢复余数法和加减交替法是两种经典的无符号数值除法算法，核心都是“左移—试减—定商位”。',
      '恢复余数法的过程是：余数寄存器初始为被除数的高位部分；每步把余数左移一位并并入被除数下一位，然后试减除数。若减后余数非负，商位记 1，余数保留；若减后余数为负，说明“不够减”，商位记 0，并把除数加回余数使其恢复原值。重复 n 次（n 为数值位数）即得商，最后余数可能需要右移与除数对齐。',
      '加减交替法观察到：恢复余数后再左移减除数，等价于在余数为负时直接左移后加除数。于是省去“加回恢复”这一步：余数为负时，下一步改为加除数并商 0；余数为正时，下一步减除数并商 1。它减少了操作次数，是实际硬件常用的形式，结果与恢复余数法完全一致。',
      '对整数而言，逐位试减 n 次后得到的商和余数就是普通的整除结果：dividend = quotient × divisor + remainder，且 0 ≤ remainder < divisor。因此本题用可运行的整数除法来承载算法结果，重点理解“试减为负要恢复/改为加除数”这一关键步骤。',
      '408 常考：恢复余数法在余数为负时为什么要加回除数、加减交替法如何省去恢复、原码除法的符号位如何处理，以及商和余数的位数与精度关系。',
    ],
    points: [
      '原码除法符号位单独处理，数值部分做无符号除法。',
      '恢复余数法：试减为负则加回除数恢复，商位记 0。',
      '试减非负则商位记 1，余数保留。',
      '加减交替法：余数为负时下一步加除数，省去恢复操作。',
      '两种方法结果相同，均满足 dividend = 商×除数 + 余数。',
    ],
  },
  viz: 'array',
  vizData: {
    cells: [10, 3, 0, 0],
    steps: [
      {
        text: '以 10 ÷ 3 为例，cells 依次表示 [被除数, 除数, 余数, 商]。',
        cells: [10, 3, 0, 0],
        highlight: [0, 1],
      },
      {
        text: '恢复余数法逐位试减：首位试减得到正余数，商位记 1。',
        cells: [10, 3, 1, 1],
        highlight: [2, 3],
      },
      {
        text: '继续试减：余数仍可容纳一个除数，商位再记 1。',
        cells: [10, 3, 1, 3],
        highlight: [2, 3],
      },
      {
        text: '若试减后余数为负，商位记 0，并加回除数恢复余数。',
        cells: [10, 3, 1, 3],
        highlight: [2],
      },
      {
        text: '最终商 3、余 1，验证 3×3+1=10，与加减交替法结果一致。',
        cells: [10, 3, 1, 3],
        highlight: [2, 3],
      },
    ],
  },
  exercise: {
    kind: 'function',
    id: 'co-restoring-division-01',
    title: '用恢复余数法求商与余数',
    statement:
      '实现 solve(dividend, divisor)，dividend 为非负整数，divisor 为正整数。' +
      '请按恢复余数法/加减交替法的数值结果返回 [商, 余数]，即满足 dividend = 商 × divisor + 余数 且 0 ≤ 余数 < divisor 的整数对。' +
      '例如 solve(10, 3) 返回 [3, 1]；solve(5, 5) 返回 [1, 0]。',
    entry: 'solve',
    starter: STARTER,
    language: 'js',
    tests: [
      { name: '10 除以 3', args: [10, 3], expected: [3, 1] },
      { name: '7 除以 2', args: [7, 2], expected: [3, 1] },
      { name: '被除数为 0', args: [0, 5], expected: [0, 0] },
      { name: '整除', args: [5, 5], expected: [1, 0] },
      { name: '被除数小于除数', args: [1, 2], expected: [0, 1] },
      { name: '100 除以 7', args: [100, 7], expected: [14, 2] },
      { name: '255 除以 16', args: [255, 16], expected: [15, 15] },
      { name: '17 除以 5', args: [17, 5], expected: [3, 2] },
    ],
    hints: [
      '恢复余数法逐位试减的最终数值结果就是整除的商和余数。',
      '商 = Math.floor(dividend / divisor)。',
      '余数 = dividend % divisor，也可用 dividend - 商 × divisor 验证。',
      '返回 [商, 余数]，两个值都应是整数。',
    ],
  },
  quiz: [
    {
      id: 'co-restoring-division-q1',
      stem: '恢复余数法中，试减除数后发现余数为负，应该怎样处理？',
      options: [
        '商位记 1，继续左移',
        '商位记 0，并把除数加回余数以恢复',
        '直接停止运算',
        '把余数取反后继续',
      ],
      answer: 1,
      explain: '余数为负说明不够减，商位应记 0；为了不破坏余数，需要加回除数恢复原值，这就是“恢复余数”的由来。',
      syllabusId: 'C-CO-02-09',
    },
    {
      id: 'co-restoring-division-q2',
      stem: '加减交替法（不恢复余数法）相比恢复余数法，主要改进是？',
      options: [
        '不需要处理符号位',
        '余数为负时下一步改为加除数，省去恢复操作',
        '每次一定商 1',
        '不需要左移',
      ],
      answer: 1,
      explain: '加减交替法利用余数为负时下一步加除数的等价关系，省去了“加回除数恢复”的步骤，减少操作次数。',
      syllabusId: 'C-CO-02-09',
    },
    {
      id: 'co-restoring-division-q3',
      stem: '原码除法中，商的符号位通常如何得到？',
      options: [
        '由被除数符号位直接决定',
        '由除数符号位直接决定',
        '被除数与除数符号位异或',
        '恒为 0',
      ],
      answer: 2,
      explain: '原码除法符号位单独处理：两数符号相同商为正，相反为负，即符号位异或；数值部分取绝对值做无符号除法。',
      syllabusId: 'C-CO-02-09',
    },
  ],
};