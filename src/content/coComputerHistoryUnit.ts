import type { UnitContent } from './types';

const STARTER = `// 计算机发展历程四代归类：
//   0 = 第一代（电子管）  1 = 第二代（晶体管）
//   2 = 第三代（中小规模集成电路）  3 = 第四代（大规模/超大规模集成电路）
// solve(items)：items 为特征标识数组，返回同长度代次编号数组。
function solve(items) {
  // TODO: 按特征标识归入 0~3 代
  return items.map(() => -1);
}
`;

export const coComputerHistoryUnit: UnitContent = {
  id: 'co-computer-history',
  title: '计算机发展历程：从电子管到超大规模集成电路',
  course: '计算机组成原理',
  chapter: '计算机系统概述',
  level: 'basic',
  summary:
    '通常按所使用的主要电子器件把计算机发展划分为四代：第一代电子管计算机（1946 年 ENIAC 为标志，使用机器语言、磁鼓存储）；第二代晶体管计算机（出现高级语言与汇编语言、磁芯存储器）；第三代中小规模集成电路计算机（操作系统逐步形成，代表机型 IBM System/360）；第四代大规模与超大规模集成电路计算机（以微处理器为标志，1971 年 Intel 4004，个人计算机普及）。理解各代器件、软件与代表机型是选择题的常见考点。',
  syllabus: [
    {
      syllabusId: 'C-CO-01-01',
      text: '计算机发展历程（四代：电子管 / 晶体管 / 中小规模集成电路 / 大规模与超大规模集成电路）',
    },
  ],
  explain: {
    paragraphs: [
      '计算机的发展通常以所采用的主要电子器件为标志划分为四代。第一代（约 1946 年起）使用电子管作为基本逻辑元件，体积大、功耗高、可靠性低，代表机型是 1946 年的 ENIAC；这一代主要使用机器语言编程，存储器采用磁鼓，尚未形成现代意义上的操作系统。',
      '第二代（约 1958 年起）以晶体管取代电子管，体积和功耗明显下降，可靠性提高；软件方面出现了汇编语言和高级程序设计语言（如 FORTRAN），存储器以磁芯存储器为主。',
      '第三代（约 1964 年起）采用中小规模集成电路（SSI/MSI），把多个晶体管集成到一块芯片上；操作系统逐步形成和完善，代表机型是 IBM System/360 系列，出现了系列化、通用化的设计思想。',
      '第四代（约 1971 年起）采用大规模与超大规模集成电路（LSI/VLSI），以微处理器为标志，1971 年 Intel 4004 是典型代表；微处理器使个人计算机迅速普及，计算机向微型化、网络化方向发展。',
      '记忆要点：代次与“主要器件”一一对应是判断的关键——电子管→晶体管→中小规模集成电路→大规模/超大规模集成电路；第四代的核心标志是微处理器，而不是单纯“集成电路”。',
    ],
    points: [
      '第一代：电子管，1946 年 ENIAC，机器语言、磁鼓存储。',
      '第二代：晶体管，汇编语言与高级语言、磁芯存储器。',
      '第三代：中小规模集成电路（SSI/MSI），操作系统形成，IBM System/360。',
      '第四代：大规模/超大规模集成电路（LSI/VLSI），微处理器为标志（Intel 4004）。',
      '代次判断看主要电子器件，第四代关键标志是微处理器。',
    ],
  },
  viz: 'array',
  vizData: {
    cells: [0, 1, 2, 3],
    steps: [
      {
        text: '四代依次记 0~3：电子管、晶体管、中小规模 IC、大规模/超大规模 IC。',
        cells: [0, 1, 2, 3],
        highlight: [0, 1, 2, 3],
      },
      {
        text: 'ENIAC、电子管、机器语言 → 第一代，记 0。',
        cells: [0, 1, 2, 3],
        highlight: [0],
      },
      {
        text: '晶体管、汇编/高级语言、磁芯存储器 → 第二代，记 1。',
        cells: [0, 1, 2, 3],
        highlight: [1],
      },
      {
        text: '中小规模 IC、IBM System/360、操作系统形成 → 第三代，记 2。',
        cells: [0, 1, 2, 3],
        highlight: [2],
      },
      {
        text: '微处理器 Intel 4004、个人计算机 → 第四代，记 3。',
        cells: [0, 1, 2, 3],
        highlight: [3],
      },
    ],
  },
  exercise: {
    kind: 'function',
    id: 'co-computer-history-01',
    title: '四代计算机归类',
    statement:
      '实现 solve(items)。items 是特征标识数组，请返回同长度代次编号数组：' +
      '0 = 第一代（电子管），1 = 第二代（晶体管），2 = 第三代（中小规模集成电路），' +
      '3 = 第四代（大规模/超大规模集成电路）。' +
      '第一代标识：vacuum_tube、eniac_1946、machine_language、magnetic_drum。' +
      '第二代标识：transistor、high_level_language、magnetic_core、fortran。' +
      '第三代标识：ssi_msi_ic、ibm_system_360、os_appeared、series_design。' +
      '第四代标识：lsi_vlsi_ic、microprocessor、intel_4004、personal_computer。' +
      "例如 solve(['vacuum_tube','microprocessor']) 返回 [0,3]。",
    entry: 'solve',
    starter: STARTER,
    language: 'js',
    tests: [
      { name: '电子管与晶体管', args: [['vacuum_tube', 'transistor']], expected: [0, 1] },
      { name: '中小规模 IC 与超大规模 IC', args: [['ssi_msi_ic', 'lsi_vlsi_ic']], expected: [2, 3] },
      { name: 'ENIAC 与微处理器', args: [['eniac_1946', 'microprocessor']], expected: [0, 3] },
      { name: '高级语言与 IBM System/360', args: [['high_level_language', 'ibm_system_360']], expected: [1, 2] },
      { name: '机器语言与操作系统出现', args: [['machine_language', 'os_appeared']], expected: [0, 2] },
      { name: '磁芯存储器与 Intel 4004', args: [['magnetic_core', 'intel_4004']], expected: [1, 3] },
      { name: '磁鼓与个人计算机', args: [['magnetic_drum', 'personal_computer']], expected: [0, 3] },
      { name: '系列化设计与 FORTRAN', args: [['series_design', 'fortran']], expected: [2, 1] },
      {
        name: '四代混合',
        args: [['vacuum_tube', 'transistor', 'ssi_msi_ic', 'lsi_vlsi_ic']],
        expected: [0, 1, 2, 3],
      },
    ],
    hints: [
      '先看主要电子器件：电子管、晶体管、中小规模 IC、大规模/超大规模 IC。',
      'ENIAC 属第一代，IBM System/360 属第三代，Intel 4004 属第四代。',
      '第四代的核心标志是微处理器，不要只看到“集成电路”就归第三代。',
    ],
  },
  quiz: [
    {
      id: 'co-computer-history-q1',
      stem: '第一代计算机采用的主要电子器件是？',
      options: ['晶体管', '电子管', '中小规模集成电路', '大规模集成电路'],
      answer: 1,
      explain: '第一代计算机以电子管为基本逻辑元件，代表机型是 1946 年的 ENIAC。',
      syllabusId: 'C-CO-01-01',
    },
    {
      id: 'co-computer-history-q2',
      stem: '以微处理器为标志的是计算机发展的第几代？',
      options: ['第一代', '第二代', '第三代', '第四代'],
      answer: 3,
      explain: '第四代采用大规模/超大规模集成电路，以 1971 年 Intel 4004 微处理器为标志。',
      syllabusId: 'C-CO-01-01',
    },
    {
      id: 'co-computer-history-q3',
      stem: 'IBM System/360 属于哪一代计算机的代表机型？',
      options: ['第一代', '第二代', '第三代', '第四代'],
      answer: 2,
      explain: 'IBM System/360 采用中小规模集成电路，是第三代计算机的代表机型，并推动了操作系统的发展。',
      syllabusId: 'C-CO-01-01',
    },
  ],
};