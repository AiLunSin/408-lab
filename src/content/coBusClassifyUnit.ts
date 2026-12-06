import type { UnitContent } from './types';

const STARTER = `// 总线分类：
//   0 = 片内总线
//   1 = 系统总线（含数据/地址/控制三组信号线）
//   2 = 通信总线
// solve(items)：items 是总线相关标识数组，返回同长度的类别编号数组。
function solve(items) {
  // TODO: 按总线所处位置与用途归类
  return items.map(() => -1);
}
`;

export const coBusClassifyUnit: UnitContent = {
  id: 'co-bus-classification',
  title: '总线分类（片内/系统/通信）',
  course: '计算机组成原理',
  chapter: '总线',
  level: 'basic',
  summary:
    '总线是连接多个部件、可被共享的信息传输线路。按所处位置与连接对象，总线分为片内总线、系统总线和通信总线；系统总线又按传输信息类型分为数据总线、地址总线和控制总线，三者共同完成一次总线传输。',
  syllabus: [
    {
      syllabusId: 'C-CO-06-02',
      text: '总线分类（片内/系统/通信；数据/地址/控制）',
    },
  ],
  explain: {
    paragraphs: [
      '总线是一组能为多个部件分时共享的信息传送线。采用总线结构可以减少连线数量、便于扩展与标准化，但也带来共享冲突与带宽限制。理解总线首先要掌握它的分类。',
      '按总线在计算机系统中所处的位置和连接对象，总线可分为三类。片内总线位于芯片内部，用于连接 CPU 内部的寄存器、ALU、控制器等部件，不对芯片外暴露。',
      '系统总线是计算机各功能部件（CPU、主存、I/O 接口）之间传输信息的公共通路。按传输信息的类型，系统总线分为数据总线、地址总线和控制总线三组：数据总线传送数据，其宽度决定一次能并行传送的位数；地址总线传送地址，其宽度决定可寻址的存储空间大小；控制总线传送命令、时序和状态信号。',
      '通信总线用于计算机系统之间、或计算机与外部设备之间的远距离数据通信，例如 USB、串行通信线等。它的传输距离、速率和协议与系统内部总线有明显差别。',
      '需要区分两个层次：片内/系统/通信是按“所处位置和连接对象”划分；数据/地址/控制是按“系统总线传输的信息类型”划分。系统总线的三组信号线协同完成一次总线事务，缺一不可。',
    ],
    points: [
      '按位置与连接对象：片内总线、系统总线、通信总线。',
      '片内总线在芯片内部连接寄存器、ALU、控制器等部件。',
      '系统总线连接 CPU、主存与 I/O 接口，是计算机内部主干。',
      '系统总线按信息类型分为数据总线、地址总线、控制总线。',
      '数据总线宽度决定并行传送位数，地址总线宽度决定寻址空间。',
      '通信总线用于系统之间或计算机与外部设备之间的通信。',
    ],
  },
  viz: 'array',
  vizData: {
    cells: [0, 1, 2],
    steps: [
      {
        text: '总线按位置与连接对象分为：片内 0、系统 1、通信 2。',
        cells: [0, 1, 2],
        highlight: [0, 1, 2],
      },
      {
        text: '芯片内部连接寄存器与 ALU 的总线属于片内总线，记 0。',
        cells: [0],
        highlight: [0],
      },
      {
        text: '连接 CPU、主存、I/O 接口的总线属于系统总线，记 1。',
        cells: [1],
        highlight: [1],
      },
      {
        text: '数据、地址、控制三组信号线属于系统总线，仍记 1。',
        cells: [1, 1, 1],
        highlight: [0, 1, 2],
      },
      {
        text: '连接计算机系统之间或外部设备的总线属于通信总线，记 2。',
        cells: [2],
        highlight: [0],
      },
    ],
  },
  exercise: {
    kind: 'function',
    id: 'co-bus-classify-01',
    title: '总线类型归类',
    statement:
      '实现 solve(items)。items 是总线相关标识数组，请返回同长度的类别编号数组：' +
      '0 = 片内总线，1 = 系统总线（包括其数据/地址/控制三组信号线），2 = 通信总线。' +
      '片内总线标识：on_chip（芯片内部总线）、cpu_internal（CPU 芯片内连接）、register_alu（寄存器与 ALU 之间）。' +
      '系统总线标识：system_bus（系统总线）、data_bus（数据总线）、address_bus（地址总线）、control_bus（控制总线）。' +
      '通信总线标识：communication_bus（通信总线）、usb_external（USB 等外部设备总线）、inter_system（计算机系统之间）。' +
      "例如 solve(['on_chip','data_bus','usb_external']) 返回 [0,1,2]。",
    entry: 'solve',
    starter: STARTER,
    language: 'js',
    tests: [
      { name: '片内与数据总线', args: [['on_chip', 'data_bus']], expected: [0, 1] },
      { name: '地址与控制总线', args: [['address_bus', 'control_bus']], expected: [1, 1] },
      { name: '系统总线与通信总线', args: [['system_bus', 'communication_bus']], expected: [1, 2] },
      { name: 'CPU 内部与 USB 外部', args: [['cpu_internal', 'usb_external']], expected: [0, 2] },
      { name: '寄存器与 ALU、系统之间', args: [['register_alu', 'inter_system']], expected: [0, 2] },
      { name: '三项混合', args: [['on_chip', 'address_bus', 'communication_bus']], expected: [0, 1, 2] },
      { name: '数据与地址总线', args: [['data_bus', 'address_bus']], expected: [1, 1] },
      { name: '片内总线两项', args: [['on_chip', 'cpu_internal']], expected: [0, 0] },
      { name: '通信总线与控制总线', args: [['inter_system', 'control_bus']], expected: [2, 1] },
    ],
    hints: [
      '在芯片内部连接运算器、寄存器、控制器的归片内总线 0。',
      '连接 CPU、主存、I/O 接口的归系统总线 1，数据/地址/控制三组也归 1。',
      '连接系统之间或计算机与外部设备的归通信总线 2。',
    ],
  },
  quiz: [
    {
      id: 'co-bus-classify-q1',
      stem: '按照所处位置与连接对象，总线通常分为？',
      options: [
        '数据总线、地址总线、控制总线',
        '片内总线、系统总线、通信总线',
        '同步总线、异步总线、半同步总线',
        '串行总线、并行总线、混合总线',
      ],
      answer: 1,
      explain: '按位置与连接对象分为片内总线、系统总线、通信总线；数据/地址/控制是按系统总线传输的信息类型划分。',
      syllabusId: 'C-CO-06-02',
    },
    {
      id: 'co-bus-classify-q2',
      stem: '系统总线中地址总线的宽度主要决定？',
      options: ['一次并行传送的数据位数', '可寻址的存储空间大小', '总线的时钟频率', '中断优先级的高低'],
      answer: 1,
      explain: '地址总线传送地址，其宽度决定 CPU 能直接寻址的地址空间大小；数据总线宽度才决定一次并行传送的位数。',
      syllabusId: 'C-CO-06-02',
    },
    {
      id: 'co-bus-classify-q3',
      stem: '下列哪一组全部属于系统总线？',
      options: [
        '数据总线、地址总线、控制总线',
        '片内总线、通信总线、USB',
        '数据总线、片内总线、控制总线',
        '地址总线、通信总线、USB',
      ],
      answer: 0,
      explain: '系统总线按传输信息类型分为数据总线、地址总线和控制总线三组；片内总线、通信总线属于另一个分类维度。',
      syllabusId: 'C-CO-06-02',
    },
  ],
};