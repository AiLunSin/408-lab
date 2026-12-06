import type { UnitContent } from './types';

const STARTER = `// I/O 系统层次归类：
//   0 = I/O 设备  1 = I/O 接口  2 = 总线  3 = 主机
// solve(items)：items 为组件标识数组，返回同长度层级编号数组。
function solve(items) {
  // TODO: 按组件标识归入 0~3
  return items.map(() => -1);
}
`;

export const coIoSystemUnit: UnitContent = {
  id: 'co-io-system',
  title: 'I/O 系统基本概念：设备、接口、总线与主机的层次结构',
  course: '计算机组成原理',
  chapter: '输入输出系统',
  level: 'basic',
  summary:
    'I/O 系统负责在主机与外部设备之间交换信息，其典型层次为：I/O 设备（键盘、打印机、磁盘、显示器等）—I/O 接口（设备控制器、适配卡、I/O 端口）—总线—主机（CPU 与主存）。I/O 接口是设备与总线之间的桥梁，负责数据缓冲、格式转换、状态与控制的传递。理解“设备 ≠ 接口”以及各层职责，是 I/O 系统基本概念的核心。',
  syllabus: [
    {
      syllabusId: 'C-CO-07-01',
      text: 'I/O 系统基本概念（设备、接口、总线与主机的层次结构）',
    },
  ],
  explain: {
    paragraphs: [
      '输入输出（I/O）系统是计算机系统的重要组成部分，负责主机与外部世界之间的信息交换。它通常由 I/O 设备、I/O 接口、I/O 总线以及主机侧的 CPU 与主存共同构成。',
      'I/O 设备是面向外部世界的终端部件，如键盘、鼠标、打印机、磁盘驱动器、显示器和扫描仪等，负责把外部信息转换为机器可处理的形式，或把机器结果呈现给外界。',
      'I/O 接口（又称设备控制器、适配器）位于设备与总线之间，是两者的桥梁。它完成数据缓冲、数据格式转换、设备状态检测、控制命令传递以及中断请求等工作，使 CPU 不必直接处理设备的具体电气细节。',
      '总线是连接主机与 I/O 接口的公共传输通路，地址、数据和控制信息都经总线传送。I/O 接口通过总线与主机通信，再由接口连接具体的 I/O 设备。',
      '主机侧包括 CPU 和主存。CPU 通过执行 I/O 指令、查询状态或响应中断来启动和控制 I/O；主存则通过 DMA 等方式与设备直接交换成块数据。',
      '层次关系可概括为：I/O 设备 ↔ I/O 接口 ↔ 总线 ↔ 主机（CPU + 主存）。注意 I/O 接口是设备与总线之间的桥梁，I/O 端口是接口中可被 CPU 访问的寄存器地址，二者不能与 I/O 设备混为一谈。',
    ],
    points: [
      'I/O 系统层次：I/O 设备—I/O 接口—总线—主机。',
      'I/O 设备：键盘、打印机、磁盘、显示器等终端部件。',
      'I/O 接口：设备控制器/适配卡，是设备与总线的桥梁。',
      'I/O 接口负责数据缓冲、格式转换、状态检测与控制命令传递。',
      '总线连接主机与接口；主机包括 CPU 与主存。',
      'I/O 设备、I/O 接口、I/O 端口是不同概念，不可混淆。',
    ],
  },
  viz: 'array',
  vizData: {
    cells: [0, 1, 2, 3],
    steps: [
      {
        text: '层次由外到内记 0~3：I/O 设备、I/O 接口、总线、主机。',
        cells: [0, 1, 2, 3],
        highlight: [0, 1, 2, 3],
      },
      {
        text: '键盘、打印机、磁盘等终端部件 → I/O 设备，记 0。',
        cells: [0, 1, 2, 3],
        highlight: [0],
      },
      {
        text: '设备控制器、适配卡、I/O 端口 → I/O 接口，记 1。',
        cells: [0, 1, 2, 3],
        highlight: [1],
      },
      {
        text: '传输地址/数据/控制信息的公共通路 → 总线，记 2。',
        cells: [0, 1, 2, 3],
        highlight: [2],
      },
      {
        text: 'CPU 与主存属于主机侧 → 主机，记 3。',
        cells: [0, 1, 2, 3],
        highlight: [3],
      },
    ],
  },
  exercise: {
    kind: 'function',
    id: 'co-io-system-01',
    title: 'I/O 系统层次归类',
    statement:
      '实现 solve(items)。items 是组件标识数组，请返回同长度层级编号数组：' +
      '0 = I/O 设备，1 = I/O 接口，2 = 总线，3 = 主机。' +
      'I/O 设备标识：keyboard、printer、disk_drive、monitor。' +
      'I/O 接口标识：io_interface、device_controller、adapter_card、io_port。' +
      '总线标识：system_bus、pci_bus、usb_bus、data_bus。' +
      '主机标识：cpu、main_memory、processor、host_memory。' +
      "例如 solve(['keyboard','cpu']) 返回 [0,3]。",
    entry: 'solve',
    starter: STARTER,
    language: 'js',
    tests: [
      { name: '键盘与打印机', args: [['keyboard', 'printer']], expected: [0, 0] },
      { name: '接口与适配卡', args: [['io_interface', 'adapter_card']], expected: [1, 1] },
      { name: '系统总线与 PCI 总线', args: [['system_bus', 'pci_bus']], expected: [2, 2] },
      { name: 'CPU 与主存', args: [['cpu', 'main_memory']], expected: [3, 3] },
      { name: '磁盘与设备控制器', args: [['disk_drive', 'device_controller']], expected: [0, 1] },
      { name: 'I/O 端口与 USB 总线', args: [['io_port', 'usb_bus']], expected: [1, 2] },
      { name: '显示器与处理器', args: [['monitor', 'processor']], expected: [0, 3] },
      { name: '数据总线与主存', args: [['data_bus', 'host_memory']], expected: [2, 3] },
      {
        name: '四层混合',
        args: [['keyboard', 'io_interface', 'system_bus', 'cpu']],
        expected: [0, 1, 2, 3],
      },
    ],
    hints: [
      '面向外部世界的键盘、打印机、磁盘、显示器属于 I/O 设备。',
      '设备控制器、适配卡、I/O 端口位于设备与总线之间，属于 I/O 接口。',
      'CPU 和主存属于主机侧；总线是主机与接口之间的公共通路。',
    ],
  },
  quiz: [
    {
      id: 'co-io-system-q1',
      stem: 'I/O 接口在 I/O 系统中的主要作用是？',
      options: ['直接执行用户程序', '连接设备与总线的桥梁', '替代 CPU 完成运算', '只负责供电'],
      answer: 1,
      explain: 'I/O 接口位于设备与总线之间，完成数据缓冲、格式转换、状态检测与控制命令传递，是设备与总线的桥梁。',
      syllabusId: 'C-CO-07-01',
    },
    {
      id: 'co-io-system-q2',
      stem: '下列属于 I/O 设备的是？',
      options: ['设备控制器', 'PCI 总线', '打印机', '主存储器'],
      answer: 2,
      explain: '打印机是面向外部世界的 I/O 设备；设备控制器属于 I/O 接口，PCI 总线属于总线，主存属于主机侧。',
      syllabusId: 'C-CO-07-01',
    },
    {
      id: 'co-io-system-q3',
      stem: 'I/O 系统层次由设备到主机，正确的顺序是？',
      options: [
        'I/O 设备 → 总线 → I/O 接口 → 主机',
        'I/O 设备 → I/O 接口 → 总线 → 主机',
        'I/O 接口 → I/O 设备 → 主机 → 总线',
        '主机 → 总线 → I/O 设备 → I/O 接口',
      ],
      answer: 1,
      explain: 'I/O 设备先连接 I/O 接口，接口再通过总线与主机（CPU 与主存）相连，因此顺序是设备→接口→总线→主机。',
      syllabusId: 'C-CO-07-01',
    },
  ],
};