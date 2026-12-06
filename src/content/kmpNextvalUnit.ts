import type { UnitContent } from './types';

const STARTER = `// KMP 的 nextval 数组（1-based 编号）。
// 参数：pattern 为模式串（长度 1~64）。
// 返回长度等于 pattern 长度的数组，第 0 项对应 nextval[1]。
// 规则：next[1] = 0；
// 若 pattern[j] === pattern[next[j]]（1-based 下标），
//   则 nextval[j] = nextval[next[j]]；否则 nextval[j] = next[j]。
function solve(pattern) {
  // TODO: 先求 next 数组，再由 next 递推 nextval
  return pattern.split('').map(() => 0);
}
`;

export const kmpNextvalUnit: UnitContent = {
  id: 'ds-kmp-nextval',
  title: 'KMP 的 nextval 数组',
  course: '数据结构',
  chapter: '串',
  level: 'advanced',
  summary:
    'nextval 是对 KMP next 数组的优化：当本轮要回退到的字符与当前失配字符相同时，这次回退必然再次失配，于是直接继承更靠前的 nextval，跳过无效比较。',
  syllabus: [{ syllabusId: 'C-DS-04-06', text: 'nextval 数组（优化 next）：消除相同字符的无效回退' }],
  explain: {
    paragraphs: [
      'KMP 的 next 数组刻画了“失配后模式串应回退到哪个位置”。但在某些模式串中，回退后的字符与刚刚失配的字符相同，比较必然再次失败，形成“无效回退”。nextval 就是针对这一点对 next 做的优化。',
      '以严蔚敏教材的 1-based 编号为例：next[1] = 0。若 pattern[j] 与 pattern[next[j]] 相等，说明按 next[j] 回退后仍会在这个字符上失配，于是 nextval[j] = nextval[next[j]]，一步跳到更靠前的位置；若两者不等，回退后字符不同，这次回退有效，nextval[j] = next[j]。',
      '例如 pattern = "ababaa"：next 为 [0,1,1,2,3,4]；因为 pattern[3]="a" 与 pattern[next[3]]=pattern[1]="a" 相同，nextval[3] 直接取 nextval[1]=0；依次得到 nextval = [0,1,0,1,0,4]。',
      '对于 "aaaab"，前四个 a 的 nextval 都被压成 0，只有最后一个 b 的 nextval 仍为 4。这样主串指针不动的情况下，可以一次跳过前面所有相同的 a，减少比较次数。',
      '注意 nextval 只改变“回退落点”，不改变 KMP 主串指针永不回退的核心性质；它把可能连续发生的同类失配合并为一次判断，时间复杂度仍是 O(n+m)。',
    ],
    points: [
      'next[1] = 0；nextval 由 next 递推得到。',
      'pattern[j] 与 pattern[next[j]] 相同 → 跳过这次回退。',
      '被跳过时 nextval[j] = nextval[next[j]]，否则取 next[j]。',
      'nextval 优化的是回退落点，不改变主串指针不回退的性质。',
    ],
  },
  viz: 'array',
  vizData: {
    cells: [1, 1, 1, 2, 2, 1],
    steps: [
      { text: '模式串 "ababaa"（用 1/2 编码 a/b），先求 next = [0,1,1,2,3,4]。', cells: [1, 2, 1, 2, 1, 1], highlight: [0, 1, 2, 3, 4, 5] },
      { text: 'j=3 时 pattern[3]=a 与 pattern[next[3]]=pattern[1]=a 相同，nextval[3]=nextval[1]=0。', cells: [0, 1, 0, 0, 0, 0], highlight: [2] },
      { text: 'j=4 时 pattern[4]=b 与 pattern[next[4]]=pattern[2]=b 相同，nextval[4]=nextval[2]=1。', cells: [0, 1, 0, 1, 0, 0], highlight: [3] },
      { text: '最终 nextval = [0,1,0,1,0,4]，失配时可跳过重复字符的无效回退。', cells: [0, 1, 0, 1, 0, 4], highlight: [0, 1, 2, 3, 4, 5] },
    ],
  },
  exercise: {
    kind: 'function',
    id: 'ds-kmp-nextval-01',
    title: '计算 nextval 数组',
    statement:
      '实现 solve(pattern)，返回模式串的 nextval 数组（1-based 编号，对应返回数组下标 0..n-1）。规则：next[1]=0；若 pattern[j] 与 pattern[next[j]] 相等，则 nextval[j]=nextval[next[j]]，否则 nextval[j]=next[j]。pattern 长度 1~64。',
    entry: 'solve',
    starter: STARTER,
    language: 'js',
    tests: [
      { name: 'ababaa', args: ['ababaa'], expected: [0, 1, 0, 1, 0, 4] },
      { name: 'aaaab', args: ['aaaab'], expected: [0, 0, 0, 0, 4] },
      { name: 'abaabc', args: ['abaabc'], expected: [0, 1, 0, 2, 1, 3] },
      { name: 'abc（无重复字符）', args: ['abc'], expected: [0, 1, 1] },
      { name: '单字符 a', args: ['a'], expected: [0] },
      { name: 'aaaa', args: ['aaaa'], expected: [0, 0, 0, 0] },
    ],
    hints: [
      '先按经典 KMP 求 next：next[1]=0，用 i/j 双指针递推。',
      '对 j=2..n：比较 pattern[j-1] 与 pattern[next[j]-1]（注意 0-based 转换）。',
      '相等时继承 nextval[next[j]]，否则直接取 next[j]。',
      '返回 nextval[1..n]，不要返回带哨兵的 nextval[0]。',
    ],
  },
  quiz: [
    {
      id: 'q1',
      stem: 'nextval 数组相对 next 数组的主要改进是什么？',
      options: [
        '让主串指针也能回退',
        '跳过与当前失配字符相同的必然无效回退',
        '把时间复杂度从 O(n+m) 降到 O(n)',
        '把字符串比较改成数值比较',
      ],
      answer: 1,
      explain: '当回退目标字符与当前失配字符相同，按 next 回退会再次失配；nextval 直接继承更靠前的落点，跳过这次无效比较。',
      syllabusId: 'C-DS-04-06',
    },
    {
      id: 'q2',
      stem: '模式串 "aaaab" 的 nextval[5]（1-based）等于？',
      options: ['0', '1', '3', '4'],
      answer: 3,
      explain: 'next[5]=4，pattern[5]="b" 与 pattern[4]="a" 不相等，因此 nextval[5]=next[5]=4；前四个 a 的 nextval 才被压成 0。',
      syllabusId: 'C-DS-04-06',
    },
    {
      id: 'q3',
      stem: '按严蔚敏教材的 1-based 编号约定，nextval[1] 固定为？',
      options: ['0', '1', '2', '等于模式串长度'],
      answer: 0,
      explain: 'next[1]=0，且 1 位置没有可继承的前缀，nextval[1] 同样取 0，作为失配到模式串开头的哨兵。',
      syllabusId: 'C-DS-04-06',
    },
  ],
};