import type { UnitContent } from './types';

const STARTER = `// 软件分类：
//   0 = 系统软件   1 = 应用软件
// solve(items)：items 为软件特征标识数组，返回同长度编号数组。
function solve(items) {
  // TODO: 按特征标识归类为 0/1
  return items.map(() => -1);
}
`;

export const coSoftwareClassUnit: UnitContent = {
  id: 'co-software-class',
  title: '软件分类：系统软件与应用软件',
  course: '计算机组成原理',
  chapter: '计算机系统概述',
  level: 'basic',
  summary:
    '计算机软件分为系统软件与应用软件两大类。系统软件面向计算机本身的管理与开发，包括操作系统、编译程序、解释程序、汇编程序、数据库管理系统、设备驱动程序、链接与装入程序等，为上层应用提供运行与开发环境；应用软件面向具体应用需求，如字处理、电子表格、浏览器、游戏、CAD、媒体播放、图像处理和财务软件等。',
  syllabus: [
    {
      syllabusId: 'C-CO-01-05',
      text: '软件的分类（系统软件 / 应用软件）',
    },
  ],
  explain: {
    paragraphs: [
      '计算机软件是程序、数据和相关文档的集合，通常分为系统软件与应用软件两大类。系统软件处于硬件与应用软件之间，负责管理计算机资源并为应用软件提供运行和开发支撑。',
      '常见的系统软件包括：操作系统（管理处理机、存储器、设备与文件）、语言处理程序（编译程序、解释程序、汇编程序）、数据库管理系统、设备驱动程序，以及链接程序、装入程序等工具。',
      '应用软件是为满足用户特定应用需求而开发的软件，例如字处理软件、电子表格、浏览器、游戏、计算机辅助设计（CAD）、媒体播放器、图像处理软件和财务软件等。',
      '二者最本质的区别在于“服务对象”：系统软件服务于计算机系统本身（为应用提供平台与工具），应用软件服务于用户的具体业务或娱乐需求。理解这一层级关系，有助于对纷繁的软件正确归类。',
    ],
    points: [
      '软件分为系统软件与应用软件两大类。',
      '系统软件：操作系统、编译/解释/汇编程序、数据库管理系统、设备驱动、链接/装入程序。',
      '应用软件：字处理、电子表格、浏览器、游戏、CAD、媒体播放、图像处理、财务软件。',
      '系统软件为应用提供平台与工具，应用软件面向用户具体需求。',
    ],
  },
  viz: 'array',
  vizData: {
    cells: [0, 1],
    steps: [
      {
        text: '系统软件记 0，应用软件记 1。',
        cells: [0, 1],
        highlight: [0, 1],
      },
      {
        text: '操作系统、编译器是系统软件，记 0。',
        cells: [0, 1],
        highlight: [0],
      },
      {
        text: '字处理、浏览器是应用软件，记 1。',
        cells: [0, 1],
        highlight: [1],
      },
      {
        text: '数据库管理系统属系统软件(0)，电子表格属应用软件(1)。',
        cells: [0, 1],
        highlight: [0, 1],
      },
    ],
  },
  exercise: {
    kind: 'function',
    id: 'co-software-class-01',
    title: '软件归类',
    statement:
      '实现 solve(items)。items 是软件特征标识数组，请返回同长度编号数组：' +
      '0 = 系统软件，1 = 应用软件。' +
      '系统软件标识：os、compiler、interpreter、assembler、dbms、device_driver、linker、loader。' +
      '应用软件标识：word_processor、spreadsheet、browser、game、cad、media_player、photoshop、accounting。' +
      "例如 solve(['os','word_processor']) 返回 [0,1]。",
    entry: 'solve',
    starter: STARTER,
    language: 'js',
    tests: [
      { name: '操作系统与字处理', args: [['os', 'word_processor']], expected: [0, 1] },
      { name: '编译程序与浏览器', args: [['compiler', 'browser']], expected: [0, 1] },
      { name: '解释程序与游戏', args: [['interpreter', 'game']], expected: [0, 1] },
      { name: '数据库系统与电子表格', args: [['dbms', 'spreadsheet']], expected: [0, 1] },
      { name: '设备驱动与 CAD', args: [['device_driver', 'cad']], expected: [0, 1] },
      { name: '链接程序与媒体播放', args: [['linker', 'media_player']], expected: [0, 1] },
      { name: '装入程序与图像处理', args: [['loader', 'photoshop']], expected: [0, 1] },
      { name: '汇编程序与财务软件', args: [['assembler', 'accounting']], expected: [0, 1] },
      {
        name: '四项混合',
        args: [['os', 'compiler', 'word_processor', 'browser']],
        expected: [0, 0, 1, 1],
      },
    ],
    hints: [
      '管理硬件、提供开发与运行环境的归系统软件 0（操作系统、编译器）。',
      '面向用户具体业务或娱乐需求的归应用软件 1（字处理、浏览器）。',
      '数据库管理系统属系统软件，不是应用软件。',
    ],
  },
  quiz: [
    {
      id: 'co-software-class-q1',
      stem: '下列属于系统软件的是？',
      options: ['字处理软件', '操作系统', '电子表格', '浏览器'],
      answer: 1,
      explain: '操作系统负责管理计算机资源并为应用提供运行环境，属于系统软件；字处理、电子表格、浏览器属于应用软件。',
      syllabusId: 'C-CO-01-05',
    },
    {
      id: 'co-software-class-q2',
      stem: '编译程序、解释程序和汇编程序属于？',
      options: ['系统软件', '应用软件', '固件', '硬件'],
      answer: 0,
      explain: '编译程序、解释程序和汇编程序都是语言处理程序，用于把高级语言或汇编语言翻译为机器可执行形式，属于系统软件。',
      syllabusId: 'C-CO-01-05',
    },
    {
      id: 'co-software-class-q3',
      stem: '下列属于应用软件的是？',
      options: ['操作系统', '汇编程序', '数据库管理系统', '游戏软件'],
      answer: 3,
      explain: '游戏软件面向用户娱乐需求，属于应用软件；操作系统、汇编程序与数据库管理系统均属于系统软件。',
      syllabusId: 'C-CO-01-05',
    },
  ],
};