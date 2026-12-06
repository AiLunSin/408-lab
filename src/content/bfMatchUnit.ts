import type { UnitContent } from './types';

const STARTER = `// 朴素模式匹配（BF）：返回模式串 pattern 在主串 text 中首次出现的下标；
// 找不到返回 -1；约定空模式串返回 0。
function solve(text, pattern) {
  // TODO: 枚举主串的每个起点，逐字符比较；全部相等即为答案
  if (pattern.length === 0) return 0;
  return text[0] === pattern[0] ? 0 : -1;
}
`;

export const bfMatchUnit: UnitContent = {
  id: 'ds-bf-match',
  title: '朴素模式匹配（BF 算法）',
  course: '数据结构',
  chapter: '串',
  level: 'basic',
  summary:
    'BF（Brute Force）算法从主串每个位置出发，逐字符与模式串比较；一旦失配就把主串起点后移一位重新比较。思想简单，最坏时间复杂度 O(n×m)，是理解 KMP 的起点。',
  syllabus: [
    {
      syllabusId: 'C-DS-04-03',
      text: '朴素模式匹配（BF 算法）的匹配过程与复杂度',
    },
  ],
  explain: {
    paragraphs: [
      '模式匹配要解决的问题是：在主串 S（长度 n）中查找模式串 P（长度 m）第一次出现的位置。BF 算法也叫暴力匹配，用两个指针 i（主串）和 j（模式串）逐字符比较。',
      '匹配时，若 S[i] 与 P[j] 相等，则 i 和 j 同时后移；若失配，则主串起点后移一位，i 回到本次起点的下一个位置，j 回到 0，重新开始比较。这个过程一直持续到 j 走到模式串末尾（匹配成功），或主串剩余长度不足（匹配失败）。',
      'BF 算法不需要额外空间，空间复杂度 O(1)。时间复杂度与失配位置有关：最好情况下每次首字符就失配或很快匹配成功，为 O(n+m)；最坏情况下主串与模式串形如 “aaaa…ab” 与 “aa…ab”，每次比较到模式串末尾才失配，为 O(n×m)。',
      'BF 的核心缺点是主串指针会回退：已经比较过的信息在失配后被丢弃，导致重复比较。KMP 算法利用模式串自身的 next 数组记录“失配后 j 应该跳到哪里”，使主串指针 i 不回溯，把最坏复杂度降到 O(n+m)。',
      '实现要点：外层循环枚举起点 start，内层循环比较 P 的每个字符；若内层走到 m 则返回 start；所有起点都失败返回 −1。空模式串按约定匹配在位置 0。',
    ],
    points: [
      'BF：从每个起点出发逐字符比较，失配后起点后移一位。',
      '匹配成功返回首次出现的下标（从 0 开始），失败返回 −1。',
      '最坏时间复杂度 O(n×m)，最好 O(n+m)，空间 O(1)。',
      '主串指针会回退是 BF 的低效根源，KMP 用 next 数组消除回退。',
      '注意边界：空模式串返回 0；模式串比主串长时直接返回 −1。',
    ],
  },
  viz: 'array',
  vizData: {
    cells: [0, 1, 2, 3, 4, 5],
    steps: [
      {
        text: "主串 ababcabcacbab，模式串 abcac。从 start=0 开始：a-b 匹配，a 与 c 失配？逐位比较。",
        cells: [0, 1, 2, 3, 4, 5],
        highlight: [0],
      },
      {
        text: 'start=0：a b 相等，第 3 位 a 与 c 不等，失配，start 后移。',
        cells: [0, 1, 2, 3, 4, 5],
        highlight: [0, 1, 2],
      },
      {
        text: 'start=1：b 与 a 失配；start=2：a 与 a 相等，继续比较。',
        cells: [0, 1, 2, 3, 4, 5],
        highlight: [2],
      },
      {
        text: '最终 start=5 处 abcac 全部匹配成功，返回首次出现的下标 5。',
        cells: [5, 6, 7, 8, 9, 10],
        highlight: [0, 1, 2, 3, 4],
      },
    ],
  },
  exercise: {
    kind: 'function',
    id: 'ds-bf-match-01',
    title: '实现朴素模式匹配',
    statement:
      '实现 solve(text, pattern)：返回模式串 pattern 在主串 text 中首次出现的起始下标（从 0 开始）；若不存在返回 -1；约定空模式串返回 0。请用朴素匹配思路实现，不要直接调用 indexOf。',
    entry: 'solve',
    starter: STARTER,
    language: 'js',
    tests: [
      { name: '经典失配后回退', args: ['ababcabcacbab', 'abcac'], expected: 5 },
      { name: '匹配位于中间', args: ['hello', 'll'], expected: 2 },
      { name: '模式串不存在', args: ['aaaaa', 'bba'], expected: -1 },
      { name: '空模式串', args: ['abc', ''], expected: 0 },
      { name: '单字符命中', args: ['a', 'a'], expected: 0 },
      { name: '匹配位于末尾', args: ['abcdef', 'def'], expected: 3 },
      { name: '重叠前缀情形', args: ['abababc', 'ababc'], expected: 2 },
    ],
    hints: [
      '外层枚举主串起点 start，范围 0 到 n−m。',
      '内层比较 pattern[k] 与 text[start+k]，一旦不等就跳出，换下一个起点。',
      '若内层比较完 m 个字符，说明匹配成功，返回 start。',
      '所有起点都不成功返回 -1；空模式串先单独处理返回 0。',
    ],
  },
  quiz: [
    {
      id: 'q1',
      stem: '朴素模式匹配（BF 算法）最坏情况下的时间复杂度是？',
      options: ['O(n)', 'O(n+m)', 'O(n×m)', 'O(n log m)'],
      answer: 2,
      explain: '最坏情况下每个起点都要比较到模式串末尾才失配，比较次数为 (n−m+1)×m，即 O(n×m)。',
      syllabusId: 'C-DS-04-03',
    },
    {
      id: 'q2',
      stem: 'BF 算法中发生失配后，主串指针通常如何处理？',
      options: [
        '保持在原位置不动',
        '回退到本次匹配起点的下一个位置',
        '直接跳到主串末尾',
        '与模式串指针一起加 1',
      ],
      answer: 1,
      explain: 'BF 会丢弃本次比较信息，起点后移一位，重新从模式串第 0 个字符开始比较。',
      syllabusId: 'C-DS-04-03',
    },
    {
      id: 'q3',
      stem: 'KMP 相对 BF 的关键改进是？',
      options: [
        '减少了模式串长度',
        '主串指针不回溯，利用 next 数组跳转',
        '把时间复杂度降为 O(1)',
        '不再需要比较字符',
      ],
      answer: 1,
      explain: 'KMP 用 next 数组记录失配后模式串的下一个比较位置，使主串指针只前进不回退。',
      syllabusId: 'C-DS-04-03',
    },
  ],
};