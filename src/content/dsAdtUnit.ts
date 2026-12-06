import type { UnitContent } from './types';

const STARTER = `// 抽象数据类型（ADT）三要素分类：
//   0 = 数据对象
//   1 = 数据关系
//   2 = 基本操作
// solve(items)：items 是 ADT 概念标识数组，返回同长度的类别编号数组。
// 题目只会给出下面列出的标识。
function solve(items) {
  // TODO: 返回每个标识所属的类别编号
  return items.map(() => -1);
}
`;

export const dsAdtUnit: UnitContent = {
  id: 'ds-adt',
  title: '抽象数据类型（ADT）与三要素',
  course: '数据结构',
  chapter: '绪论',
  level: 'basic',
  summary:
    '抽象数据类型（ADT）是从问题抽象出的数学模型及定义在该模型上的一组操作，由数据对象、数据关系、基本操作三要素构成。它只描述“做什么”，不关心“怎么做”，把定义与实现分离，体现封装思想。数据类型则还强调取值范围与允许的操作在具体实现上的绑定。',
  syllabus: [
    {
      syllabusId: 'C-DS-01-04',
      text: '数据类型、抽象数据类型（ADT）的定义与三要素（数据对象、数据关系、基本操作）',
    },
  ],
  explain: {
    paragraphs: [
      '数据类型（Data Type）是一组值的集合以及定义在这组值上的一组操作。例如 C 语言的 int 既有取值范围，又有加减乘除等运算。数据类型把“值的集合”与“操作”绑定在一起，是程序设计语言层面的概念。',
      '抽象数据类型（Abstract Data Type，ADT）是从具体问题中抽象出来的数学模型，以及定义在该模型上的一组操作。它强调抽象：只规定数据对象是什么、元素之间存在什么关系、可以执行哪些操作，而不规定这些操作在计算机内部如何实现。',
      'ADT 由三要素组成：数据对象（有哪些元素）、数据关系（元素之间如何组织，如线性关系、树形关系、图状关系）、基本操作（对数据对象能做什么，如初始化、插入、删除、查找、取值）。这三者完整刻画了一个抽象数据类型。',
      'ADT 的核心价值是“定义与实现分离”。同一 ADT（如栈、队列、字典）可以有多种实现（顺序存储、链式存储），只要对外提供的操作语义一致，使用者就无需关心内部细节，这正是封装与信息隐藏的体现。',
      '需要区分数据类型与抽象数据类型：数据类型更贴近某种具体语言与机器的表示，往往与存储实现相关；ADT 是更高层次的抽象描述，独立于具体实现，可以由不同的数据类型来实现。',
    ],
    points: [
      '数据类型 = 值的集合 + 定义在该集合上的操作。',
      'ADT = 数学模型 + 定义在该模型上的一组操作。',
      'ADT 三要素：数据对象、数据关系、基本操作。',
      'ADT 只描述“做什么”，不规定“怎么做”，定义与实现分离。',
      '同一 ADT 可有多种实现（顺序/链式），对外语义一致。',
      'ADT 比数据类型更抽象，独立于具体语言和存储实现。',
    ],
  },
  viz: 'array',
  vizData: {
    cells: [0, 1, 2],
    steps: [
      {
        text: 'ADT 三要素：数据对象、数据关系、基本操作，分别记 0、1、2。',
        cells: [],
        highlight: [],
      },
      {
        text: '数据对象描述“有哪些元素”，如元素集合、数据项，记 0。',
        cells: [0],
        highlight: [0],
      },
      {
        text: '数据关系描述“元素如何组织”，如前驱后继、逻辑关系，记 1。',
        cells: [0, 1],
        highlight: [1],
      },
      {
        text: '基本操作描述“能做什么”，如初始化、插入、删除、查找，记 2。',
        cells: [0, 1, 2],
        highlight: [2],
      },
      {
        text: '结果分类 [0,1,2]：元素归对象，组织方式归关系，动作归操作。',
        cells: [0, 1, 2],
        highlight: [0, 1, 2],
      },
    ],
  },
  exercise: {
    kind: 'function',
    id: 'ds-adt-01',
    title: 'ADT 三要素归类',
    statement:
      '实现 solve(items)。items 是 ADT 概念标识数组，请返回同长度的类别编号数组：' +
      '0 = 数据对象，1 = 数据关系，2 = 基本操作。' +
      '数据对象标识：data_object（数据对象）、element_set（元素集合）、data_item（数据项）。' +
      '数据关系标识：logical_relation（逻辑关系）、predecessor_successor（前驱后继关系）、adjacency（邻接关系）。' +
      '基本操作标识：init（初始化）、insert（插入）、delete（删除）、get（取值）、set（修改值）。' +
      "例如 solve(['data_object','insert']) 返回 [0,2]。",
    entry: 'solve',
    starter: STARTER,
    language: 'js',
    tests: [
      { name: '数据对象与插入操作', args: [['data_object', 'insert']], expected: [0, 2] },
      { name: '元素集合与数据项', args: [['element_set', 'data_item']], expected: [0, 0] },
      { name: '两类关系', args: [['logical_relation', 'predecessor_successor']], expected: [1, 1] },
      { name: '初始化与删除', args: [['init', 'delete']], expected: [2, 2] },
      { name: '邻接关系与取值', args: [['adjacency', 'get']], expected: [1, 2] },
      { name: '修改值、数据对象与逻辑关系', args: [['set', 'data_object', 'logical_relation']], expected: [2, 0, 1] },
      { name: '三项混合', args: [['element_set', 'adjacency', 'insert']], expected: [0, 1, 2] },
      { name: '数据项与前驱后继', args: [['data_item', 'predecessor_successor']], expected: [0, 1] },
      { name: '初始化与元素集合', args: [['init', 'element_set']], expected: [2, 0] },
    ],
    hints: [
      '看到“元素、数据项、数据对象”归数据对象 0。',
      '看到“前驱后继、逻辑关系、邻接”归数据关系 1。',
      '看到“初始化、插入、删除、取值、修改”等动作归基本操作 2。',
    ],
  },
  quiz: [
    {
      id: 'ds-adt-q1',
      stem: '抽象数据类型（ADT）的三要素是？',
      options: [
        '数据的存储结构、运算时间、运算空间',
        '数据对象、数据关系、基本操作',
        '逻辑结构、存储结构、数据运算',
        '输入、处理、输出',
      ],
      answer: 1,
      explain: 'ADT 由数据对象、数据关系、基本操作三要素构成，共同刻画抽象数据类型。',
      syllabusId: 'C-DS-01-04',
    },
    {
      id: 'ds-adt-q2',
      stem: '关于抽象数据类型的说法，正确的是？',
      options: [
        'ADT 必须规定数据的具体存储方式',
        'ADT 只描述“做什么”，不规定“怎么做”，实现与定义分离',
        'ADT 就是某一种程序设计语言的整数类型',
        'ADT 只能采用链式存储',
      ],
      answer: 1,
      explain: 'ADT 是抽象描述，只规定数据对象、关系与操作语义，不规定内部实现，体现封装与信息隐藏。',
      syllabusId: 'C-DS-01-04',
    },
    {
      id: 'ds-adt-q3',
      stem: '数据类型与抽象数据类型的区别，下列描述最准确的是？',
      options: [
        '两者完全相同',
        '数据类型更贴近具体语言与存储表示，ADT 是更高层次、独立于实现的抽象',
        'ADT 一定比数据类型的取值范围小',
        '数据类型只能描述操作，不能描述值',
      ],
      answer: 1,
      explain: '数据类型把一组值与操作在具体实现上绑定；ADT 从问题抽象出现，独立于具体语言与存储实现。',
      syllabusId: 'C-DS-01-04',
    },
  ],
};