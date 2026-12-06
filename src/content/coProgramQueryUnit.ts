import type { UnitContent } from './types';

const STARTER = `// bytes：传送的字节数；pollCycles：每字节查询占用周期；
// transferCycles：每字节传输占用周期。
// 返回 [总周期, 查询总周期, 传输总周期]。
function solve(bytes, pollCycles, transferCycles) {
  // TODO: 程序查询方式下 CPU 查询与 I/O 传输串行进行
  return [-1, -1, -1];
}
`;

export const coProgramQueryUnit: UnitContent = {
  id: 'co-program-query',
  title: '程序查询方式的 CPU 开销',
  course: '计算机组成原理',
  chapter: '输入输出系统',
  level: 'basic',
  summary:
    '程序查询方式由 CPU 反复读取设备状态，设备就绪后才传送数据；CPU 与 I/O 串行工作，查询开销大、利用率低，是理解中断与 DMA 优点的基线。',
  syllabus: [
    {
      syllabusId: 'C-CO-07-04',
      text: '程序查询方式',
    },
  ],
  explain: {
    paragraphs: [
      '程序查询方式（又称程序轮询方式）是最简单的 I/O 控制方式。CPU 启动设备后，不断读取设备的状态寄存器，判断设备是否就绪；设备未就绪时 CPU 只能继续查询，无法执行其他程序。设备就绪后，CPU 通过数据寄存器完成一次数据传送，然后再查询下一次。',
      '程序查询方式的最大特点是 CPU 与 I/O 设备串行工作。查询本身要占用 CPU 周期，设备准备和传输数据期间 CPU 也只能等待，因此 CPU 利用率低。设需要传送 n 个字节，每传送一个字节，CPU 查询花费 q 个时钟周期，设备传输花费 t 个时钟周期，那么查询总周期为 n×q，传输总周期为 n×t，整个过程的 CPU 时间开销为 n×(q+t)。',
      '这里的 q 与 t 是简化模型：q 表示查询状态、判断分支等由 CPU 执行的周期数，t 表示设备完成一次传输所需的时间。由于二者串行，不能重叠，所以总周期直接相加。理解这个模型后，就能对比中断方式（CPU 与 I/O 部分并行）和 DMA 方式（数据块传送由 DMA 控制器完成）为何能提高效率。',
      '在 408 计算题中，常要求计算 CPU 用于 I/O 的时间占总时间的比例，或者比较不同 I/O 方式下的 CPU 开销。本题只要求算出查询总周期、传输总周期和总周期，帮助建立“串行相加”的基本模型。',
    ],
    points: [
      '程序查询方式由 CPU 主动反复查询设备状态，属于轮询。',
      'CPU 与 I/O 设备串行工作，查询期间 CPU 不能执行其他程序。',
      'n 字节、每字节查询 q 周期、传输 t 周期：查询总周期 n×q。',
      '传输总周期 n×t，总周期 n×(q+t)。',
      '程序查询方式 CPU 利用率低，中断与 DMA 可减少 CPU 等待。',
    ],
  },
  viz: 'array',
  vizData: {
    cells: [4, 100, 50, 400, 200, 600],
    steps: [
      {
        text: '示例：传送 4 字节，每字节查询 100 周期、传输 50 周期。',
        cells: [4, 100, 50, 400, 200, 600],
        highlight: [0, 1, 2],
      },
      {
        text: '查询总周期 = 4 × 100 = 400。',
        cells: [4, 100, 50, 400, 200, 600],
        highlight: [3],
      },
      {
        text: '传输总周期 = 4 × 50 = 200。',
        cells: [4, 100, 50, 400, 200, 600],
        highlight: [4],
      },
      {
        text: '总周期 = 400 + 200 = 600，查询与传输串行相加。',
        cells: [4, 100, 50, 400, 200, 600],
        highlight: [5],
      },
    ],
  },
  exercise: {
    kind: 'function',
    id: 'co-program-query-01',
    title: '计算程序查询方式的时间开销',
    statement:
      '实现 solve(bytes, pollCycles, transferCycles)。bytes 为要传送的字节数，pollCycles 为每传送一个字节 CPU 查询所占的时钟周期数，transferCycles 为每传送一个字节设备传输所占的时钟周期数。程序查询方式下查询与传输串行进行，返回数组 [总周期, 查询总周期, 传输总周期]，即 [bytes×(pollCycles+transferCycles), bytes×pollCycles, bytes×transferCycles]。',
    entry: 'solve',
    starter: STARTER,
    language: 'js',
    tests: [
      {
        name: '10 字节，每字节查询 100、传输 50',
        args: [10, 100, 50],
        expected: [1500, 1000, 500],
      },
      {
        name: '1 字节，每字节查询 20、传输 80',
        args: [1, 20, 80],
        expected: [100, 20, 80],
      },
      {
        name: '0 字节',
        args: [0, 100, 50],
        expected: [0, 0, 0],
      },
      {
        name: '8 字节，每字节查询 5、传输 3',
        args: [8, 5, 3],
        expected: [64, 40, 24],
      },
      {
        name: '4 字节，查询 100、传输 50',
        args: [4, 100, 50],
        expected: [600, 400, 200],
      },
      {
        name: '16 字节，查询与传输各 10',
        args: [16, 10, 10],
        expected: [320, 160, 160],
      },
      {
        name: '3 字节，查询 7、传输 2',
        args: [3, 7, 2],
        expected: [27, 21, 6],
      },
      {
        name: '100 字节，查询与传输各 1',
        args: [100, 1, 1],
        expected: [200, 100, 100],
      },
    ],
    hints: [
      '查询与传输串行，总时间等于两者之和。',
      '先算查询总周期 bytes×pollCycles，再算传输总周期 bytes×transferCycles。',
      '总周期也可以直接用 bytes×(pollCycles+transferCycles) 得到。',
    ],
  },
  quiz: [
    {
      id: 'co-program-query-q1',
      stem: '程序查询方式下，CPU 与 I/O 设备的工作关系是？',
      options: ['完全并行', '串行工作', '由 DMA 控制器协调并行', '由中断机制实现并行'],
      answer: 1,
      explain: '程序查询方式由 CPU 反复查询设备状态，查询和传输期间 CPU 无法执行其他程序，二者串行工作。',
      syllabusId: 'C-CO-07-04',
    },
    {
      id: 'co-program-query-q2',
      stem: '传送 20 个字节，每字节查询 50 周期、传输 30 周期，程序查询方式的总周期是？',
      options: ['1000', '600', '1600', '160'],
      answer: 2,
      explain: '总周期 = 20×(50+30) = 1600；其中查询 1000 周期、传输 600 周期。',
      syllabusId: 'C-CO-07-04',
    },
    {
      id: 'co-program-query-q3',
      stem: '程序查询方式的主要缺点是？',
      options: [
        '数据传输速率过高',
        'CPU 利用率低，查询与等待浪费大量时间',
        '不需要任何设备状态信息',
        '只能用于 DMA 传送',
      ],
      answer: 1,
      explain: 'CPU 在查询和等待设备期间不能做其他工作，因此 CPU 利用率低。',
      syllabusId: 'C-CO-07-04',
    },
  ],
};