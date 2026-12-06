import type { UnitContent } from './types';

const STARTER = `// 存储器分类：
//   0 = 随机存取存储器（RAM，易失）
//   1 = 只读存储器（ROM）
//   2 = 辅助存储器
// solve(items)：items 是存储器标识数组，返回同长度的类别编号数组。
// 题目只会给出下面列出的标识。
function solve(items) {
  // TODO: 返回每个标识所属的类别编号
  return items.map(() => -1);
}
`;

export const coMemoryCategoryUnit: UnitContent = {
  id: 'co-memory-category',
  title: '存储器分类与性能指标',
  course: '计算机组成原理',
  chapter: '存储系统',
  level: 'basic',
  summary:
    '存储器按存取方式可分为随机存取存储器（RAM，SRAM/DRAM，可读可写但断电易失）、只读存储器（ROM 及 PROM/EPROM/EEPROM/Flash，断电不丢失）和辅助存储器（磁盘、磁带、SSD）。性能指标主要有存储容量、存取时间、存储周期、存储器带宽，其中带宽 = 每次传输数据宽度 ÷ 存储周期。',
  syllabus: [
    {
      syllabusId: 'C-CO-03-02',
      text: '存储器分类与性能指标',
    },
  ],
  explain: {
    paragraphs: [
      '存储器按存储介质可分为半导体存储器、磁表面存储器和光存储器；按存取方式可分为随机存取存储器（RAM）、只读存储器（ROM）和顺序/直接存取存储器；按在系统中的作用可分为主存、Cache 和辅存。',
      'RAM 是随机存取存储器，其中 SRAM 用触发器存储信息、速度快、集成度低、成本高，常用作 Cache；DRAM 用电容存储信息、需要定期刷新、集成度高、成本低，常用作主存。RAM 断电后信息丢失，属于易失性存储器。',
      'ROM 是只读存储器，正常工作时只能读出、不能写入，断电后信息不丢失。按可编程程度可分为掩膜 ROM、PROM（一次可编程）、EPROM（紫外线擦除）、EEPROM（电擦除）以及 Flash（闪存）。',
      '辅助存储器（外存）包括磁盘、磁带、固态硬盘 SSD 等，容量大、成本低、可长期保存数据，但存取速度慢于主存，CPU 不能直接访问，需要先调入主存。',
      '性能指标主要包括：存储容量（存储单元总数×每单元位数）、存取时间（从发出读写命令到完成所需时间）、存储周期（连续两次访问的最小时间间隔，通常大于存取时间）、存储器带宽（单位时间传输的数据量，带宽 = 数据宽度 ÷ 存储周期）。',
    ],
    points: [
      '按存取方式：RAM（随机存取）、ROM（只读）、顺序/直接存取存储器。',
      'SRAM 快、贵、作 Cache；DRAM 需刷新、密、作主存；二者均易失。',
      'ROM 断电不丢失：掩膜 ROM、PROM、EPROM、EEPROM、Flash。',
      '辅助存储器：磁盘、磁带、SSD，容量大但速度慢。',
      '存储周期 ≥ 存取时间；带宽 = 数据宽度 ÷ 存储周期。',
    ],
  },
  viz: 'array',
  vizData: {
    cells: [0, 1, 2],
    steps: [
      {
        text: '存储器分三类：RAM 记 0，ROM 记 1，辅助存储器记 2。',
        cells: [],
        highlight: [],
      },
      {
        text: 'SRAM、DRAM、Cache 属于随机存取存储器，断电易失，记 0。',
        cells: [0],
        highlight: [0],
      },
      {
        text: '掩膜 ROM、PROM、EPROM、EEPROM、Flash 属于只读存储器，记 1。',
        cells: [0, 1],
        highlight: [1],
      },
      {
        text: '磁盘、磁带、SSD 属于辅助存储器，容量大但速度慢，记 2。',
        cells: [0, 1, 2],
        highlight: [2],
      },
      {
        text: '带宽 = 数据宽度 ÷ 存储周期；存储周期通常大于存取时间。',
        cells: [0, 1, 2],
        highlight: [0, 1, 2],
      },
    ],
  },
  exercise: {
    kind: 'function',
    id: 'co-memory-category-01',
    title: '存储器按类别归类',
    statement:
      '实现 solve(items)。items 是存储器标识数组，请返回同长度的类别编号数组：' +
      '0 = 随机存取存储器（RAM），1 = 只读存储器（ROM），2 = 辅助存储器。' +
      'RAM 标识：sram（静态随机存储器）、dram（动态随机存储器）、cache（高速缓存）。' +
      'ROM 标识：mask_rom（掩膜 ROM）、prom（一次可编程 ROM）、eprom（可擦除可编程 ROM）、eeprom（电可擦除 ROM）、flash（闪存）。' +
      '辅助存储器标识：magnetic_disk（磁盘）、magnetic_tape（磁带）、ssd（固态硬盘）。' +
      "例如 solve(['sram','flash']) 返回 [0,1]。",
    entry: 'solve',
    starter: STARTER,
    language: 'js',
    tests: [
      { name: 'SRAM 与 Flash', args: [['sram', 'flash']], expected: [0, 1] },
      { name: 'DRAM 与 Cache', args: [['dram', 'cache']], expected: [0, 0] },
      { name: '两类 ROM', args: [['mask_rom', 'prom']], expected: [1, 1] },
      { name: 'EPROM 与 EEPROM', args: [['eprom', 'eeprom']], expected: [1, 1] },
      { name: '磁盘与磁带', args: [['magnetic_disk', 'magnetic_tape']], expected: [2, 2] },
      { name: 'SSD 与 SRAM', args: [['ssd', 'sram']], expected: [2, 0] },
      { name: 'Flash、磁盘与 DRAM', args: [['flash', 'magnetic_disk', 'dram']], expected: [1, 2, 0] },
      { name: '三项混合', args: [['cache', 'eeprom', 'ssd']], expected: [0, 1, 2] },
      { name: 'PROM 与磁带', args: [['prom', 'magnetic_tape']], expected: [1, 2] },
    ],
    hints: [
      'SRAM、DRAM、Cache 是可读可写且易失的 RAM，归 0。',
      'ROM/PROM/EPROM/EEPROM/Flash 断电不丢失，归 1。',
      '磁盘、磁带、SSD 是外存，归辅助存储器 2。',
    ],
  },
  quiz: [
    {
      id: 'co-memory-category-q1',
      stem: '存储器带宽的计算关系是？',
      options: [
        '带宽 = 存储周期 ÷ 数据宽度',
        '带宽 = 数据宽度 ÷ 存储周期',
        '带宽 = 容量 ÷ 存取时间',
        '带宽与宽度、周期无关',
      ],
      answer: 1,
      explain: '存储器带宽表示单位时间传输的数据量，等于每次传输的数据宽度除以存储周期。',
      syllabusId: 'C-CO-03-02',
    },
    {
      id: 'co-memory-category-q2',
      stem: '关于 SRAM 与 DRAM 的比较，正确的是？',
      options: [
        'SRAM 需定期刷新，DRAM 不需要',
        'SRAM 速度快、成本高，常用作 Cache；DRAM 需刷新、密度高，常用作主存',
        '两者都是只读存储器',
        'DRAM 断电后数据不丢失',
      ],
      answer: 1,
      explain: 'SRAM 用触发器、速度快、成本高，作 Cache；DRAM 用电容、需刷新、密度高，作主存；两者均为易失性 RAM。',
      syllabusId: 'C-CO-03-02',
    },
    {
      id: 'co-memory-category-q3',
      stem: '下列哪一组全部属于断电后信息不丢失的存储器？',
      options: ['SRAM、DRAM', '掩膜 ROM、EEPROM、Flash', 'Cache、主存', '寄存器、DRAM'],
      answer: 1,
      explain: 'ROM 类（掩膜 ROM、EEPROM、Flash 等）断电后信息不丢失；SRAM、DRAM、Cache、寄存器均为易失性。',
      syllabusId: 'C-CO-03-02',
    },
  ],
};