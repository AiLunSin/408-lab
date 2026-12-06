import type { UnitContent } from './types';

const STARTER = `// 文件逻辑结构归类：
//   0 = 无结构（流式）文件
//   1 = 顺序文件
//   2 = 索引文件
//   3 = 索引顺序文件
// solve(items)：items 是文件逻辑结构特性标识数组，返回同长度的类别编号数组。
function solve(items) {
  // TODO: 将每个特性标识归入对应类别
  return items.map(() => -1);
}
`;

export const osFileLogicUnit: UnitContent = {
  id: 'os-file-logic-structure',
  title: '文件逻辑结构（无结构/顺序/索引/索引顺序）',
  course: '操作系统',
  chapter: '文件管理',
  level: 'basic',
  summary:
    '文件逻辑结构是文件在用户眼中的组织形式。无结构文件把文件看成字节流；顺序文件按记录顺序存放；索引文件为记录建立索引表以支持随机访问；索引顺序文件把记录分组，组间建索引、组内顺序查找，兼顾顺序访问与随机访问。',
  syllabus: [
    {
      syllabusId: 'C-OS-04-02',
      text: '文件逻辑结构（无结构/顺序/索引/索引顺序）',
    },
  ],
  explain: {
    paragraphs: [
      '文件逻辑结构描述文件内部记录的组织方式，是用户使用文件时看到的结构，与文件在磁盘上的物理结构不同。常见的逻辑结构有：无结构文件、顺序文件、索引文件和索引顺序文件。',
      '无结构文件又称流式文件，文件被看作一串连续的字节流，不划分记录，也没有记录边界。它适合存放文本、源代码、日志等长度不固定或无需按记录处理的数据，操作系统只负责按字节读写。',
      '顺序文件把记录按某种顺序依次存放，记录可以是定长或变长。按顺序访问时效率很高，适合批量处理；但按关键字随机查找时需要从头扫描，平均查找长度较大。',
      '索引文件为每个记录（或记录组）建立索引表，索引项保存关键字与记录位置。查找时先查索引表定位记录，支持按关键字随机访问；代价是需要额外的索引空间，且记录增删时可能要更新索引。',
      '索引顺序文件结合了顺序文件与索引文件的优点：把记录按关键字分组，组内记录顺序存放，再为每组建立索引项。查找时先查索引定位到组，再在组内顺序查找，既支持顺序访问又显著提高随机查找效率。',
    ],
    points: [
      '无结构文件 = 字节流，无记录边界，适合文本与日志。',
      '顺序文件记录按顺序存放，顺序访问快、随机查找慢。',
      '索引文件为记录建立索引表，支持按关键字随机访问。',
      '索引顺序文件先分组建索引，组内顺序查找，兼顾两种访问。',
      '文件逻辑结构面向用户，物理结构面向存储介质。',
    ],
  },
  viz: 'array',
  vizData: {
    cells: [0, 1, 2, 3],
    steps: [
      {
        text: '四类逻辑结构：无结构 0、顺序 1、索引 2、索引顺序 3。',
        cells: [0, 1, 2, 3],
        highlight: [0, 1, 2, 3],
      },
      {
        text: '无结构文件把文件看成连续字节流，没有记录边界，记 0。',
        cells: [0],
        highlight: [0],
      },
      {
        text: '顺序文件按记录顺序存放，适合顺序扫描，记 1。',
        cells: [1],
        highlight: [1],
      },
      {
        text: '索引文件为记录建索引表，可按关键字直接定位，记 2。',
        cells: [2],
        highlight: [2],
      },
      {
        text: '索引顺序文件先查索引到组、再组内顺序查，记 3。',
        cells: [3],
        highlight: [3],
      },
    ],
  },
  exercise: {
    kind: 'function',
    id: 'os-file-logic-01',
    title: '文件逻辑结构归类',
    statement:
      '实现 solve(items)。items 是文件逻辑结构特性标识数组，请返回同长度的类别编号数组：' +
      '0 = 无结构（流式）文件，1 = 顺序文件，2 = 索引文件，3 = 索引顺序文件。' +
      '无结构文件标识：stream（字节流）、byte_stream（无记录边界的字节流）、no_record_boundary（不划分记录）。' +
      '顺序文件标识：sequential（按记录顺序存放）、record_in_order（记录依次排列）、fixed_length_record（定长记录顺序存放）。' +
      '索引文件标识：index_file（索引文件）、index_table（为记录建立索引表）、direct_access_by_key（按关键字直接定位）。' +
      '索引顺序文件标识：indexed_sequential（索引顺序文件）、index_group（分组建索引）、isam（索引顺序存取方法）。' +
      "例如 solve(['stream','index_table']) 返回 [0,2]。",
    entry: 'solve',
    starter: STARTER,
    language: 'js',
    tests: [
      { name: '字节流与顺序记录', args: [['stream', 'sequential']], expected: [0, 1] },
      { name: '索引表与分组索引', args: [['index_table', 'index_group']], expected: [2, 3] },
      { name: '无记录边界与按关键字定位', args: [['no_record_boundary', 'direct_access_by_key']], expected: [0, 2] },
      { name: '记录依次排列与 ISAM', args: [['record_in_order', 'isam']], expected: [1, 3] },
      { name: '定长记录与字节流', args: [['fixed_length_record', 'byte_stream']], expected: [1, 0] },
      { name: '索引文件与索引顺序文件', args: [['index_file', 'indexed_sequential']], expected: [2, 3] },
      { name: '三项混合', args: [['stream', 'indexed_sequential', 'index_table']], expected: [0, 3, 2] },
      { name: '顺序文件两项', args: [['sequential', 'record_in_order']], expected: [1, 1] },
      { name: '索引顺序与无结构', args: [['index_group', 'no_record_boundary']], expected: [3, 0] },
    ],
    hints: [
      '字节流、无记录边界归无结构文件 0。',
      '按记录顺序存放、定长记录依次排列归顺序文件 1。',
      '为记录建索引、按关键字直接定位归索引文件 2。',
      '分组建索引、组内顺序查找（ISAM）归索引顺序文件 3。',
    ],
  },
  quiz: [
    {
      id: 'os-file-logic-q1',
      stem: '无结构（流式）文件最适合存放下列哪类数据？',
      options: ['定长记录的数据库表', '文本、源代码、日志等字节流', '需要按关键字随机访问的记录', '必须分组建索引的记录'],
      answer: 1,
      explain: '无结构文件把文件看作连续字节流，不划分记录，适合文本、源代码、日志等无需按记录处理的数据。',
      syllabusId: 'C-OS-04-02',
    },
    {
      id: 'os-file-logic-q2',
      stem: '索引文件的主要优点是？',
      options: [
        '不需要额外的索引空间',
        '支持按关键字直接定位记录，便于随机访问',
        '只能顺序访问，不能随机访问',
        '记录长度必须固定且不能修改',
      ],
      answer: 1,
      explain: '索引文件为记录建立索引表，查找时先查索引即可定位记录，支持按关键字随机访问，代价是额外的索引空间。',
      syllabusId: 'C-OS-04-02',
    },
    {
      id: 'os-file-logic-q3',
      stem: '索引顺序文件兼顾顺序访问与随机访问的方式是？',
      options: [
        '所有记录都建立独立索引项',
        '记录按关键字分组，组间建索引、组内顺序查找',
        '把文件完全打散存放',
        '只允许按写入顺序读取',
      ],
      answer: 1,
      explain: '索引顺序文件把记录分组，先通过索引定位到组，再在组内顺序查找，因此既支持顺序访问又提高了随机查找效率。',
      syllabusId: 'C-OS-04-02',
    },
  ],
};