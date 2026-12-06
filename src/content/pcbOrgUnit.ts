import type { UnitContent } from './types';

const STARTER = `// 计算链接组织方式下 n 个 PCB 占用的总空间（单位：字节）。
// 每个 PCB 占 pcbSize 字节；每块（页）最多放 perBlock 个 PCB；
// 块与块之间用指针链接，每块额外占 ptrSize 字节。
function solve(n, pcbSize, perBlock, ptrSize) {
  // TODO: 还要加上每块一个链接指针的空间
  return n * pcbSize;
}
`;

export const pcbOrgUnit: UnitContent = {
  id: 'os-pcb-org',
  title: '进程控制块 PCB 与组织方式',
  course: '操作系统',
  chapter: '进程管理',
  level: 'basic',
  summary:
    '进程控制块 PCB 是进程存在的唯一标志，记录进程标识、状态、程序计数器、寄存器现场、调度与内存等信息。操作系统用 PCB 感知和管理进程，PCB 的组织方式有线性、链接和索引三种。链接组织时每块需要额外指针开销。',
  syllabus: [
    {
      syllabusId: 'C-OS-02-03',
      text: '进程控制块 PCB（内容、作用、组织方式）',
    },
  ],
  explain: {
    paragraphs: [
      '进程控制块（PCB）是操作系统为每个进程建立的数据结构，用来记录进程的全部运行信息。创建进程的本质就是创建 PCB，撤销进程则是回收 PCB；因此 PCB 是进程存在的唯一标志，没有 PCB 就没有进程。',
      'PCB 通常包含：进程标识符（PID）与用户标识；进程当前状态（就绪、运行、阻塞等）；程序计数器与各寄存器现场；调度优先级等调度信息；内存指针与页表指针；打开文件、I/O 设备等资源清单；以及父子进程或队列链接指针。',
      '操作系统的进程表就是所有 PCB 的集合。PCB 的组织方式主要有三种：线性方式（所有 PCB 排成一张顺序表，实现简单但查找需扫描）；链接方式（按状态把 PCB 链成就绪队列、阻塞队列等，插入删除方便）；索引方式（为每种状态建立索引表，按索引快速定位）。',
      '链接组织常把 PCB 分成若干块（页）存放，每块能放固定数量的 PCB，块与块之间用指针相连。若共有 n 个 PCB、每块最多放 perBlock 个、每块额外需要一个 ptrSize 字节的链接指针，则块数 = ceil(n / perBlock)，总空间 = n × pcbSize + 块数 × ptrSize。',
      '本题要求按链接组织方式计算总空间。注意不要漏掉链接指针：即使 n 很小、只占一块，也要为这一块加上一个指针；块数要用向上取整，不能直接整除。',
    ],
    points: [
      'PCB 是进程存在的唯一标志，创建进程即创建 PCB。',
      'PCB 内容：PID、状态、程序计数器、寄存器现场、调度信息、内存指针等。',
      'PCB 组织方式：线性、链接、索引。',
      '链接组织：块数 = ceil(n / perBlock)，每块额外指针 ptrSize。',
      '总空间 = n × pcbSize + ceil(n / perBlock) × ptrSize。',
    ],
  },
  viz: 'array',
  vizData: {
    cells: [1, 2, 3],
    steps: [
      {
        text: '设 n = 9 个 PCB，pcbSize = 64 字节，每块放 perBlock = 4 个，ptrSize = 8 字节。',
        cells: [0, 0, 0],
        highlight: [],
      },
      {
        text: '第 1 块放 4 个 PCB：4 × 64 + 8 = 264 字节。',
        cells: [1, 0, 0],
        highlight: [0],
      },
      {
        text: '第 2 块再放 4 个 PCB：累计 2 × 264 = 528 字节。',
        cells: [1, 2, 0],
        highlight: [1],
      },
      {
        text: '第 3 块放剩余 1 个 PCB，但整块仍需一个指针：64 + 8 = 72 字节。',
        cells: [1, 2, 3],
        highlight: [2],
      },
      {
        text: '总空间 = 9 × 64 + 3 × 8 = 576 + 24 = 600 字节。',
        cells: [1, 2, 3],
        highlight: [0, 1, 2],
      },
    ],
  },
  exercise: {
    kind: 'function',
    id: 'os-pcb-org-01',
    title: '计算链接组织中 PCB 的总空间',
    statement:
      '实现 solve(n, pcbSize, perBlock, ptrSize)。n 为 PCB 个数，pcbSize 为每个 PCB 占用字节数，perBlock 为每块最多容纳的 PCB 个数，ptrSize 为每块链接指针占用字节数。返回链接组织方式下占用的总字节数：n × pcbSize + ceil(n / perBlock) × ptrSize。当 n = 0 时返回 0。',
    entry: 'solve',
    starter: STARTER,
    language: 'js',
    tests: [
      { name: '没有进程', args: [0, 64, 4, 8], expected: 0 },
      { name: '1 个 PCB 也要加一个指针', args: [1, 64, 4, 8], expected: 72 },
      { name: '恰好装满一块', args: [4, 64, 4, 8], expected: 264 },
      { name: '5 个 PCB 需要两块', args: [5, 64, 4, 8], expected: 336 },
      { name: '8 个 PCB 恰好装满两块', args: [8, 64, 4, 8], expected: 528 },
      { name: '9 个 PCB 需要三块', args: [9, 64, 4, 8], expected: 600 },
      { name: '每块 3 个的向上取整', args: [10, 32, 3, 4], expected: 336 },
      { name: '每块 2 个、6 个 PCB', args: [6, 48, 2, 4], expected: 300 },
    ],
    hints: [
      '先求块数：Math.ceil(n / perBlock)。',
      'PCB 本体空间为 n × pcbSize。',
      '总空间 = 本体空间 + 块数 × ptrSize，n 为 0 时直接返回 0。',
    ],
  },
  quiz: [
    {
      id: 'os-pcb-org-q1',
      stem: '为什么说 PCB 是进程存在的唯一标志？',
      options: [
        'PCB 中保存了进程的程序代码',
        '操作系统通过 PCB 记录和管理进程，创建进程即创建 PCB',
        '只有 PCB 才能被 CPU 直接执行',
        'PCB 就是进程的地址空间',
      ],
      answer: 1,
      explain: 'PCB 记录进程的状态、现场和资源信息，操作系统依靠 PCB 感知和管理进程；创建进程即创建 PCB，撤销进程即回收 PCB。',
      syllabusId: 'C-OS-02-03',
    },
    {
      id: 'os-pcb-org-q2',
      stem: '下列不属于 PCB 常见组织方式的是？',
      options: ['线性方式', '链接方式', '索引方式', '流水方式'],
      answer: 3,
      explain: 'PCB 的组织方式有线性、链接和索引三种；流水是处理器或 I/O 中的概念，不是 PCB 组织方式。',
      syllabusId: 'C-OS-02-03',
    },
    {
      id: 'os-pcb-org-q3',
      stem: '采用链接方式组织 PCB 时，每块的额外空间开销主要来自？',
      options: [
        '每个 PCB 的 PID 字段',
        '块与块之间用于链接的指针',
        '进程的程序代码',
        'CPU 的通用寄存器',
      ],
      answer: 1,
      explain: '链接方式把 PCB 分块存放，块与块之间需要链接指针，因此每块除 PCB 本体外还要额外占用指针空间。',
      syllabusId: 'C-OS-02-03',
    },
  ],
};