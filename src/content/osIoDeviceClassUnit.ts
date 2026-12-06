import type { UnitContent } from './types';

const STARTER = `// I/O 设备按信息交换单位分类：
//   0 = 字符设备（以字符为单位、速率较低、常可中断驱动）
//   1 = 块设备（以数据块为单位、可寻址、速率较高）
// solve(items)：items 为设备特征标识数组，返回同长度编号数组。
function solve(items) {
  // TODO: 按特征标识归类为 0/1
  return items.map(() => -1);
}
`;

export const osIoDeviceClassUnit: UnitContent = {
  id: 'os-io-device-class',
  title: 'I/O 设备的概念、分类与设备控制器',
  course: '操作系统',
  chapter: '输入输出管理',
  level: 'basic',
  summary:
    'I/O 设备是计算机系统与外部世界交换信息的硬件。按信息交换的单位，I/O 设备可分为字符设备和块设备：字符设备以字符为单位传输数据、速率较低、通常以中断方式驱动，如键盘、打印机、鼠标、显示器、串口；块设备以数据块为单位传输、可随机寻址、速率较高，如磁盘、SSD、磁带、光盘。设备控制器是插在设备与系统总线之间的硬件，负责接收 CPU 的命令、控制设备动作并向 CPU 报告状态。',
  syllabus: [
    {
      syllabusId: 'C-OS-05-01',
      text: 'I/O 设备的概念、分类（字符设备 / 块设备）与设备控制器',
    },
  ],
  explain: {
    paragraphs: [
      'I/O 设备是计算机系统与外部环境进行信息交换的硬件装置，种类繁多、速度差异大。为便于管理，操作系统常按不同标准对设备分类。',
      '按信息交换的单位，I/O 设备分为字符设备和块设备。字符设备以字符（字节）为单位传输数据，速率较低，通常以中断方式驱动，如键盘、打印机、鼠标、显示器、串口、扫描仪等。',
      '块设备以数据块为单位进行传输，可随机寻址、速率较高，如磁盘、SSD、磁带、光盘、U 盘等。块设备适合成块读写，文件系统多建立在其之上。',
      '设备控制器（I/O 接口）是连接设备与系统总线的硬件部件，一般包含数据寄存器、状态寄存器、控制寄存器等，负责接收并解析 CPU 下达的命令、控制设备的具体动作，并把设备状态反馈给 CPU。',
      '区分字符设备与块设备的关键在于“信息交换单位”与“是否可寻址”：以字符为单位、通常顺序不可寻址的为字符设备；以数据块为单位、可随机寻址的为块设备。',
    ],
    points: [
      'I/O 设备按信息交换单位分为字符设备与块设备。',
      '字符设备：以字符为单位、速率低、常中断驱动（键盘、打印机、鼠标、显示器）。',
      '块设备：以数据块为单位、可寻址、速率高（磁盘、SSD、磁带、光盘）。',
      '设备控制器位于设备与总线之间，含数据/状态/控制寄存器，解析命令并报告状态。',
    ],
  },
  viz: 'array',
  vizData: {
    cells: [0, 1],
    steps: [
      {
        text: '字符设备记 0，块设备记 1。',
        cells: [0, 1],
        highlight: [0, 1],
      },
      {
        text: '键盘、鼠标以字符为单位传输，属字符设备，记 0。',
        cells: [0, 1],
        highlight: [0],
      },
      {
        text: '磁盘、SSD 以数据块为单位可寻址，属块设备，记 1。',
        cells: [0, 1],
        highlight: [1],
      },
      {
        text: '打印机为字符设备(0)，光盘为块设备(1)。',
        cells: [0, 1],
        highlight: [0, 1],
      },
    ],
  },
  exercise: {
    kind: 'function',
    id: 'os-io-device-class-01',
    title: 'I/O 设备按信息交换单位归类',
    statement:
      '实现 solve(items)。items 是设备特征标识数组，请返回同长度编号数组：' +
      '0 = 字符设备（以字符为单位），1 = 块设备（以数据块为单位）。' +
      '字符设备标识：keyboard、printer、mouse、monitor、serial_port、scanner、plotter。' +
      '块设备标识：disk、ssd、tape、cdrom、usb_drive、floppy、hard_disk。' +
      "例如 solve(['keyboard','disk']) 返回 [0,1]。",
    entry: 'solve',
    starter: STARTER,
    language: 'js',
    tests: [
      { name: '键盘与磁盘', args: [['keyboard', 'disk']], expected: [0, 1] },
      { name: '打印机与固态盘', args: [['printer', 'ssd']], expected: [0, 1] },
      { name: '鼠标与磁带', args: [['mouse', 'tape']], expected: [0, 1] },
      { name: '显示器与光盘', args: [['monitor', 'cdrom']], expected: [0, 1] },
      { name: '串口与 U 盘', args: [['serial_port', 'usb_drive']], expected: [0, 1] },
      { name: '扫描仪与软盘', args: [['scanner', 'floppy']], expected: [0, 1] },
      { name: '绘图仪与硬盘', args: [['plotter', 'hard_disk']], expected: [0, 1] },
      {
        name: '四项混合',
        args: [['keyboard', 'printer', 'disk', 'ssd']],
        expected: [0, 0, 1, 1],
      },
      {
        name: '字符块交替',
        args: [['mouse', 'tape', 'monitor', 'cdrom']],
        expected: [0, 1, 0, 1],
      },
    ],
    hints: [
      '以字符为单位、速率低的归字符设备 0（键盘、打印机）。',
      '以数据块为单位、可随机寻址的归块设备 1（磁盘、SSD）。',
      '显示器、鼠标是字符设备，光盘、磁带是块设备。',
    ],
  },
  quiz: [
    {
      id: 'os-io-device-class-q1',
      stem: '按信息交换的单位，I/O 设备通常分为？',
      options: ['输入设备和输出设备', '字符设备和块设备', '独占设备和共享设备', '低速设备和高速设备'],
      answer: 1,
      explain: '按信息交换单位，I/O 设备分为以字符为单位传输的字符设备和以数据块为单位传输的块设备。',
      syllabusId: 'C-OS-05-01',
    },
    {
      id: 'os-io-device-class-q2',
      stem: '下列属于块设备的是？',
      options: ['键盘', '打印机', '磁盘', '鼠标'],
      answer: 2,
      explain: '磁盘以数据块为单位读写、可随机寻址，属于块设备；键盘、鼠标、打印机以字符为单位，属于字符设备。',
      syllabusId: 'C-OS-05-01',
    },
    {
      id: 'os-io-device-class-q3',
      stem: '关于设备控制器，下列说法正确的是？',
      options: [
        '它是运行在用户态的应用软件',
        '它位于设备与系统总线之间，解析 CPU 命令、控制设备并报告状态',
        '它只负责数据的永久存储',
        '它不包含任何寄存器',
      ],
      answer: 1,
      explain: '设备控制器（I/O 接口）是硬件部件，位于设备与总线之间，含数据、状态、控制寄存器，负责解析 CPU 命令、控制设备动作并向 CPU 报告状态。',
      syllabusId: 'C-OS-05-01',
    },
  ],
};