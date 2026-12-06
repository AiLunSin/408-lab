import type { UnitContent } from './types';

const STARTER = `// I/O 端口编址方式归类：
//   0 = 统一编址（存储器映射 I/O）特点
//   1 = 独立编址（I/O 映射 I/O）特点
//   2 = 两种方式共同点
// solve(items)：items 是特性标识数组，返回同长度的类别编号数组。
function solve(items) {
  // TODO: 将每个特性标识归入对应类别
  return items.map(() => -1);
}
`;

export const coIoPortUnit: UnitContent = {
  id: 'co-io-port-addressing',
  title: 'I/O 端口编址（统一编址/独立编址）',
  course: '计算机组成原理',
  chapter: '输入输出系统',
  level: 'basic',
  summary:
    'CPU 访问 I/O 端口需要给端口分配地址。统一编址把端口纳入内存地址空间，用普通访存指令访问；独立编址为端口设置独立地址空间，用专用 I/O 指令访问。两者在地址空间、指令和实现上各有取舍。',
  syllabus: [
    {
      syllabusId: 'C-CO-07-03',
      text: 'I/O 端口编址（统一编址/独立编址）',
    },
  ],
  explain: {
    paragraphs: [
      'I/O 端口是 CPU 与设备控制器交换数据的寄存器。CPU 要访问端口，端口就必须有地址，常见的编址方式有统一编址和独立编址两种。',
      '统一编址（存储器映射 I/O）把 I/O 端口安排进内存地址空间，端口与内存单元共享同一套地址。CPU 不需要专门的 I/O 指令，用普通的 load/store 访存指令就能读写端口。优点是编程简单、可用指令丰富；缺点是端口占用了内存地址，减少了可用内存空间，且地址译码要区分内存与端口。',
      '独立编址（I/O 映射 I/O）为 I/O 端口单独设置一个地址空间，与内存地址空间相互独立。CPU 必须使用专门的 I/O 指令（如 IN、OUT）访问端口。优点是内存空间完整、端口地址空间可独立设计；缺点是需要专用指令和额外的控制信号，编程灵活性稍差。',
      '两种方式都要进行地址译码并产生片选信号，端口也都有端口号，这是它们的共同点。考试中常从“是否占用内存地址空间”“使用访存指令还是 I/O 指令”“内存容量是否受影响”三个角度对比。',
    ],
    points: [
      '统一编址：端口占用内存地址空间，用普通访存指令访问。',
      '统一编址的代价：可用内存空间减少，需要区分内存与端口。',
      '独立编址：端口地址空间独立，用专用 IN/OUT 指令访问。',
      '独立编址的优点：不占用内存空间，端口空间可独立设计。',
      '两种方式都需要地址译码，都有端口号。',
    ],
  },
  viz: 'array',
  vizData: {
    cells: [0, 1, 2],
    steps: [
      {
        text: 'I/O 端口编址分两类：统一编址记 0，独立编址记 1；共同点记 2。',
        cells: [],
        highlight: [],
      },
      {
        text: '端口占用内存地址、用访存指令访问，属于统一编址，记 0。',
        cells: [0],
        highlight: [0],
      },
      {
        text: '端口地址空间独立、用 IN/OUT 专用指令，属于独立编址，记 1。',
        cells: [0, 1],
        highlight: [1],
      },
      {
        text: '都需要地址译码、都有端口号，属于共同点，记 2。',
        cells: [0, 1, 2],
        highlight: [2],
      },
      {
        text: '总结：统一编址省指令但占内存，独立编址保内存但需专用指令。',
        cells: [0, 1, 2],
        highlight: [0, 1, 2],
      },
    ],
  },
  exercise: {
    kind: 'function',
    id: 'co-io-port-01',
    title: 'I/O 端口编址特性归类',
    statement:
      '实现 solve(items)。items 是 I/O 端口编址特性标识数组，请返回同长度的类别编号数组：' +
      '0 = 统一编址特点，1 = 独立编址特点，2 = 两种方式共同点。' +
      '统一编址标识：shared_space（端口与内存共用地址空间）、mem_instruction（用普通访存指令访问）、mem_reduced（可用内存空间减少）、no_io_instruction（无需专用 I/O 指令）。' +
      '独立编址标识：separate_space（端口地址空间独立）、io_instruction（用专用 IN/OUT 指令）、mem_unchanged（内存空间不受影响）、io_address_space（独立端口地址空间）。' +
      '共同点标识：address_decode（需要地址译码）、port_number（都有端口号）。' +
      "例如 solve(['shared_space','io_instruction']) 返回 [0,1]。",
    entry: 'solve',
    starter: STARTER,
    language: 'js',
    tests: [
      { name: '共用地址空间与专用指令', args: [['shared_space', 'io_instruction']], expected: [0, 1] },
      { name: '访存指令与内存不受影响', args: [['mem_instruction', 'mem_unchanged']], expected: [0, 1] },
      { name: '地址译码与端口号', args: [['address_decode', 'port_number']], expected: [2, 2] },
      { name: '可用内存减少与独立端口空间', args: [['mem_reduced', 'io_address_space']], expected: [0, 1] },
      { name: '无需专用指令与地址译码', args: [['no_io_instruction', 'address_decode']], expected: [0, 2] },
      { name: '独立端口空间与专用指令', args: [['separate_space', 'io_instruction']], expected: [1, 1] },
      { name: '三项混合', args: [['mem_instruction', 'port_number', 'mem_unchanged']], expected: [0, 2, 1] },
      { name: '统一编址两项', args: [['shared_space', 'mem_reduced']], expected: [0, 0] },
      { name: '共同点与独立编址', args: [['address_decode', 'io_address_space']], expected: [2, 1] },
    ],
    hints: [
      '涉及“占用内存、访存指令、内存变少”的归统一编址 0。',
      '涉及“独立地址、IN/OUT 指令、内存不变”的归独立编址 1。',
      '地址译码和端口号是两种方式都需要的，归共同点 2。',
    ],
  },
  quiz: [
    {
      id: 'co-io-port-q1',
      stem: '统一编址方式的主要特点是？',
      options: [
        '端口有独立地址空间，必须用 IN/OUT 指令访问',
        '端口占用内存地址空间，可用普通访存指令访问',
        '端口不需要地址，直接通过数据总线访问',
        '端口只能由 DMA 控制器访问',
      ],
      answer: 1,
      explain: '统一编址把端口纳入内存地址空间，因此可用普通访存指令读写端口，无需专用 I/O 指令。',
      syllabusId: 'C-CO-07-03',
    },
    {
      id: 'co-io-port-q2',
      stem: '独立编址方式相对于统一编址方式的主要优点是？',
      options: [
        '不需要地址译码',
        '不占用内存地址空间，端口地址空间可独立设计',
        '可以使用普通访存指令访问端口',
        '端口数量一定比统一编址少',
      ],
      answer: 1,
      explain: '独立编址为端口设置独立地址空间，内存空间保持完整，代价是需要专用的 I/O 指令。',
      syllabusId: 'C-CO-07-03',
    },
    {
      id: 'co-io-port-q3',
      stem: '下列哪项是统一编址与独立编址的共同点？',
      options: [
        '都使用普通访存指令访问端口',
        '都不占用内存地址空间',
        '都需要地址译码并具有端口号',
        '都必须使用 DMA 方式传送',
      ],
      answer: 2,
      explain: '两种编址方式都需要对端口地址进行译码，端口也都有端口号；差别在于地址空间是否独立以及使用何种指令。',
      syllabusId: 'C-CO-07-03',
    },
  ],
};