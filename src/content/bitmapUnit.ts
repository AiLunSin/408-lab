import type { UnitContent } from './types';

const STARTER = `// 位示图定位：每个字有 bitsPerWord 位，块号从 0 开始连续编号。
// 参数：words 为位示图字数；bitsPerWord 为每个字的位数；
//       blockNo 为磁盘块号（0 <= blockNo < words * bitsPerWord）。
// 返回：[字号, 位号]，均为 0 基；块号越界时返回 [-1, -1]。
function solve(words, bitsPerWord, blockNo) {
  // TODO: 先判越界，再按“字号 = 块号 / 每字位数、位号 = 块号 % 每字位数”定位
  return [blockNo, blockNo];
}
`;

export const bitmapUnit: UnitContent = {
  id: 'os-bitmap',
  title: '位示图法管理磁盘空间',
  course: '操作系统',
  chapter: '文件管理',
  level: 'basic',
  summary:
    '位示图用一位表示一个磁盘块的空闲状态，所有位按字组织成二维数组。块号从 0 连续编号时，字号 = ⌊块号 / 每字位数⌋，位号 = 块号 mod 每字位数；分配时把对应位置 1，回收时置 0。',
  syllabus: [
    {
      syllabusId: 'C-OS-04-09',
      text: '磁盘空间管理（位示图、空闲链表、成组链接、空闲表）',
    },
  ],
  explain: {
    paragraphs: [
      '磁盘空间管理要解决两个问题：如何记录哪些块空闲、如何快速分配与回收。位示图法为每个磁盘块分配一个二进制位，0 表示空闲、1 表示已分配（或相反，取决于约定），所有位按字排成一个二维数组。',
      '设每个字有 b 位、位示图共 m 个字，则最多可描述 m×b 个磁盘块，块号通常从 0 开始连续编号。块号与二维位置的换算本质是“把块号按每字位数分行”。',
      '定位公式：字号（行号）= ⌊块号 / b⌋，位号（列号）= 块号 mod b，二者均从 0 开始。例如每字 32 位时，块号 31 落在第 0 字第 31 位，块号 32 落在第 1 字第 0 位。',
      '分配一个块时，扫描位示图找到值为 0 的位，把它置 1，并按上述公式反算出块号；回收时根据块号算出字号、位号，把该位清 0。由于定位是直接计算，位示图的分配/回收是 O(1) 的。',
      '位示图的优点是结构简单、便于随机定位；缺点是位示图本身要占用主存，且块数很多时扫描空闲位仍需时间。408 常考字号/位号计算，以及位示图与空闲链表、成组链接的适用场景对比。',
    ],
    points: [
      '一位对应一个磁盘块，0 空闲、1 占用（约定可变）。',
      '块号从 0 开始：字号 = ⌊块号 / 位数字⌋。',
      '位号 = 块号 mod 位数字。',
      '越界块号应判为无效；分配置 1、回收清 0。',
    ],
  },
  viz: 'array',
  vizData: {
    cells: [32, 32, 1, 0],
    steps: [
      { text: '设每个字 32 位，位示图第 0 字描述块号 0~31，第 1 字描述块号 32~63。', cells: [32, 32, 0, 0], highlight: [0, 1] },
      { text: '块号 31：31 / 32 = 0 余 31，落在第 0 字第 31 位。', cells: [32, 32, 0, 31], highlight: [2, 3] },
      { text: '块号 32：32 / 32 = 1 余 0，落在第 1 字第 0 位，正好换行。', cells: [32, 32, 1, 0], highlight: [2, 3] },
      { text: '块号 100（每字 8 位）：100 / 8 = 12 余 4，即第 12 字第 4 位。', cells: [8, 100, 12, 4], highlight: [0, 1, 2, 3] },
    ],
  },
  exercise: {
    kind: 'function',
    id: 'os-bitmap-01',
    title: '计算位示图中的字号与位号',
    statement:
      '实现 solve(words, bitsPerWord, blockNo)：words 为位示图字数，bitsPerWord 为每个字的位数，blockNo 为 0 基磁盘块号。返回 [字号, 位号]（均为 0 基）；若 blockNo 不在 0 ~ words×bitsPerWord−1 范围内，返回 [-1, -1]。',
    entry: 'solve',
    starter: STARTER,
    language: 'js',
    tests: [
      { name: '块号 0', args: [32, 32, 0], expected: [0, 0] },
      { name: '块号 31', args: [32, 32, 31], expected: [0, 31] },
      { name: '块号 32 换行', args: [32, 32, 32], expected: [1, 0] },
      { name: '16 字 × 16 位最后一块', args: [16, 16, 255], expected: [15, 15] },
      { name: '每字 8 位、块号 100', args: [64, 8, 100], expected: [12, 4] },
      { name: '块号越界', args: [4, 8, 32], expected: [-1, -1] },
    ],
    hints: [
      '先计算总块数 words * bitsPerWord，判断 blockNo 是否越界。',
      '字号 = Math.floor(blockNo / bitsPerWord)。',
      '位号 = blockNo % bitsPerWord。',
      '返回长度为 2 的数组 [字号, 位号]。',
    ],
  },
  quiz: [
    {
      id: 'q1',
      stem: '位示图中每个字 32 位，块号从 0 开始，块号 65 对应的字号和位号是？',
      options: ['第 2 字第 1 位', '第 1 字第 33 位', '第 2 字第 0 位', '第 1 字第 1 位'],
      answer: 0,
      explain: '65 / 32 = 2 余 1，所以是第 2 字（0 基）第 1 位；位号不会超过 31。',
      syllabusId: 'C-OS-04-09',
    },
    {
      id: 'q2',
      stem: '位示图法中，分配一个磁盘块时通常把对应位怎样处理？',
      options: ['置 1', '清 0', '取反两次', '保持不变'],
      answer: 0,
      explain: '按“0 空闲、1 占用”的约定，分配时把对应位置 1，回收时清 0。',
      syllabusId: 'C-OS-04-09',
    },
    {
      id: 'q3',
      stem: '用位示图管理磁盘空间的主要优点是？',
      options: ['不需要占用主存', '便于随机定位，分配回收快', '只能顺序分配', '自动完成磁盘调度'],
      answer: 1,
      explain: '位示图可直接由块号算出字号、位号，随机定位与分配回收方便；代价是位示图本身占主存。',
      syllabusId: 'C-OS-04-09',
    },
  ],
};