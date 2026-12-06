import type { UnitContent } from './types';

const STARTER = `// KMP 统计模式串出现次数：返回 pattern 在 text 中出现的次数（允许重叠）。
// 例如 text="abababa"、pattern="aba" 时返回 3（起始下标 0、2、4）。
// 提示：先求 next 数组，匹配时主串指针不回退；匹配成功后可令 j=next[j-1] 继续。
function solve(text, pattern) {
  // TODO: 用 KMP 实现无回溯匹配，统计所有出现次数（允许重叠）
  return 0;
}
`;

export const kmpComplexityUnit: UnitContent = {
  id: 'ds-kmp-complexity',
  title: 'KMP 复杂度与实践：无回溯匹配',
  course: '数据结构',
  chapter: '串',
  level: 'advanced',
  summary:
    'KMP 的核心是利用模式串自身的部分匹配信息（next 数组），在失配时让模式串指针回退而不让主串指针回退，因此时间复杂度为 O(n+m)：求 next 为 O(m)，匹配为 O(n)。空间上需要一个长度为 m 的 next 数组，空间复杂度 O(m)。',
  syllabus: [
    {
      syllabusId: 'C-DS-04-07',
      text: 'KMP 时间复杂度 O(n+m) 与空间复杂度 O(m)，及其实践应用',
    },
  ],
  explain: {
    paragraphs: [
      '朴素匹配 BF 在每次失配时都要把主串指针回退到本趟起点的下一个位置，最坏情况下主串每个位置都要和模式串比较 m 次，复杂度 O(n·m)。KMP 利用已经比较过的信息，主串指针 i 永不回退，只调整模式串指针 j。',
      'KMP 的关键是 next 数组：next[j] 表示模式串前 j 个字符组成的子串中，最长的相等真前后缀长度。失配时若 j>0，就令 j=next[j-1] 继续比较；若 j=0，则主串指针前进一位。这样每个字符最多被比较有限次，匹配阶段是 O(n)。',
      '求 next 本身只扫描模式串一遍，利用递推关系：当 pattern[i]===pattern[j] 时 next[i]=j+1；否则令 j=next[j-1] 继续回退，直到相等或 j=0。该过程是 O(m)。因此 KMP 总时间复杂度为 O(n+m)，额外空间是一个 next 数组，O(m)。',
      'KMP 特别适合流式匹配：主串只能顺序读取、不能回退时，BF 无法工作，而 KMP 仍可一边读入一边匹配。它也是 LeetCode 28 实现 strStr、LeetCode 459 判断重复子串等题的标准解法基础。',
      '实践中的常见误区：把 KMP 复杂度写成 O(n·m) 是把它和 BF 混淆；匹配成功统计允许重叠的出现时，要把 j 重置为 next[j-1] 而不是直接归零；next 数组的编号从 0 还是从 1 开始，会影响下标写法，务必与教材约定一致。',
    ],
    points: [
      'KMP 在失配时只回退模式串指针，主串指针不回退。',
      '求 next 为 O(m)，匹配为 O(n)，总时间复杂度 O(n+m)。',
      '额外空间为 next 数组，空间复杂度 O(m)。',
      '匹配成功后可令 j=next[j-1] 统计允许重叠的所有出现。',
      '适合主串只能顺序读取、不能回退的流式匹配场景。',
    ],
  },
  viz: 'array',
  vizData: {
    cells: [0, 1, 2, 0, 1, 2, 0],
    steps: [
      {
        text: '主串 "abcabca"、模式串 "abc"，先求 next：next=[0,0,0]，三者无相等真前后缀。',
        cells: [0, 1, 2, 0, 1, 2, 0],
        highlight: [],
      },
      {
        text: '主串指针 i 从 0 前进，依次比对 a、b、c，在 i=2 处完成一次匹配，起点为 0。',
        cells: [0, 1, 2, 0, 1, 2, 0],
        highlight: [0, 1, 2],
      },
      {
        text: '匹配成功后令 j=next[j-1]=next[2]=0，主串指针不回退，从 i=3 继续。',
        cells: [0, 1, 2, 0, 1, 2, 0],
        highlight: [3],
      },
      {
        text: '继续比对 a、b、c，在 i=6 处再次完成匹配，起点为 4。',
        cells: [0, 1, 2, 0, 1, 2, 0],
        highlight: [4, 5, 6],
      },
      {
        text: '整个过程中主串指针只前进不后退，共找到 2 次出现，匹配阶段 O(n)。',
        cells: [0, 1, 2, 0, 1, 2, 0],
        highlight: [0, 1, 2, 4, 5, 6],
      },
    ],
  },
  exercise: {
    kind: 'function',
    id: 'ds-kmp-complexity-01',
    title: '用 KMP 统计模式串出现次数（允许重叠）',
    statement:
      '实现 solve(text, pattern)，返回 pattern 在 text 中出现的次数，允许重叠。' +
      '例如 text="abababa"、pattern="aba" 时返回 3（起始下标 0、2、4）；text="aaaaa"、pattern="aa" 时返回 4。' +
      'pattern 为空时返回 0。请使用 KMP 的无回溯思想完成匹配。',
    entry: 'solve',
    starter: STARTER,
    language: 'js',
    tests: [
      { name: '重叠出现三次', args: ['abababa', 'aba'], expected: 3 },
      { name: '连续重复', args: ['aaaaa', 'aa'], expected: 4 },
      { name: '单次出现', args: ['hello', 'll'], expected: 1 },
      { name: '无匹配', args: ['abc', 'd'], expected: 0 },
      { name: '周期串三次', args: ['abcabcabc', 'abc'], expected: 3 },
      { name: '单字符匹配', args: ['a', 'a'], expected: 1 },
      { name: '多重叠出现', args: ['aaaa', 'aaa'], expected: 2 },
      { name: '两段分离出现', args: ['ababcababc', 'abc'], expected: 2 },
      { name: '空模式', args: ['abc', ''], expected: 0 },
    ],
    hints: [
      '先求 next 数组：next[i] 表示 pattern[0..i] 的最长相等真前后缀长度。',
      '匹配时若 text[i]!==pattern[j]，在 j>0 时令 j=next[j-1] 继续回退；j=0 时主串前进。',
      '匹配成功时 count++，并令 j=next[j-1] 以支持重叠匹配。',
    ],
  },
  quiz: [
    {
      id: 'ds-kmp-complexity-q1',
      stem: 'KMP 算法的时间复杂度是？',
      options: ['O(n·m)', 'O(n+m)', 'O(n²)', 'O(m²)'],
      answer: 1,
      explain: '求 next 为 O(m)，匹配阶段主串指针不回退为 O(n)，合计 O(n+m)。',
      syllabusId: 'C-DS-04-07',
    },
    {
      id: 'ds-kmp-complexity-q2',
      stem: 'KMP 相对朴素匹配 BF 的核心改进是？',
      options: [
        '模式串不需要预处理',
        '失配时主串指针不回退，只调整模式串指针',
        '每次匹配都从主串末尾开始',
        '把模式串哈希成一个整数',
      ],
      answer: 1,
      explain: 'KMP 利用 next 数组在失配时只回退模式串指针，主串指针始终前进，因此达到 O(n+m)。',
      syllabusId: 'C-DS-04-07',
    },
    {
      id: 'ds-kmp-complexity-q3',
      stem: 'KMP 的额外空间复杂度是？',
      options: ['O(1)', 'O(m)，用于存放 next 数组', 'O(n)，用于复制主串', 'O(n·m)'],
      answer: 1,
      explain: 'KMP 只需一个与模式串等长的 next 数组（以及若干指针），空间复杂度 O(m)。',
      syllabusId: 'C-DS-04-07',
    },
  ],
};