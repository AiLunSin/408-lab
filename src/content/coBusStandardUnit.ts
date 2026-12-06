import type { UnitContent } from './types';

const STARTER = `// 常见总线标准的传输方式归类：
//   0 = 并行传输（多条数据线同时传送多位）
//   1 = 串行传输（一条数据线逐位传送）
// 已知：ISA、PCI、AGP 为并行总线；PCIe、USB、SATA 为串行总线。
// solve(standards)：standards 为标准名数组，返回同长度的 0/1 数组。
function solve(standards) {
  // TODO: 按标准名映射到并行(0)或串行(1)
  return standards.map(() => -1);
}
`;

export const coBusStandardUnit: UnitContent = {
  id: 'co-bus-standards',
  title: '常见总线标准',
  course: '计算机组成原理',
  chapter: '总线',
  level: 'basic',
  summary:
    '常见总线标准按传输方式可分为并行与串行两类。ISA、PCI、AGP 属于并行总线，采用多条数据线同时传输多位；PCIe、USB、SATA 属于串行总线，采用差分信号逐位高速传输。现代总线趋势是由并行转向串行，以获得更高频率、更低成本和更好的抗干扰能力。',
  syllabus: [
    {
      syllabusId: 'C-CO-06-07',
      text: '常见总线标准（ISA/PCI/PCIe/AGP/USB/SATA）',
    },
  ],
  explain: {
    paragraphs: [
      '总线标准规定了总线上的信号线、电气特性、时序和机械结构等，使不同厂家生产的部件能够互联。常见总线标准按数据传输方式分为并行总线和串行总线。',
      '并行总线用多条数据线同时传送多位数据。ISA 是早期的工业标准总线，数据宽度 8/16 位、速率较低；PCI 是广泛使用的高性能局部总线，32/64 位；AGP 是专为显卡设计的加速图形接口，用于连接显卡与内存。',
      '串行总线用一条（或一对差分）数据线逐位传送数据。PCIe 采用点对点串行差分链路，可多通道叠加，速率随版本大幅提升；USB 是通用串行总线，支持热插拔、可级联；SATA 是串行硬盘接口，用于连接存储设备。',
      '从发展趋势看，早期总线多为并行（如 ISA、PCI、AGP），随着频率提高，并行总线存在信号同步困难、线间串扰等问题，现代总线逐渐转向串行（如 PCIe、USB、SATA、SATA 之后的 NVMe 等），以获得更高的传输速率和更好的抗干扰能力。',
      '区分并行与串行是本考点的核心：ISA、PCI、AGP 为并行；PCIe、USB、SATA 为串行。',
    ],
    points: [
      '并行总线：多条数据线同时传送多位，如 ISA、PCI、AGP。',
      '串行总线：一条差分线路逐位传送，如 PCIe、USB、SATA。',
      'ISA 早期工业标准总线，PCI 高性能局部总线，AGP 面向显卡。',
      'PCIe 为点对点串行链路，可多通道叠加。',
      '现代总线趋势由并行转向串行，以提高速率与抗干扰能力。',
    ],
  },
  viz: 'array',
  vizData: {
    cells: [0, 0, 1, 1],
    steps: [
      {
        text: '并行记 0，串行记 1。下面依次看 PCI、AGP、PCIe、SATA。',
        cells: [0, 0, 1, 1],
        highlight: [0, 1, 2, 3],
      },
      {
        text: 'PCI 为并行局部总线，记 0。',
        cells: [0, 0, 1, 1],
        highlight: [0],
      },
      {
        text: 'AGP 为并行图形加速接口，记 0。',
        cells: [0, 0, 1, 1],
        highlight: [1],
      },
      {
        text: 'PCIe 为串行点对点链路，记 1。',
        cells: [0, 0, 1, 1],
        highlight: [2],
      },
      {
        text: 'SATA 为串行存储接口，记 1。',
        cells: [0, 0, 1, 1],
        highlight: [3],
      },
    ],
  },
  exercise: {
    kind: 'function',
    id: 'co-bus-standards-01',
    title: '总线标准传输方式归类',
    statement:
      '实现 solve(standards)。standards 是总线标准名数组，请返回同长度的数组，' +
      '0 = 并行传输，1 = 串行传输。已知：ISA、PCI、AGP 为并行总线；PCIe、USB、SATA 为串行总线。' +
      "例如 solve(['ISA','PCIe']) 返回 [0,1]。",
    entry: 'solve',
    starter: STARTER,
    language: 'js',
    tests: [
      { name: 'ISA 与 PCI 并行', args: [['ISA', 'PCI']], expected: [0, 0] },
      { name: 'PCIe 与 USB 串行', args: [['PCIe', 'USB']], expected: [1, 1] },
      { name: 'AGP 并行 SATA 串行', args: [['AGP', 'SATA']], expected: [0, 1] },
      { name: 'USB 串行 ISA 并行', args: [['USB', 'ISA']], expected: [1, 0] },
      { name: 'PCI 并行 PCIe 串行', args: [['PCI', 'PCIe']], expected: [0, 1] },
      { name: 'SATA 串行 AGP 并行', args: [['SATA', 'AGP']], expected: [1, 0] },
      { name: 'ISA PCIe USB', args: [['ISA', 'PCIe', 'USB']], expected: [0, 1, 1] },
      { name: 'PCI AGP SATA', args: [['PCI', 'AGP', 'SATA']], expected: [0, 0, 1] },
      { name: 'PCIe SATA ISA', args: [['PCIe', 'SATA', 'ISA']], expected: [1, 1, 0] },
    ],
    hints: [
      'ISA、PCI、AGP 是较早的并行总线，返回 0。',
      'PCIe、USB、SATA 是串行总线，返回 1。',
      '用一个映射表把标准名对应到 0/1 即可。',
    ],
  },
  quiz: [
    {
      id: 'co-bus-standards-q1',
      stem: '下列全部属于串行总线的一组是？',
      options: [
        'ISA、PCI、AGP',
        'PCIe、USB、SATA',
        'PCI、PCIe、USB',
        'AGP、SATA、ISA',
      ],
      answer: 1,
      explain: 'PCIe、USB、SATA 均为串行总线；ISA、PCI、AGP 为并行总线。',
      syllabusId: 'C-CO-06-07',
    },
    {
      id: 'co-bus-standards-q2',
      stem: 'AGP 总线主要用于连接？',
      options: ['硬盘与主板', '显卡与内存/主板', '键盘与主机', '打印机与主机'],
      answer: 1,
      explain: 'AGP 是加速图形接口，专为显卡设计，用于显卡与内存/主板之间的高速连接。',
      syllabusId: 'C-CO-06-07',
    },
    {
      id: 'co-bus-standards-q3',
      stem: '现代总线由并行转向串行的主要原因是？',
      options: [
        '串行总线数据线更多',
        '并行总线在高频下存在信号同步困难与串扰，串行更易提高速率和抗干扰',
        '串行总线不需要时钟',
        '并行总线无法传输地址',
      ],
      answer: 1,
      explain: '并行总线提高频率后会出现信号同步困难和线间串扰，串行总线采用差分信号，更易提高频率、降低成本并抗干扰。',
      syllabusId: 'C-CO-06-07',
    },
  ],
};