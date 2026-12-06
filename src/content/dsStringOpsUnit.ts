import type { UnitContent } from './types';

const STARTER = `// 串的基本操作：
// op === 'len'      → 返回 a 的长度
// op === 'compare'  → 按字典序比较 a、b，返回 -1 / 0 / 1
// op === 'substr'   → 从 a 的第 b 个字符（1 基）起取 c 个字符
// op === 'index'    → 返回 b 在 a 中首次出现的 1 基位置，找不到返回 -1
// op === 'concat'   → 返回 a 与 b 连接后的新串
function solve(op, a, b, c) {
  // TODO: 按 op 分别实现串的基本操作
  return -2;
}
`;

export const dsStringOpsUnit: UnitContent = {
  id: 'ds-string-ops',
  title: '串的定义与基本操作',
  course: '数据结构',
  chapter: '串',
  level: 'basic',
  summary:
    '串是由零个或多个字符组成的有限序列，是内容受限（只能存字符）的线性表。常见基本操作包括求长度、串比较、求子串、串连接、求子串位置等。串比较按字符逐个比较 ASCII 码，先出现较大字符者较大，前缀相同的短串较小。',
  syllabus: [
    {
      syllabusId: 'C-DS-04-01',
      text: '串的定义与基本操作：长度、子串、主串、串比较、串连接、求子串',
    },
  ],
  explain: {
    paragraphs: [
      '串（String）是由零个或多个字符组成的有限序列，通常记作 S = "a1a2…an"，其中 n 称为串的长度。零个字符的串称为空串，长度为 0。串是内容受限的线性表：它的数据元素只能是字符。',
      '子串是主串中任意个连续字符组成的子序列，包含子串的串称为主串。子串在主串中的位置以子串第一个字符在主串中的位置表示（通常从 1 开始计数）。空串是任意串的子串，而空格串（一个或多个空格）不是空串，它有确定的长度。',
      '串比较（StrCompare）按字典序进行：从两个串的第一个字符开始逐个比较，若某位置字符不同，则字符 ASCII 码较大者所在串较大；若一个串是另一个串的前缀，则较短的串较小；两串完全相同时相等。可返回负数、0、正数表示小、相等、大。',
      '求子串（SubString）返回主串中从第 pos 个字符起长度为 len 的连续字符序列。若 pos 越界或 len 非法应返回空串；若 pos 合法但 len 超过剩余长度，一般取到主串末尾。求子串位置（Index）返回子串首次出现处的位置，不存在则返回 0 或 -1（按约定）。',
      '串连接（Concat）把两个串首尾相接生成新串，不改变原串。408 常将串的操作与模式匹配（BF/KMP）结合考查，需要清楚长度、位置、子串边界等细节；存储结构方面另有定长顺序存储、堆分配存储与块链存储三种。',
    ],
    points: [
      '串是内容受限的线性表，元素只能是字符；空串长度为 0，不等于空格串。',
      '子串是主串中连续字符组成的序列，位置以首字符位置（通常 1 基）表示。',
      '串比较按字典序逐字符比较 ASCII 码，前缀相同的短串较小。',
      '求子串需检查起始位置与长度边界，越界返回空串或取到末尾。',
      '串连接生成新串，不改变参与连接的原串。',
    ],
  },
  viz: 'array',
  vizData: {
    cells: [97, 98, 99, 100, 101, 102],
    steps: [
      {
        text: '主串 "abcdef" 用字符编码表示：97 98 99 100 101 102。',
        cells: [97, 98, 99, 100, 101, 102],
        highlight: [],
      },
      {
        text: '求子串：从第 2 个字符起取 3 个，即 "bcd"（98 99 100）。',
        cells: [97, 98, 99, 100, 101, 102],
        highlight: [1, 2, 3],
      },
      {
        text: '从第 5 个字符起取 4 个，剩余不足 4 个，取到末尾得到 "ef"（101 102）。',
        cells: [97, 98, 99, 100, 101, 102],
        highlight: [4, 5],
      },
      {
        text: '串比较："abc" 与 "abd" 前两位相同，第三位 99 < 100，故 "abc" 更小。',
        cells: [97, 98, 99, 97, 98, 100],
        highlight: [2, 5],
      },
    ],
  },
  exercise: {
    kind: 'function',
    id: 'ds-string-ops-01',
    title: '实现串的长度、比较、求子串、定位与连接',
    statement:
      "实现 solve(op, a, b, c)，按 op 完成串的基本操作：" +
      "op==='len' 返回串 a 的长度；" +
      "op==='compare' 按字典序比较 a、b，返回 -1（a<b）、0（相等）或 1（a>b）；" +
      "op==='substr' 从 a 的第 b 个字符（1 基）起取 c 个字符，若 b 越界返回空串，若剩余不足 c 个则取到末尾；" +
      "op==='index' 返回子串 b 在 a 中首次出现的 1 基位置，找不到返回 -1；" +
      "op==='concat' 返回 a 与 b 连接后的新串。" +
      "例如 solve('substr','abcdef',2,3) 返回 'bcd'；solve('index','hello','ll') 返回 3。",
    entry: 'solve',
    starter: STARTER,
    language: 'js',
    tests: [
      { name: '求串长度', args: ['len', 'abc', '', 0], expected: 3 },
      { name: '空串长度', args: ['len', '', '', 0], expected: 0 },
      { name: '字典序较小', args: ['compare', 'abc', 'abd', 0], expected: -1 },
      { name: '两串相等', args: ['compare', 'abc', 'abc', 0], expected: 0 },
      { name: '字典序较大', args: ['compare', 'abd', 'abc', 0], expected: 1 },
      { name: '正常求子串', args: ['substr', 'abcdef', 2, 3], expected: 'bcd' },
      { name: '长度不足取到末尾', args: ['substr', 'abcdef', 5, 4], expected: 'ef' },
      { name: '起始越界返回空串', args: ['substr', 'abcdef', 8, 2], expected: '' },
      { name: '子串首次出现位置', args: ['index', 'hello', 'll', 0], expected: 3 },
      { name: '子串不存在返回 -1', args: ['index', 'hello', 'xy', 0], expected: -1 },
      { name: '串连接', args: ['concat', 'ab', 'cd', 0], expected: 'abcd' },
    ],
    hints: [
      "用 if / else if 按 op 分支：'len' 返回 a.length。",
      "'compare' 可以直接比较 a < b、a === b、a > b 返回 -1/0/1（JS 字符串按 UTF-16 码元字典序）。",
      "'substr' 先判断 b < 1 或 b > a.length 返回 ''，否则 a.substr(b - 1, c)；'index' 用 a.indexOf(b) 后加 1 或返回 -1；'concat' 返回 a + b。",
    ],
  },
  quiz: [
    {
      id: 'ds-string-ops-q1',
      stem: '关于空串与空格串，下列说法正确的是？',
      options: ['两者都表示长度为 0 的串', '空串长度为 0，空格串长度大于 0', '空格串长度为 0，空串长度大于 0', '两者是同一种串的不同写法'],
      answer: 1,
      explain: '空串不含任何字符、长度为 0；空格串由若干空格字符组成，长度大于 0，二者不同。',
      syllabusId: 'C-DS-04-01',
    },
    {
      id: 'ds-string-ops-q2',
      stem: '对两串按字典序比较，若一个串是另一个串的前缀，结论是？',
      options: ['两者相等', '较长的串较小', '较短的串较小', '无法比较'],
      answer: 2,
      explain: '逐字符比较到较短串结束时仍相同，则较短的串是较长串的前缀，规定较短的串较小。',
      syllabusId: 'C-DS-04-01',
    },
    {
      id: 'ds-string-ops-q3',
      stem: '从主串 "abcdef" 中求从第 5 个字符起长度为 4 的子串，结果是？',
      options: ['"ef"', '"e"', '空串', '"efg"'],
      answer: 0,
      explain: '第 5 个字符起只剩 "ef" 两个字符，长度不足时取到主串末尾，因此得到 "ef"。',
      syllabusId: 'C-DS-04-01',
    },
  ],
};