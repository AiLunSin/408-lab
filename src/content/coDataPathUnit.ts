import type { UnitContent } from './types';

const STARTER = `// kind：数据通路结构，'single' 单总线 / 'double' 双总线 / 'triple' 三总线。
// ops：操作名数组，取值 'add' | 'sub' | 'mov' | 'load' | 'store'。
// 返回完成全部操作所需的总时钟（总线）周期数。
function solve(kind, ops) {
  // TODO: 按数据通路结构确定每个操作需要的周期数并求和
  return -1;
}
`;

export const coDataPathUnit: UnitContent = {
  id: 'co-datapath',
  title: '数据通路：单总线、多总线与专用通路',
  course: '计算机组成原理',
  chapter: '中央处理器',
  level: 'advanced',
  summary:
    '数据通路是 CPU 内部各部件之间传送数据的路径。单总线结构同一时刻只能传送一个数据，执行一次加法需要多个时钟周期；双总线、三总线可以并行传送多个操作数，周期数依次减少，专用通路则可把多个部件直接相连以进一步提高并行度。',
  syllabus: [
    {
      syllabusId: 'C-CO-05-05',
      text: '数据通路（单总线/多总线/专用通路）',
    },
  ],
  explain: {
    paragraphs: [
      '数据通路指运算器、寄存器、存储器等部件之间传输数据所经过的路径及其控制逻辑。数据通路的组织方式直接影响指令执行所需的时钟周期数，是 CPU 设计中的核心问题。',
      '单总线结构把所有寄存器、ALU 和存储器都连到一条公共总线上。优点是结构简单、成本低；缺点是同一时刻总线上只能有一个数据，ALU 的两个源操作数必须分两次送入暂存器，运算结果再第三次经总线写回。因此执行一次加法通常需要 3 个总线周期。',
      '双总线结构设置两条总线，可以同时把两个源操作数送到 ALU 的两个输入端，结果再经其中一条总线写回，加法通常需要 2 个周期。三总线结构再增加一条专门写回的总线，使读两个操作数与写结果可以在一个周期内完成，加法只需 1 个周期。',
      '专用通路（专用数据通路）则为频繁通信的部件之间建立直接连线，例如 ALU 输出直接连到寄存器堆写端口，从而避免总线争用、减少周期数。代价是连线复杂、硬件成本高。工程上常在性能与成本之间折中，例如采用多总线加局部专用通路。',
      '计算周期数时要区分操作类型：加法/减法需要读两个源操作数再写结果；传送（mov）只需读一个源、写一个目的；load/store 涉及地址与数据的搬运。总线数量越多，能并行的传送越多，所需周期就越少。',
    ],
    points: [
      '数据通路是部件之间传送数据的路径及控制逻辑。',
      '单总线同一时刻只能传一个数据，一次加法约需 3 个周期。',
      '双总线可并行读两个源操作数，一次加法约需 2 个周期。',
      '三总线/专用通路并行度更高，一次加法约需 1 个周期。',
      '总线越多并行度越高，但连线与成本也越高。',
    ],
  },
  viz: 'array',
  vizData: {
    cells: [0, 1, 2, 3],
    steps: [
      {
        text: '单总线：源操作数 1 经总线送入暂存器（第 1 周期）。',
        cells: [0, 1, 2, 3],
        highlight: [0],
      },
      {
        text: '单总线：源操作数 2 经同一条总线送入 ALU（第 2 周期）。',
        cells: [0, 1, 2, 3],
        highlight: [1],
      },
      {
        text: '单总线：运算结果经总线写回寄存器（第 3 周期）。',
        cells: [0, 1, 2, 3],
        highlight: [2],
      },
      {
        text: '双/三总线：两个源操作数与结果可部分并行，周期数减少。',
        cells: [0, 1, 2, 3],
        highlight: [3],
      },
    ],
  },
  exercise: {
    kind: 'function',
    id: 'co-datapath-01',
    title: '计算数据通路完成操作所需的总线周期数',
    statement:
      '实现 solve(kind, ops)，计算完成全部操作所需的总时钟（总线）周期数。kind 取值 single/double/triple，分别表示单总线、双总线、三总线；ops 是操作数组，元素取 add/sub（二元运算）、mov（寄存器传送）、load/store（访存）。每种结构下单个操作所需周期：单总线 add/sub=3、mov/load/store=2；双总线 add/sub=2、mov/load/store=1；三总线所有操作=1。返回总周期数，空数组返回 0。',
    entry: 'solve',
    starter: STARTER,
    language: 'js',
    tests: [
      {
        name: '单总线一次加法',
        args: ['single', ['add']],
        expected: 3,
      },
      {
        name: '单总线加法加传送',
        args: ['single', ['add', 'mov']],
        expected: 5,
      },
      {
        name: '双总线一次加法',
        args: ['double', ['add']],
        expected: 2,
      },
      {
        name: '双总线两次加法',
        args: ['double', ['add', 'add']],
        expected: 4,
      },
      {
        name: '三总线加法、减法、传送',
        args: ['triple', ['add', 'sub', 'mov']],
        expected: 3,
      },
      {
        name: '单总线装入与存储',
        args: ['single', ['load', 'store']],
        expected: 4,
      },
      {
        name: '双总线传送、装入、存储',
        args: ['double', ['mov', 'load', 'store']],
        expected: 3,
      },
      {
        name: '单总线空操作序列',
        args: ['single', []],
        expected: 0,
      },
      {
        name: '三总线一次存储',
        args: ['triple', ['store']],
        expected: 1,
      },
    ],
    hints: [
      '先按数据通路结构建立"操作名→周期数"的查表结构。',
      '单总线二元运算需要 3 个周期：读源 1、读源 2、写结果。',
      '双总线二元运算 2 个周期，三总线全部操作均为 1 个周期。',
    ],
  },
  quiz: [
    {
      id: 'co-datapath-q1',
      stem: '单总线数据通路的主要缺点是？',
      options: [
        '同一时刻总线上只能传送一个数据，指令执行周期多',
        '无法连接多个寄存器',
        '不能完成算术运算',
        '必须使用专用通路才能工作',
      ],
      answer: 0,
      explain:
        '单总线结构简单但串行度高：一次只能传一个数据，ALU 的两个操作数和结果都要分时经总线传送，因此周期数多。',
      syllabusId: 'C-CO-05-05',
    },
    {
      id: 'co-datapath-q2',
      stem: '在三总线结构下，执行一次 R1+R2→R3 通常需要几个时钟周期？',
      options: ['1 个', '2 个', '3 个', '4 个'],
      answer: 0,
      explain:
        '三总线可同时把 R1、R2 送到 ALU，并通过第三条总线把结果写回 R3，故只需 1 个周期；单总线需 3 个、双总线需 2 个。',
      syllabusId: 'C-CO-05-05',
    },
    {
      id: 'co-datapath-q3',
      stem: '数据通路主要描述的是？',
      options: [
        '各功能部件之间数据传输的路径及相应的控制',
        '主存的容量与地址位数',
        '指令的编码格式',
        '操作系统的进程调度策略',
      ],
      answer: 0,
      explain:
        '数据通路关注运算器、寄存器、存储器等部件之间数据如何流动，以及由哪些控制信号选择路径、控制读写。',
      syllabusId: 'C-CO-05-05',
    },
  ],
};