import type { UnitContent } from './types';

const STARTER = `// 判断给定的执行过程违反了算法的哪些特性。
// info 形如 { terminates, deterministic, feasible, inputCount, outputCount }：
//   terminates：是否会终止；deterministic：每步是否有唯一确定含义；
//   feasible：每步是否可由有限次基本运算完成；
//   inputCount：输入个数；outputCount：输出个数。
// 返回违反的特性名称数组，顺序固定为：有穷性、确定性、可行性、输入、输出。
// 规则：terminates=false 违反有穷性；deterministic=false 违反确定性；
// feasible=false 违反可行性；inputCount<0 违反输入；outputCount<=0 违反输出。
function solve(info) {
  // TODO: 根据各字段依次判定违反的特性
  return [];
}
`;

export const algorithmTraitsUnit: UnitContent = {
  id: 'ds-algorithm-traits',
  title: '算法的定义与五大特性判定',
  course: '数据结构',
  chapter: '绪论',
  level: 'basic',
  summary:
    '算法是对特定问题求解步骤的描述，是指令的有限序列。算法必须同时满足五个特性：有穷性、确定性、可行性、输入、输出。程序不一定满足有穷性，例如死循环的程序仍可运行；算法允许零个输入，但至少要有一个输出。',
  syllabus: [
    {
      syllabusId: 'C-DS-01-05',
      text: '算法的定义与五大特性：有穷性、确定性、可行性、输入、输出',
    },
  ],
  explain: {
    paragraphs: [
      '算法（Algorithm）是对特定问题求解步骤的一种描述，它是指令的有限序列，' +
        '其中每条指令表示一个或多个操作。通俗地说，算法就是“解决一个问题的一系列清晰步骤”。' +
        '数据结构研究数据的组织方式，算法研究处理数据的方法，二者相互依存。',
      '算法有五个必须同时满足的特性。第一是有穷性：一个算法必须在执行有穷步之后结束，' +
        '且每一步都在有穷时间内完成。第二是确定性：算法中每条指令必须有确切的含义，' +
        '对于相同的输入只能得到相同的输出，不能存在二义性。第三是可行性：' +
        '算法中描述的操作都可以通过已经实现的基本运算执行有限次来实现。',
      '第四是输入：一个算法有零个或多个输入，这些输入取自某个特定对象的集合。' +
        '注意“零个输入”是允许的，例如求圆周率、打印固定图形等算法可以不接收外部输入。' +
        '第五是输出：一个算法有一个或多个输出，以反映对输入数据加工后的结果。' +
        '没有输出的算法没有意义，因此输出至少一个。',
      '程序与算法不等价。程序是算法用某种程序设计语言的具体实现，程序可以不满足有穷性。' +
        '例如操作系统中的监控程序是一个无限循环的程序，只要系统不关机它就一直运行，' +
        '它不是严格意义上的算法。408 选择题常用“死循环程序”“带二义性的描述”' +
        '“需要无限精度才能完成的操作”来考查五大特性。',
      '判定时可逐项对照：是否会终止 → 有穷性；相同输入是否只有唯一结果 → 确定性；' +
        '每步是否能由有限次基本运算完成 → 可行性；输入个数是否非负 → 输入；' +
        '输出个数是否至少为 1 → 输出。多个特性可能同时被违反，应按固定顺序输出。',
    ],
    points: [
      '算法是求解步骤的有限序列，必须同时满足五大特性。',
      '有穷性：有穷步内结束，每步有穷时间完成；死循环程序不是算法。',
      '确定性：相同输入必须得到相同输出，指令不能有二义性。',
      '可行性：每步都能由有限次已实现的基本运算完成。',
      '输入允许零个或多个，输出必须至少一个；程序不一定满足有穷性。',
    ],
  },
  viz: 'array',
  vizData: {
    cells: [1, 1, 1, 1, 1],
    steps: [
      {
        text: '算法的五个特性依次为：有穷性、确定性、可行性、输入、输出；1 表示满足。',
        cells: [1, 1, 1, 1, 1],
        highlight: [],
      },
      {
        text: '若执行过程不会终止，则有穷性被违反，标记为 0。',
        cells: [0, 1, 1, 1, 1],
        highlight: [0],
      },
      {
        text: '若相同输入可能产生不同结果，则确定性被违反。',
        cells: [0, 0, 1, 1, 1],
        highlight: [1],
      },
      {
        text: '若某步需要无限精度或无法由基本运算完成，则可行性被违反。',
        cells: [0, 0, 0, 1, 1],
        highlight: [2],
      },
      {
        text: '若没有任何输出，则输出特性被违反；零个输入仍然合法。',
        cells: [0, 0, 0, 1, 0],
        highlight: [4],
      },
    ],
  },
  exercise: {
    kind: 'function',
    id: 'ds-algorithm-traits-01',
    title: '判定执行过程违反的算法特性',
    statement:
      '实现 solve(info)。info 是对象 { terminates, deterministic, feasible, inputCount, outputCount }，' +
        '各字段含义见题面注释。请按以下规则返回违反的特性名称数组，' +
        '顺序固定为 ["有穷性", "确定性", "可行性", "输入", "输出"]：' +
        'terminates 为 false 违反有穷性；deterministic 为 false 违反确定性；' +
        'feasible 为 false 违反可行性；inputCount < 0 违反输入；outputCount <= 0 违反输出。' +
        '若全部满足返回空数组。',
    entry: 'solve',
    starter: STARTER,
    language: 'js',
    tests: [
      {
        name: '五大特性全部满足',
        args: [{ terminates: true, deterministic: true, feasible: true, inputCount: 0, outputCount: 1 }],
        expected: [],
      },
      {
        name: '死循环违反有穷性',
        args: [{ terminates: false, deterministic: true, feasible: true, inputCount: 1, outputCount: 1 }],
        expected: ['有穷性'],
      },
      {
        name: '二义性违反确定性',
        args: [{ terminates: true, deterministic: false, feasible: true, inputCount: 1, outputCount: 1 }],
        expected: ['确定性'],
      },
      {
        name: '无法有限步完成违反可行性',
        args: [{ terminates: true, deterministic: true, feasible: false, inputCount: 1, outputCount: 1 }],
        expected: ['可行性'],
      },
      {
        name: '没有输出违反输出特性',
        args: [{ terminates: true, deterministic: true, feasible: true, inputCount: 1, outputCount: 0 }],
        expected: ['输出'],
      },
      {
        name: '多个特性同时违反时按固定顺序输出',
        args: [{ terminates: false, deterministic: false, feasible: true, inputCount: 0, outputCount: 0 }],
        expected: ['有穷性', '确定性', '输出'],
      },
      {
        name: '零输入且有输出仍然合法',
        args: [{ terminates: true, deterministic: true, feasible: true, inputCount: 0, outputCount: 2 }],
        expected: [],
      },
      {
        name: '负数输入个数违反输入特性',
        args: [{ terminates: true, deterministic: true, feasible: true, inputCount: -1, outputCount: 1 }],
        expected: ['输入'],
      },
    ],
    hints: [
      '顺序检查五个条件，把违反项按固定顺序放入结果数组。',
      '注意输入允许为零个，只有 inputCount < 0 才算违反。',
      '输出必须至少一个，outputCount === 0 或负数都违反输出。',
      '多个条件可能同时违反，不要只返回第一个。',
    ],
  },
  quiz: [
    {
      id: 'ds-algorithm-traits-q1',
      stem: '下列哪一项不属于算法的五大特性？',
      options: ['有穷性', '确定性', '可扩展性', '可行性'],
      answer: 2,
      explain: '算法五大特性是有穷性、确定性、可行性、输入、输出；可扩展性不是算法的基本特性。',
      syllabusId: 'C-DS-01-05',
    },
    {
      id: 'ds-algorithm-traits-q2',
      stem: '关于算法与程序的关系，下列说法正确的是？',
      options: ['程序一定是算法', '算法一定是程序', '程序不一定满足有穷性', '算法必须有至少一个输入'],
      answer: 2,
      explain: '程序可以无限循环运行（如操作系统监控程序），不一定满足有穷性；算法允许零个输入，因此“算法必须有至少一个输入”错误。',
      syllabusId: 'C-DS-01-05',
    },
    {
      id: 'ds-algorithm-traits-q3',
      stem: '一个算法对输入和输出的数量要求是？',
      options: ['至少一个输入、至少一个输出', '零个或多个输入、至少一个输出', '至少一个输入、零个或多个输出', '零个输入、零个输出'],
      answer: 1,
      explain: '算法允许零个或多个输入，但至少要有一个输出，否则对输入加工的结果无法体现，算法没有意义。',
      syllabusId: 'C-DS-01-05',
    },
  ],
};