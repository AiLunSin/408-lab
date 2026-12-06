import type { UnitContent } from './types';

const STARTER = `// 返回模式串 pattern 在主串 text 中第一次出现的位置（下标从 0 开始），未找到返回 -1。
// 空模式串约定返回 0。请用 KMP 思想：失配时主串指针不回退，只调整模式串指针 j。
function solve(text, pattern) {
  // TODO: 构造 next 数组并实现 KMP 匹配
  return -1;
}
`;

export const kmpIdeaUnit: UnitContent = {
  id: 'ds-kmp-idea',
  title: 'KMP 算法基本思想',
  course: '数据结构',
  chapter: '串',
  level: 'advanced',
  summary:
    '朴素 BF 算法失配时把主串指针回退，最坏 O(n×m)。KMP 利用已匹配部分的前后缀信息，失配时只把模式串指针 j 回退到 next[j]，主串指针 i 始终不回退，从而把匹配复杂度降到 O(n+m)。',
  syllabus: [
    {
      syllabusId: 'C-DS-04-04',
      text: 'KMP 算法基本思想：利用已匹配信息，主串指针不回退',
    },
  ],
  explain: {
    paragraphs: [
      '朴素模式匹配（BF 算法）从主串每个位置开始逐字符与模式串比较，一旦失配就把主串指针回退到本次起点的下一个位置，模式串指针归零重新开始。最坏情况下每个起点都要比较接近 m 次，时间复杂度 O(n×m)。',
      'KMP 的改进来自一个观察：失配发生时，主串中已经与模式串匹配上的那一段内容是已知的。与其把主串指针退回去重新比较，不如利用这段已匹配信息，直接把模式串向右滑动到某个可能继续匹配的位置。',
      '这个“滑动多少”由 next 数组给出。next[j] 表示模式串前 j 个字符中，最长相等前缀与后缀的长度（不同教材编号起点不同）。失配时令 j = next[j]，主串指针 i 保持不变；若 j 已经退到 0，则主串指针才前进一格。',
      '因为主串指针 i 只前进不回退，整个匹配过程中 i 最多走 n 步；模式串指针 j 的回退总量也是线性的，所以 KMP 匹配阶段的时间复杂度是 O(n)。加上预处理 next 数组的 O(m)，总复杂度为 O(n+m)。',
      'KMP 的价值在模式串有重复前后缀时最明显。例如模式串 abab 失配时，已匹配的 aba 的后缀 a 可以复用为前缀 a，模式串只需右移两位而不是回到起点。理解“利用已匹配信息、主串指针不回退”是掌握 KMP 的关键。',
    ],
    points: [
      'BF 失配时主串指针回退，最坏 O(n×m)。',
      'KMP 失配时主串指针 i 不回退，只令模式串指针 j = next[j]。',
      'next 记录模式串已匹配部分的最长相等前后缀信息。',
      '匹配阶段 O(n)，加上求 next 的 O(m)，总复杂度 O(n+m)。',
      '模式串前后缀重复越多，KMP 相对 BF 的收益越明显。',
    ],
  },
  viz: 'array',
  vizData: {
    cells: [1, 2, 1, 2, 3, 1, 2, 3, 1, 3],
    steps: [
      {
        text: '用 1/2/3 表示字符 a/b/c。主串 ababcabcac，模式串 abcac 从主串下标 0 开始比较。',
        cells: [1, 2, 1, 2, 3, 1, 2, 3, 1, 3],
        highlight: [],
      },
      {
        text: '前两个字符 a、b 匹配成功，比较到模式串第 3 个字符 c 时失配。',
        cells: [1, 2, 1, 2, 3, 1, 2, 3, 1, 3],
        highlight: [0, 1],
      },
      {
        text: 'BF 会把主串指针退回下标 1；KMP 不回退主串，而是令模式串指针 j = next[j] 继续。',
        cells: [1, 2, 1, 2, 3, 1, 2, 3, 1, 3],
        highlight: [1, 2],
      },
      {
        text: '利用已匹配信息滑动模式串后，在下标 5 处完整匹配 abcac，返回 5。',
        cells: [1, 2, 1, 2, 3, 1, 2, 3, 1, 3],
        highlight: [5, 6, 7, 8, 9],
      },
      {
        text: '整个过程中主串指针只向右移动，从未回退，这是 KMP 的核心。',
        cells: [1, 2, 1, 2, 3, 1, 2, 3, 1, 3],
        highlight: [0, 1, 2, 3, 4, 5, 6, 7, 8, 9],
      },
    ],
  },
  exercise: {
    kind: 'function',
    id: 'ds-kmp-idea-01',
    title: '用 KMP 思想查找模式串首次出现位置',
    statement:
      '实现 solve(text, pattern)，返回模式串 pattern 在主串 text 中第一次出现的起始下标（从 0 开始），不存在时返回 -1；空模式串约定返回 0。请用 KMP 思想实现：先求 next 数组，匹配时主串指针不回退，失配只按 next 调整模式串指针。',
    entry: 'solve',
    starter: STARTER,
    language: 'js',
    tests: [
      { name: '经典例子 ababcabcacbab 中找 abcac', args: ['ababcabcacbab', 'abcac'], expected: 5 },
      { name: '重复字符 aaaaa 中找 aa', args: ['aaaaa', 'aa'], expected: 0 },
      { name: 'abababc 中找 ababc', args: ['abababc', 'ababc'], expected: 2 },
      { name: '模式串不存在', args: ['abc', 'd'], expected: -1 },
      { name: '空模式串', args: ['abc', ''], expected: 0 },
      { name: '前缀重复 aabaabaaa 中找 aabaaa', args: ['aabaabaaa', 'aabaaa'], expected: 3 },
      { name: 'mississippi 中找 issip', args: ['mississippi', 'issip'], expected: 4 },
      { name: '模式串等于主串', args: ['abc', 'abc'], expected: 0 },
      { name: '模式串比主串长', args: ['ab', 'abc'], expected: -1 },
    ],
    hints: [
      '先构造 next 数组：next[0] = -1，用两个指针求最长相等前后缀。',
      '匹配时 i 指向主串、j 指向模式串；字符相等则同时后移。',
      '失配且 j > 0 时令 j = next[j]，i 不动；j == 0 时才让 i 前进一步。',
      '匹配完成（j 等于模式串长度）时返回 i - j。',
    ],
  },
  quiz: [
    {
      id: 'ds-kmp-idea-q1',
      stem: 'KMP 算法相对朴素 BF 算法最本质的改进是？',
      options: [
        '把主串和模式串都换成哈希值比较',
        '失配时主串指针不回退，只调整模式串指针',
        '每次失配都让模式串从头重新比较',
        '先把模式串排序再匹配',
      ],
      answer: 1,
      explain: 'KMP 利用已匹配的前后缀信息，失配时只令模式串指针 j = next[j]，主串指针 i 不回头，这是其核心改进。',
      syllabusId: 'C-DS-04-04',
    },
    {
      id: 'ds-kmp-idea-q2',
      stem: '设主串长度为 n、模式串长度为 m，KMP 算法的总时间复杂度是？',
      options: ['O(n×m)', 'O(n+m)', 'O(n²)', 'O(m²)'],
      answer: 1,
      explain: '求 next 数组 O(m)，匹配阶段主串指针只前进不回退，共 O(n)，因此总复杂度为 O(n+m)。',
      syllabusId: 'C-DS-04-04',
    },
    {
      id: 'ds-kmp-idea-q3',
      stem: 'KMP 匹配过程中发生失配且模式串指针 j > 0 时，下一步应？',
      options: [
        '主串指针 i 回退到本次起点',
        '模式串指针 j 归零，主串指针 i 前进一格',
        '令 j = next[j]，主串指针 i 保持不变',
        '直接返回 -1 结束匹配',
      ],
      answer: 2,
      explain: '失配时主串已匹配部分的信息仍然有效，令 j = next[j] 把模式串滑到可能继续匹配的位置，主串指针 i 不回退。',
      syllabusId: 'C-DS-04-04',
    },
  ],
};