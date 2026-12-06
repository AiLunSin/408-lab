import type { UnitContent } from './types';

const STARTER = `// KMP 中 next 数组的求法（严蔚敏教材，从 1 编号）。
// pattern 为模式串。返回长度 pattern.length + 1 的数组：
// result[0] 仅作占位（填 0），result[j] 即教材中的 next[j]（j 从 1 开始）。
function solve(pattern) {
  const m = pattern.length;
  const next = new Array(m + 1).fill(0);
  // TODO: 按“j 前最长相等前后缀长度 + 1”的定义计算 next[1..m]
  return next;
}
`;

export const kmpNextUnit: UnitContent = {
  id: 'ds-kmp-next',
  title: 'KMP：next 数组的求法',
  course: '数据结构',
  chapter: '串',
  level: 'advanced',
  summary:
    'next 数组记录模式串每个位置失配时应回退到的位置，是 KMP 主串指针不回退的关键。严蔚敏教材从 1 编号：next[1]=0，next[j] 等于 j 之前子串的最长相等前后缀长度加 1。',
  syllabus: [
    {
      syllabusId: 'C-DS-04-05',
      text: 'next 数组的求法：next[j] 为 j 前最长相等前后缀长度 +1（严蔚敏从 1 编号）',
    },
  ],
  explain: {
    paragraphs: [
      '朴素匹配在失配时要把主串指针回溯到本次匹配起点的下一位，做了大量重复比较。KMP 的核心改进是：失配时主串指针不动，只把模式串指针按 next 数组回退，利用“已经匹配过的部分”里隐藏的相等前后缀信息。',
      '严蔚敏教材采用从 1 开始的下标：设模式串为 p[1..m]。规定 next[1]=0；对 j>1，next[j] 等于 p[1..j-1] 的最长相等真前缀与真后缀的长度再加 1。真前缀不含末字符，真后缀不含首字符。',
      '求 next 本身可以看作“模式串自己和自己做 KMP”：令 i 指向当前已匹配到的位置，j 指向待比较的前缀位置。若 j=0 或 p[i-1]=p[j-1]，则 i、j 同时后移，next[i]=j；否则 j 回退到 next[j] 继续比较。整个过程 i 单调递增，时间复杂度 O(m)。',
      '常见易错点：① next[1] 固定为 0，是回退的“哨兵”；② 结果与编号起点强相关，从 0 编号的写法（next[0]=-1）数值整体不同；③ next 只与模式串有关，与主串无关，同一模式串的 next 数组可复用。',
    ],
    points: [
      'next[1]=0，next[j] = p[1..j-1] 最长相等前后缀长度 + 1（j≥2）。',
      '前缀不含末字符、后缀不含首字符，长度必须小于子串长度。',
      '求 next 的过程是模式串自匹配，时间 O(m)。',
      'next 只依赖模式串，与主串无关。',
      '编号起点不同，next 的具体数值不同，做题先看约定。',
    ],
  },
  viz: 'array',
  vizData: {
    cells: [0, 0, 1, 1, 2, 2, 3],
    steps: [
      {
        text: '模式串 p = "abaabc"。固定 next[1]=0（格子下标 0 仅作占位）。i=1，j=0。',
        cells: [0, 0, 1, 1, 2, 2, 3],
        highlight: [0],
      },
      {
        text: 'j=0，进入“j=0”分支：i=2，j=1，next[2]=1。即 p[1] 前只有一个字符，无相等前后缀。',
        cells: [0, 0, 1, 1, 2, 2, 3],
        highlight: [1],
      },
      {
        text: 'i=2，j=1：p[1]="b" 与 p[0]="a" 不等，j 回退到 next[1]=0；再由 j=0 分支得 i=3，j=1，next[3]=1。',
        cells: [0, 0, 1, 1, 2, 2, 3],
        highlight: [2],
      },
      {
        text: 'i=3，j=1：p[2]="a" = p[0]="a"，i=4，j=2，next[4]=2。p[1..3]="aba" 的最长相等前后缀是 "a"，长度 1，加 1 得 2。',
        cells: [0, 0, 1, 1, 2, 2, 3],
        highlight: [3],
      },
      {
        text: 'i=4，j=2：p[3]="a" 与 p[1]="b" 不等，j 回退到 next[2]=1；再比 p[3]="a"=p[0]="a"，i=5，j=2，next[5]=2。',
        cells: [0, 0, 1, 1, 2, 2, 3],
        highlight: [4],
      },
      {
        text: 'i=5，j=2：p[4]="b" = p[1]="b"，i=6，j=3，next[6]=3。p[1..5]="abaab" 的最长相等前后缀是 "ab"，长度 2，加 1 得 3。',
        cells: [0, 0, 1, 1, 2, 2, 3],
        highlight: [5],
      },
      {
        text: '完成：next[1..6] = [0,1,1,2,2,3]。',
        cells: [0, 0, 1, 1, 2, 2, 3],
        highlight: [1, 2, 3, 4, 5, 6],
      },
    ],
  },
  exercise: {
    kind: 'function',
    id: 'ds-kmp-next-01',
    title: '生成 KMP 的 next 数组',
    statement:
      '实现 solve(pattern)：按严蔚敏教材的定义生成 next 数组（从 1 编号）。返回长度为 pattern.length + 1 的数组，result[0] 恒为 0（仅占位），result[j]（j 从 1 开始）为 next[j]。规则：next[1]=0；j>1 时 next[j] 等于 pattern[1..j-1] 的最长相等真前缀与真后缀长度加 1。空串返回 [0]。',
    entry: 'solve',
    starter: STARTER,
    language: 'js',
    tests: [
      {
        name: '经典模式串 abaabc',
        args: ['abaabc'],
        expected: [0, 0, 1, 1, 2, 2, 3],
      },
      { name: '全相同字符 aaaa', args: ['aaaa'], expected: [0, 0, 1, 2, 3] },
      { name: '无相等前后缀 abc', args: ['abc'], expected: [0, 0, 1, 1] },
      {
        name: '交错模式串 ababaca',
        args: ['ababaca'],
        expected: [0, 0, 1, 1, 2, 3, 4, 1],
      },
      { name: '单字符', args: ['a'], expected: [0, 0] },
      { name: '空串', args: [''], expected: [0] },
    ],
    hints: [
      '用 next = new Array(m + 1).fill(0) 建表；next[1] 保持 0。',
      'i 从 1 开始指向“当前要填的位置前一位”，j 表示已匹配的前缀长度。',
      '循环条件 i < m：若 j === 0 或 pattern[i-1] === pattern[j-1]，则 ++i、++j 后令 next[i]=j；否则 j = next[j]。',
    ],
  },
  quiz: [
    {
      id: 'q1',
      stem: '按严蔚敏教材（从 1 编号）的定义，next[1] 的值是多少？',
      options: ['0', '1', '-1', '等于模式串长度'],
      answer: 0,
      explain: 'next[1]=0 是哨兵值，表示模式串首字符失配时只能让主串指针后移。',
      syllabusId: 'C-DS-04-05',
    },
    {
      id: 'q2',
      stem: '模式串 p="abaabc"，其 next[4] 等于多少？',
      options: ['1', '2', '3', '4'],
      answer: 1,
      explain: 'p[1..3]="aba" 的最长相等真前缀与真后缀为 "a"，长度 1，故 next[4]=1+1=2。',
      syllabusId: 'C-DS-04-05',
    },
    {
      id: 'q3',
      stem: '关于 next 数组的说法正确的是？',
      options: [
        'next 数组与主串内容有关',
        'next[j] 的前缀、后缀必须包含整个 p[1..j-1]',
        '求 next 的时间复杂度为 O(m)，且只依赖模式串',
        'next[1] 的值随模式串首字符变化',
      ],
      answer: 2,
      explain:
        'next 只由模式串决定，可在匹配前预处理；求法本质是模式串自匹配，时间 O(m)。前缀/后缀必须是真前缀/真后缀，不能取整个子串。',
      syllabusId: 'C-DS-04-05',
    },
  ],
};