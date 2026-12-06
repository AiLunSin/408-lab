import type { UnitContent } from './types';

const STARTER = `// elements：线性表的元素（一维数组，按逻辑次序存放）。
// queries：若干 1-based 位序；返回这些位序对应的元素，越界（<1 或 >长度）返回 null。
function solve(elements, queries) {
  // TODO: 位序从 1 开始，需换算成下标 i-1；越界应返回 null（当前越界返回 0，需修正）
  return queries.map((i) => (i >= 1 && i <= elements.length ? elements[i - 1] : 0));
}
`;

export const linearListUnit: UnitContent = {
  id: 'ds-linear-list',
  title: '线性表的定义与逻辑特性',
  course: '数据结构',
  chapter: '线性表',
  level: 'basic',
  summary:
    '线性表是由 n 个同类型数据元素构成的有限序列。除第一个元素外每个元素有且仅有一个直接前驱，除最后一个元素外每个元素有且仅有一个直接后继；空表也是线性表。',
  syllabus: [
    {
      syllabusId: 'C-DS-02-01',
      text: '线性表的定义与逻辑特性：有穷序列、唯一前驱/后继（首尾除外）',
    },
  ],
  explain: {
    paragraphs: [
      '线性表（Linear List）是由 n（n≥0）个数据元素构成的有限序列。当 n=0 时称为空表。序列中的元素具有相同的数据类型，并且元素之间存在先后次序，这个次序是逻辑上的，与它们在内存中如何存放无关。',
      '线性表的逻辑特性是：除第一个元素外，每一个元素都有且仅有一个直接前驱；除最后一个元素外，每一个元素都有且仅有一个直接后继。第一个元素没有前驱，最后一个元素没有后继。正是这一"一对一"的线性关系，使线性表成为最基础的线性结构。',
      '这里要强调"有限""同类型""有序"三个要点：元素个数必须是有限的；所有元素类型相同；元素之间按位序排成一条线。不要把"空表"排除在外——空表同样满足线性表的定义，只是长度为 0。',
      '位序（序号）通常从 1 开始计数：第 1 个元素、第 2 个元素……第 n 个元素。而数组下标从 0 开始，所以"按位序 i 访问"对应数组下标 i-1。位序小于 1 或大于表长都属于非法访问。线性表可以采用顺序存储（数组）或链式存储（链表）实现，但逻辑特性不随存储方式改变。',
    ],
    points: [
      '线性表是 n 个同类型元素的有限序列，n=0 时为空表。',
      '除首尾外，每个元素有唯一直接前驱和唯一直接后继。',
      '第一个元素无前驱，最后一个元素无后继。',
      '位序从 1 开始，按位序 i 访问对应下标 i-1；越界非法。',
      '逻辑特性与存储方式（顺序/链式）无关。',
    ],
  },
  viz: 'array',
  vizData: {
    cells: [12, 25, 8, 40, 17],
    steps: [
      {
        text: '线性表 (12, 25, 8, 40, 17) 共 5 个元素，是有穷序列，每个元素同类型。',
        cells: [12, 25, 8, 40, 17],
        highlight: [0, 1, 2, 3, 4],
      },
      {
        text: '第 1 个元素 12 没有前驱，只有唯一的后继 25。',
        cells: [12, 25, 8, 40, 17],
        highlight: [0],
      },
      {
        text: '第 3 个元素 8 有唯一前驱 25 和唯一后继 40。',
        cells: [12, 25, 8, 40, 17],
        highlight: [2],
      },
      {
        text: '第 5 个元素 17 只有前驱 40，没有后继，是表尾。',
        cells: [12, 25, 8, 40, 17],
        highlight: [4],
      },
    ],
  },
  exercise: {
    kind: 'function',
    id: 'ds-linear-list-01',
    title: '按位序访问线性表元素',
    statement:
      '实现 solve(elements, queries)。elements 是线性表的元素（一维数组，按逻辑次序存放），queries 是一组 1-based 位序。返回与 queries 等长的新数组，给出每个位序对应的元素；位序小于 1 或大于表长时该位置返回 null。',
    entry: 'solve',
    starter: STARTER,
    language: 'js',
    tests: [
      {
        name: '访问第 1、3、5 个元素',
        args: [[10, 20, 30, 40, 50], [1, 3, 5]],
        expected: [10, 30, 50],
      },
      {
        name: '只有一个元素时访问第 1 个',
        args: [[7], [1]],
        expected: [7],
      },
      {
        name: '空表任意位序越界',
        args: [[], [1]],
        expected: [null],
      },
      {
        name: '位序 0 与超过表长都越界',
        args: [[1, 2, 3], [0, 4]],
        expected: [null, null],
      },
      {
        name: '重复访问同一位序',
        args: [[5, 6, 7], [2, 2]],
        expected: [6, 6],
      },
      {
        name: '字符串元素按位序访问',
        args: [['a', 'b', 'c'], [3, 1]],
        expected: ['c', 'a'],
      },
      {
        name: '负位序越界',
        args: [[1, 2, 3, 4], [-1, 2]],
        expected: [null, 2],
      },
      {
        name: '部分越界',
        args: [[9, 8], [1, 2, 3]],
        expected: [9, 8, null],
      },
    ],
    hints: [
      '位序从 1 开始，取元素时下标要减 1。',
      '先判断 1 ≤ i ≤ elements.length，否则该位置返回 null。',
      '用 map 生成与 queries 等长、顺序一致的结果数组。',
    ],
  },
  quiz: [
    {
      id: 'ds-linear-list-q1',
      stem: '线性表中除第一个元素外，每个元素有几个直接前驱？',
      options: ['0 个', '1 个', '2 个', '任意多个'],
      answer: 1,
      explain: '线性表是"一对一"的线性结构，除第一个元素外每个元素有且仅有一个直接前驱。',
      syllabusId: 'C-DS-02-01',
    },
    {
      id: 'ds-linear-list-q2',
      stem: '下列关于线性表的说法，正确的是？',
      options: [
        '线性表中元素的类型可以互不相同',
        '线性表的元素个数是有限的',
        '线性表必须用数组存储',
        '空表不是线性表',
      ],
      answer: 1,
      explain: '线性表是有限序列，元素类型相同；顺序或链式存储都可实现；空表长度为 0，仍是线性表。',
      syllabusId: 'C-DS-02-01',
    },
    {
      id: 'ds-linear-list-q3',
      stem: '长度为 n 的线性表，按位序访问第 i 个元素（1≤i≤n），对应数组下标是？',
      options: ['i', 'i-1', 'i+1', 'n-i'],
      answer: 1,
      explain: '位序从 1 开始而数组下标从 0 开始，因此位序 i 对应下标 i-1。',
      syllabusId: 'C-DS-02-01',
    },
  ],
};