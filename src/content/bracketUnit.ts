import type { UnitContent } from './types';

const STARTER = `// 判断括号串是否合法匹配：() [] {}，合法返回 true，否则 false。
// 思路：扫描字符串，遇左括号入栈；遇右括号时检查栈顶是否为对应左括号。
function solve(s) {
  const stack = [];
  const pairs = { ')': '(', ']': '[', '}': '{' };
  for (const ch of s) {
    // TODO: 左括号入栈；右括号与栈顶匹配
  }
  // TODO: 结束时栈为空才合法
  return false;
}
`;

export const bracketUnit: UnitContent = {
  id: 'ds-stack-bracket',
  title: '栈的应用：括号匹配',
  course: '数据结构',
  chapter: '栈、队列和数组',
  level: 'basic',
  summary:
    '括号匹配是栈的经典应用：每遇到一个右括号，需要与“最近一个未匹配的左括号”配对，这正是后进先出（LIFO）的用武之地。',
  syllabus: [{ syllabusId: 'C-DS-03-05', text: '栈的典型应用（括号匹配、表达式求值、递归）' }],
  explain: {
    paragraphs: [
      '给定只包含 ()、[]、{} 的字符串，判断括号是否“合法匹配”：同类型括号左右配对，且不能交叉。',
      '用栈处理：从左到右扫描，遇到左括号就入栈；遇到右括号时，若栈为空或不匹配栈顶，则不合法；扫描结束后栈为空才合法。',
      '之所以用栈，是因为“最近的左括号”要先于更早的左括号被匹配，符合后进先出。',
    ],
    points: [
      '遇左括号入栈，遇右括号与栈顶比较并出栈。',
      '任何时刻：右括号无对应左括号（栈空）或类型不符 → 不合法。',
      '扫描结束时栈必须为空；不为空说明有左括号未闭合。',
      '时间复杂度 O(n)，空间 O(n)。',
    ],
  },
  viz: 'wip',
  exercise: {
    kind: 'function',
    id: 'ds-bracket-01',
    title: '判断括号是否合法匹配',
    statement:
      '实现 solve(s)，判断由 ()、[]、{} 组成的字符串 s 的括号是否合法匹配：合法返回 true，否则返回 false。请用栈实现。',
    entry: 'solve',
    starter: STARTER,
    language: 'js',
    tests: [
      { name: '空串合法', args: [''], expected: true },
      { name: '简单匹配', args: ['()'], expected: true },
      { name: '类型不匹配', args: ['(]'], expected: false },
      { name: '嵌套匹配', args: ['{[()]}'], expected: true },
      { name: '左括号多余', args: ['((('], expected: false },
      { name: '右括号多余', args: ['(])'], expected: false },
    ],
    hints: [
      '用数组 stack 当栈，push/pop。',
      '左括号（ ( [ { ）直接入栈；右括号时若 stack 为空或 pop 出的不是对应左括号，返回 false。',
      '扫描完成后返回 stack.length === 0。',
    ],
  },
  quiz: [
    {
      id: 'q1',
      stem: '括号匹配适合用栈，主要利用了栈的什么特性？',
      options: ['先进先出（FIFO）', '后进先出（LIFO）', '随机存取', '双端操作'],
      answer: 1,
      explain: '最近出现的左括号应先被匹配，符合后进先出。',
      syllabusId: 'C-DS-03-05',
    },
    {
      id: 'q2',
      stem: '扫描结束时，判定括号合法的必要条件是？',
      options: ['栈非空', '栈为空', '栈大小为 1', '忽略栈'],
      answer: 1,
      explain: '所有左括号都被匹配掉，栈才会为空；否则存在未闭合左括号。',
      syllabusId: 'C-DS-03-05',
    },
    {
      id: 'q3',
      stem: '字符串 "([)]" 是否合法匹配？',
      options: ['合法', '不合法（交叉）', '仅取决于长度', '无法判断'],
      answer: 1,
      explain: '遇到 ")" 时栈顶是 "["，类型不符，故不合法。',
      syllabusId: 'C-DS-03-05',
    },
  ],
};