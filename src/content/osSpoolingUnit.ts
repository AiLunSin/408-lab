import type { UnitContent } from './types';

const STARTER = `// SPOOLing 假脱机技术组成分类：
//   0 = 井（磁盘上的输入/输出存储区）
//   1 = 外围控制进程
//   2 = 设备或技术特性
// solve(items)：items 是 SPOOLing 组成标识数组，返回同长度的类别编号数组。
// 题目只会给出下面列出的标识。
function solve(items) {
  // TODO: 返回每个标识所属的类别编号
  return items.map(() => -1);
}
`;

export const osSpoolingUnit: UnitContent = {
  id: 'os-spooling',
  title: 'SPOOLing 假脱机技术',
  course: '操作系统',
  chapter: '输入输出管理',
  level: 'advanced',
  summary:
    'SPOOLing（假脱机）技术用磁盘上的输入井、输出井模拟脱机输入输出，并配以输入进程、输出进程，配合内存缓冲区，把独占设备改造成可共享的“虚拟设备”。它提高了独占设备（如打印机）的利用率，使用户进程不必等待慢速设备，典型应用是打印共享。',
  syllabus: [
    {
      syllabusId: 'C-OS-05-10',
      text: 'SPOOLing 技术（假脱机）',
    },
  ],
  explain: {
    paragraphs: [
      'SPOOLing 是 Simultaneous Peripheral Operations On-Line 的缩写，即“同时的外围设备联机操作”，中文称假脱机技术。它用软件方式模拟脱机输入输出，核心是在磁盘上开辟输入井与输出井，并引入输入进程、输出进程来搬运数据。',
      '输入井和输出井是磁盘上的两块存储区域。输入井暂存从输入设备读入的数据，输出井暂存用户进程要输出的数据。由于在磁盘上，容量较大，可以缓冲多道程序的数据。',
      '输入进程（外围控制进程之一）负责把输入设备的数据预先读入输入井；输出进程负责把输出井中的数据在设备空闲时输出到设备。用户进程与这些进程通过缓冲区、队列协作，从而不必直接与慢速设备同步。',
      'SPOOLing 的关键作用是：把原本只能由一个用户独占使用的设备（独占设备，如打印机）改造成可被多个用户共享的虚拟设备，提高了设备利用率；同时用户进程只需把输出写入输出井即可继续运行，不必等待设备完成，缩短了等待时间。',
      '需要注意，SPOOLing 是以空间换时间：用磁盘空间做缓冲，实现设备的逻辑共享。它与脱机输入输出的思想一致，但由软件在同一台机器上在线完成，故称“假脱机”。',
    ],
    points: [
      'SPOOLing = 假脱机，用软件模拟脱机输入输出。',
      '组成：输入井、输出井（磁盘存储区）+ 输入进程、输出进程 + 缓冲区。',
      '输入井暂存输入数据，输出井暂存待输出数据。',
      '输入/输出进程负责在设备与井之间搬运数据。',
      '把独占设备改造成共享的虚拟设备，提高利用率。',
      '以空间换时间：用磁盘空间缓冲，用户进程不必等待慢速设备。',
    ],
  },
  viz: 'array',
  vizData: {
    cells: [0, 1, 2],
    steps: [
      {
        text: 'SPOOLing 组成分三类：井 0、外围控制进程 1、设备/特性 2。',
        cells: [],
        highlight: [],
      },
      {
        text: '输入井、输出井是磁盘上的存储区，记 0。',
        cells: [0],
        highlight: [0],
      },
      {
        text: '输入进程、输出进程负责搬运数据，记 1。',
        cells: [0, 1],
        highlight: [1],
      },
      {
        text: '独占设备、虚拟设备、假脱机技术属于设备或特性，记 2。',
        cells: [0, 1, 2],
        highlight: [2],
      },
      {
        text: '总结：磁盘井缓冲 + 外围进程搬运，把独占设备变成共享虚拟设备。',
        cells: [0, 1, 2],
        highlight: [0, 1, 2],
      },
    ],
  },
  exercise: {
    kind: 'function',
    id: 'os-spooling-01',
    title: 'SPOOLing 组成归类',
    statement:
      '实现 solve(items)。items 是 SPOOLing 技术相关标识数组，请返回同长度的类别编号数组：' +
      '0 = 井（磁盘上的输入/输出存储区），1 = 外围控制进程，2 = 设备或技术特性。' +
      '井标识：input_well（输入井）、output_well（输出井）。' +
      '外围控制进程标识：input_process（输入进程）、output_process（输出进程）。' +
      '设备或技术特性标识：exclusive_device（独占设备）、virtual_device（虚拟设备）、spooling（假脱机技术）。' +
      "例如 solve(['input_well','input_process']) 返回 [0,1]。",
    entry: 'solve',
    starter: STARTER,
    language: 'js',
    tests: [
      { name: '输入井与输入进程', args: [['input_well', 'input_process']], expected: [0, 1] },
      { name: '输入井与输出井', args: [['input_well', 'output_well']], expected: [0, 0] },
      { name: '输入进程与输出进程', args: [['input_process', 'output_process']], expected: [1, 1] },
      { name: '独占设备与虚拟设备', args: [['exclusive_device', 'virtual_device']], expected: [2, 2] },
      { name: '输出井与假脱机技术', args: [['output_well', 'spooling']], expected: [0, 2] },
      { name: '输出进程、输入井与虚拟设备', args: [['output_process', 'input_well', 'virtual_device']], expected: [1, 0, 2] },
      { name: '三项混合', args: [['input_process', 'output_well', 'exclusive_device']], expected: [1, 0, 2] },
      { name: '假脱机与输出井', args: [['spooling', 'output_well']], expected: [2, 0] },
      { name: '虚拟设备与输出进程', args: [['virtual_device', 'output_process']], expected: [2, 1] },
    ],
    hints: [
      '看到“输入井、输出井”归井 0（磁盘存储区）。',
      '看到“输入进程、输出进程”归外围控制进程 1。',
      '看到“独占设备、虚拟设备、假脱机”归设备或技术特性 2。',
    ],
  },
  quiz: [
    {
      id: 'os-spooling-q1',
      stem: 'SPOOLing 技术中的输入井和输出井位于何处？',
      options: ['CPU 内部寄存器', '磁盘上', 'Cache 中', '打印机的缓冲区'],
      answer: 1,
      explain: '输入井与输出井是磁盘上开辟的存储区域，用大容量磁盘缓冲输入输出数据。',
      syllabusId: 'C-OS-05-10',
    },
    {
      id: 'os-spooling-q2',
      stem: 'SPOOLing 技术的主要作用是？',
      options: [
        '把共享设备变成独占设备',
        '把独占设备改造成可共享的虚拟设备，提高设备利用率',
        '替代 CPU 完成运算',
        '减少磁盘容量',
      ],
      answer: 1,
      explain: 'SPOOLing 用磁盘井和外围控制进程，把打印机等独占设备改造成可共享的虚拟设备，提高利用率。',
      syllabusId: 'C-OS-05-10',
    },
    {
      id: 'os-spooling-q3',
      stem: 'SPOOLing 技术体现的典型思想是？',
      options: ['以时间换空间', '以空间换时间', '完全不需要硬件', '只适用于输入设备'],
      answer: 1,
      explain: 'SPOOLing 用磁盘空间做缓冲，使用户进程不必等待慢速设备，属于以空间换时间。',
      syllabusId: 'C-OS-05-10',
    },
  ],
};