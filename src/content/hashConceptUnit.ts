import type { UnitContent } from './types';

const STARTER = `// 线性探测法散列表：表长 size，散列函数 h(k) = k % size。
// keys 互不相同且均为非负整数，按给定顺序插入。
// 返回 [table, collisionCount]：
//   table：长度为 size 的数组，槽内存放对应的 key，空槽用 null；
//   collisionCount：发生冲突的插入次数——某个 key 的初始散列槽 h(k) 已被占用时计 1 次，
//                   后续探测到其他被占槽不再重复计数，每个 key 最多计 1 次。
function solve(keys, size) {
  // TODO: 对每个 key 从 h(k) 开始线性探测，找到空槽后放入，并统计冲突次数
  return [keys, 0];
}
`;

export const hashConceptUnit: UnitContent = {
  id: 'ds-hash-concept',
  title: '散列表基本概念与线性探测',
  course: '数据结构',
  chapter: '查找',
  level: 'basic',
  summary:
    '散列表用散列函数 h(k) 把关键字映射到存储地址，理想查找为 O(1)。不同关键字映射到同一地址称为冲突。装填因子 α=n/m 衡量表的装满程度，α 越大冲突越多。线性探测法在冲突时依次检查后继槽，是开放定址法中最简单的一种。',
  syllabus: [
    {
      syllabusId: 'C-DS-07-09',
      text: '散列表基本概念：散列函数、散列地址、冲突、装填因子 α',
    },
  ],
  explain: {
    paragraphs: [
      '散列表（哈希表）的基本思想是建立关键字 k 与存储地址之间的直接映射 h(k)，查找时只需计算一次函数值即可定位，平均时间复杂度接近 O(1)。h 称为散列函数，h(k) 称为散列地址。',
      '由于关键字集合通常远大于表长 m，不同关键字可能被映射到同一地址，即 h(k1)=h(k2) 而 k1≠k2，这种现象称为冲突，k1、k2 称为同义词。冲突只能减少、不能完全避免，因此必须有冲突处理方法。',
      '装填因子 α = 表中已存记录数 n / 表长 m，它反映表的装满程度。α 越大，空闲槽越少，冲突概率越高；α 越小，查找越快但空间浪费越多。开放定址法要求 α<1。',
      '线性探测法（开放定址法的一种）在插入时从 h(k) 开始，若该槽已被占用，就依次探测 (h(k)+1) mod m、(h(k)+2) mod m……直到找到空槽。查找时同样从 h(k) 开始顺序比较，遇到空槽说明查找失败。',
      '线性探测的缺点是容易产生堆积（聚集）：一段连续被占用的槽会让后续散列到该区域的元素不断向后探测，使平均查找长度变长。改进方法有平方探测、双散列和链地址法等。',
      '本单元用 h(k)=k mod size，keys 互不相同。collisionCount 统计发生冲突的插入次数：某个 key 的初始散列槽 h(k) 已被占用时计 1 次，之后线性探测到其他被占槽不再重复计数，每个 key 最多计 1 次。',
    ],
    points: [
      '散列函数把关键字映射为散列地址，理想查找 O(1)。',
      '冲突：不同关键字映射到同一地址；同义词是产生冲突的关键字。',
      '装填因子 α=n/m；开放定址法必须 α<1。',
      '线性探测遇冲突时依次检查后继槽，容易产生堆积。',
      '冲突次数按「初始散列槽已被占用」统计，每个 key 最多计 1 次。',
    ],
  },
  viz: 'array',
  vizData: {
    cells: [-1, 15, 8, -1, 11, 12, 27],
    steps: [
      { text: '表长 m=7，h(k)=k mod 7，初始全空（-1 表示空槽）。', cells: [-1, -1, -1, -1, -1, -1, -1], highlight: [] },
      { text: '插入 15：15 mod 7=1，槽 1 为空，直接放入，无冲突。', cells: [-1, 15, -1, -1, -1, -1, -1], highlight: [1] },
      { text: '插入 11：11 mod 7=4，槽 4 为空；插入 27：27 mod 7=6，槽 6 为空。', cells: [-1, 15, -1, -1, 11, -1, 27], highlight: [4, 6] },
      { text: '插入 8：8 mod 7=1，槽 1 已被 15 占用，冲突 1 次；线性探测到槽 2 为空，放入 8。', cells: [-1, 15, 8, -1, 11, -1, 27], highlight: [1, 2] },
      { text: '插入 12：12 mod 7=5，槽 5 为空，无冲突。最终冲突次数 1。', cells: [-1, 15, 8, -1, 11, 12, 27], highlight: [5] },
    ],
  },
  exercise: {
    kind: 'function',
    id: 'ds-hash-concept-01',
    title: '实现线性探测法散列表并统计冲突',
    statement:
      '实现 solve(keys, size)。表长为 size，散列函数 h(k)=k mod size（keys 互不相同、均为非负整数），按给定顺序插入。采用线性探测：从 h(k) 开始，若槽已被占用则依次检查 (h(k)+1) mod size 等后继槽，直到找到空槽。返回 [table, collisionCount]：table 是长度为 size 的数组，槽内存放 key、空槽为 null；collisionCount 是发生冲突的插入次数——某个 key 的初始散列槽 h(k) 已被占用时计 1 次，后续探测到其他被占槽不再重复计数，每个 key 最多计 1 次。',
    entry: 'solve',
    starter: STARTER,
    language: 'js',
    tests: [
      {
        name: '一次冲突后线性探测',
        args: [[15, 11, 27, 8, 12], 7],
        expected: [[null, 15, 8, null, 11, 12, 27], 1],
      },
      {
        name: '全部散列到 0 号槽，依次堆叠',
        args: [[7, 14, 21], 7],
        expected: [[7, 14, 21, null, null, null, null], 2],
      },
      { name: '互不冲突', args: [[1, 8, 2, 9], 5], expected: [[null, 1, 2, 8, 9], 0] },
      { name: '空表', args: [[], 4], expected: [[null, null, null, null], 0] },
      { name: '含 0 的连续同余', args: [[0, 4, 8], 4], expected: [[0, 4, 8, null], 2] },
      { name: '单元素', args: [[5], 3], expected: [[null, null, 5], 0] },
      { name: '三个同余元素', args: [[3, 6, 9], 3], expected: [[3, 6, 9], 2] },
    ],
    hints: [
      '用 Array(size).fill(null) 初始化表。',
      '对每个 key 先算 start = key % size；若 table[start] 已被占用则 collisionCount 加 1。',
      '随后用 while 循环从 start 向后找空槽，探测过程中的被占槽不再重复计数。',
      '找到空槽后放入 key，再处理下一个 key。',
    ],
  },
  quiz: [
    {
      id: 'ds-hash-concept-q1',
      stem: '散列表的装填因子 α 的定义是？',
      options: ['表长 / 记录数', '已存记录数 / 表长', '冲突次数 / 表长', '关键字总数 / 散列函数值'],
      answer: 1,
      explain: '装填因子 α = n/m，其中 n 为已存记录数、m 为表长，反映表的装满程度。',
      syllabusId: 'C-DS-07-09',
    },
    {
      id: 'ds-hash-concept-q2',
      stem: '线性探测法的主要缺点是？',
      options: [
        '无法处理冲突',
        '删除元素非常方便',
        '容易产生堆积，导致平均查找长度变长',
        '要求装填因子大于 1',
      ],
      answer: 2,
      explain: '线性探测会把冲突元素放到相邻槽，连续占用的区域不断扩展，形成堆积（聚集），使后续查找变慢。',
      syllabusId: 'C-DS-07-09',
    },
    {
      id: 'ds-hash-concept-q3',
      stem: '表长 m=7、h(k)=k mod 7 时，依次插入 7、14、21，第二个元素 14 的冲突情况是？',
      options: ['无冲突，直接放入槽 0', '槽 0 已占用，发生 1 次冲突', '槽 1 已占用，发生 1 次冲突', '散列函数无法计算'],
      answer: 1,
      explain: '14 mod 7=0，槽 0 已被 7 占用，故发生 1 次冲突，线性探测后放入槽 1。',
      syllabusId: 'C-DS-07-09',
    },
  ],
};