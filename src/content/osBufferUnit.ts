import type { UnitContent } from './types';

const STARTER = `// 缓冲区管理：n 块数据，T 为输入到缓冲区的时间，C 为处理时间，M 为缓冲区到用户区的时间。
// mode 为 'single'（单缓冲）或 'double'（双缓冲）。返回处理 n 块数据的总时间。
function solve(n, T, C, M, mode) {
  // TODO: 单缓冲每块 max(C,T)+M；双缓冲每块 max(C+M,T)
  return 0;
}
`;

export const osBufferUnit: UnitContent = {
  id: 'os-buffer',
  title: '缓冲区管理：单缓冲与双缓冲的时间计算',
  course: '操作系统',
  chapter: '输入输出管理',
  level: 'advanced',
  summary:
    '缓冲区用于缓和 CPU 与 I/O 设备速度不匹配的矛盾。单缓冲每处理一块数据的时间为 max(C,T)+M；双缓冲为 max(C+M,T)。双缓冲允许输入与处理并行，常能使设备连续工作。',
  syllabus: [
    {
      syllabusId: 'C-OS-05-07',
      text: '缓冲区管理（单缓冲/双缓冲/循环缓冲/缓冲池）',
    },
  ],
  explain: {
    paragraphs: [
      '缓冲区（Buffer）是内存中用于暂存 I/O 数据的一块区域。引入缓冲区可以缓和 CPU 与 I/O 设备速度不匹配的矛盾，减少对 CPU 的中断频率，提高 CPU 与 I/O 设备之间的并行性。按缓冲区数量和组织方式，可分为单缓冲、双缓冲、循环缓冲和缓冲池。',
      '单缓冲（Single Buffer）：系统只设置一个缓冲区。处理一块数据的典型过程是：设备把数据输入缓冲区（耗时 T），CPU 从缓冲区取出数据处理（耗时 C），处理完后还要把缓冲区中的数据传到用户区（耗时 M，或在部分教材中 M 表示缓冲区到用户区的传送）。由于只有一个缓冲区，输入与处理不能真正重叠，每块数据的处理周期为 max(C, T) + M。',
      '双缓冲（Double Buffer）：设置两个缓冲区，设备输入第一块时 CPU 可以处理第二块，输入与处理可以并行。每块数据的平均处理周期为 max(C + M, T)。当 T 较大（I/O 设备慢）时，双缓冲可以保证设备连续输入；当 C+M 较大（CPU 处理慢）时，瓶颈在 CPU 侧。',
      '对于 n 块数据，若忽略启动阶段的一次性开销，单缓冲总时间约为 n × (max(C,T) + M)，双缓冲总时间约为 n × max(C+M, T)。408 计算题常给出 T、C、M 的具体数值，要求计算单/双缓冲处理 n 块数据的时间，或比较两者能节省多少时间。',
      '需要区分缓冲区与 Cache：缓冲区主要解决 CPU 与 I/O 设备速度不匹配、减少中断、实现成块传输；Cache 主要解决 CPU 与主存速度差异，依据程序局部性提高访存速度。两者作用层次和目的不同。',
    ],
    points: [
      '单缓冲每块处理周期 = max(C, T) + M。',
      '双缓冲每块处理周期 = max(C + M, T)。',
      'n 块数据总时间分别约为 n × 单缓冲周期、n × 双缓冲周期。',
      '双缓冲使设备输入与 CPU 处理可以并行，常使设备连续工作。',
      '缓冲区解决 CPU 与 I/O 速度不匹配；Cache 解决 CPU 与主存速度差异。',
    ],
  },
  viz: 'array',
  vizData: {
    cells: [100, 50, 20],
    steps: [
      {
        text: '设 T=100（输入）、C=50（处理）、M=20（传送）。',
        cells: [100, 50, 20],
        highlight: [0, 1, 2],
      },
      {
        text: '单缓冲每块周期 = max(C,T)+M = max(50,100)+20 = 120。',
        cells: [100, 50, 20],
        highlight: [0, 2],
      },
      {
        text: '双缓冲每块周期 = max(C+M,T) = max(50+20,100) = 100。',
        cells: [100, 50, 20],
        highlight: [0, 1],
      },
      {
        text: '双缓冲下输入与处理并行，设备不必等待 CPU 处理完再输入下一块。',
        cells: [100, 50, 20],
        highlight: [0, 1],
      },
      {
        text: '处理 n=3 块：单缓冲 360，双缓冲 300。',
        cells: [360, 300, 3],
        highlight: [0, 1, 2],
      },
    ],
  },
  exercise: {
    kind: 'function',
    id: 'os-buffer-01',
    title: '计算单/双缓冲总时间',
    statement:
      '实现 solve(n, T, C, M, mode)。n 为数据块数，T 为设备输入一块到缓冲区的时间，C 为 CPU 处理一块的时间，M 为缓冲区传送到用户区的时间；mode 为 \'single\' 表示单缓冲，\'double\' 表示双缓冲。返回处理 n 块数据的总时间（忽略启动阶段的一次性开销）：单缓冲为 n × (max(C,T) + M)，双缓冲为 n × max(C+M, T)。n 为 0 时返回 0。',
    entry: 'solve',
    starter: STARTER,
    language: 'js',
    tests: [
      { name: '单缓冲单块', args: [1, 100, 50, 20, 'single'], expected: 120 },
      { name: '单缓冲三块', args: [3, 100, 50, 20, 'single'], expected: 360 },
      { name: '双缓冲单块', args: [1, 100, 50, 20, 'double'], expected: 100 },
      { name: '双缓冲五块', args: [5, 100, 50, 20, 'double'], expected: 500 },
      { name: 'CPU 较慢的单缓冲', args: [4, 40, 80, 10, 'single'], expected: 360 },
      { name: 'CPU 较慢的双缓冲', args: [4, 40, 80, 10, 'double'], expected: 360 },
      { name: '零块数据', args: [0, 100, 50, 20, 'single'], expected: 0 },
      { name: 'CPU 与输入相等', args: [2, 50, 30, 10, 'single'], expected: 120 },
    ],
    hints: [
      '单缓冲每块时间：Math.max(C, T) + M。',
      '双缓冲每块时间：Math.max(C + M, T)。',
      '最后乘以块数 n；n=0 时直接返回 0。',
    ],
  },
  quiz: [
    {
      id: 'os-buffer-q1',
      stem: '单缓冲每处理一块数据的时间为？',
      options: ['max(C,T)', 'max(C,T)+M', 'max(C+M,T)', 'C+T+M'],
      answer: 1,
      explain:
        '单缓冲下输入与处理不能重叠，每块周期为 max(C,T)+M，其中 M 是缓冲区到用户区的传送时间。',
      syllabusId: 'C-OS-05-07',
    },
    {
      id: 'os-buffer-q2',
      stem: '双缓冲每处理一块数据的平均周期为？',
      options: ['max(C,T)', 'max(C,T)+M', 'max(C+M,T)', 'C+T+M'],
      answer: 2,
      explain:
        '双缓冲允许输入与处理并行，每块周期为 max(C+M,T)，常使慢速设备能连续输入。',
      syllabusId: 'C-OS-05-07',
    },
    {
      id: 'os-buffer-q3',
      stem: '引入缓冲区的主要目的是？',
      options: [
        '扩大主存容量',
        '提高 CPU 主频',
        '缓和 CPU 与 I/O 设备速度不匹配，减少中断并提高并行性',
        '替代 Cache 提高访存速度',
      ],
      answer: 2,
      explain:
        '缓冲区用于暂存 I/O 数据，缓和 CPU 与 I/O 设备速度差异，减少中断频率，提高 CPU 与设备并行性；它不能扩大主存容量或替代 Cache。',
      syllabusId: 'C-OS-05-07',
    },
  ],
};