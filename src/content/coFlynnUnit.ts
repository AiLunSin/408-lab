import type { UnitContent } from './types';

const STARTER = `// Flynn 分类依据“指令流”和“数据流”的数量：
//   指令流 = 1 且 数据流 = 1  → SISD（单指令流单数据流）
//   指令流 = 1 且 数据流 > 1  → SIMD（单指令流多数据流）
//   指令流 > 1 且 数据流 = 1  → MISD（多指令流单数据流）
//   指令流 > 1 且 数据流 > 1  → MIMD（多指令流多数据流）
// solve(pairs)：pairs 是 [指令流数, 数据流数] 组成的二维数组，
// 返回同长度字符串数组，每个元素是对应类别的名称。
function solve(pairs) {
  // TODO: 根据指令流与数据流数量判定 Flynn 类别
  return ['TODO'];
}
`;

export const coFlynnUnit: UnitContent = {
  id: 'co-flynn',
  title: '多处理器基本概念与 Flynn 分类',
  course: '计算机组成原理',
  chapter: '中央处理器',
  level: 'advanced',
  summary:
    'Flynn 分类按指令流与数据流的数量把计算机分为 SISD、SIMD、MISD、MIMD 四类。传统单核顺序机是 SISD；向量机、GPU 与 SIMD 指令是 SIMD；MISD 实际罕见；多核处理器、多处理器与集群属于 MIMD。共享内存多处理器共享同一地址空间并需缓存一致性，消息传递多处理器则各自拥有独立地址空间。',
  syllabus: [
    {
      syllabusId: 'C-CO-05-16',
      text: '多处理器基本概念（Flynn 分类、多核、共享内存）',
    },
  ],
  explain: {
    paragraphs: [
      '多处理器系统通过多个处理器协同工作提高性能与可靠性。理解并行计算机的常见分类方法，是分析多核、向量机、GPU 与集群的基础。Flynn 分类是最经典的分类方式，依据“指令流”和“数据流”的数量划分为四类。',
      'SISD（Single Instruction stream, Single Data stream，单指令流单数据流）：一条指令处理一个数据，对应传统的单核顺序执行计算机，即标量处理机。SIMD（Single Instruction stream, Multiple Data stream，单指令流多数据流）：一条指令同时作用于多个数据，如向量处理机、GPU、SSE/AVX 等 SIMD 指令，适合图像、科学计算等数据并行场景。',
      'MISD（Multiple Instruction stream, Single Data stream，多指令流单数据流）：多条指令处理同一数据流，理论上存在但实际很少见，有时把流水线类比为 MISD，但严格意义的多处理器系统几乎不采用。MIMD（Multiple Instruction stream, Multiple Data stream，多指令流多数据流）：多个处理器各自执行不同指令、处理不同数据，多核处理器、多处理器服务器与集群都属于 MIMD，是应用最广的并行结构。',
      '多核（multicore）处理器在一个芯片上集成多个处理器核，每个核可独立执行线程，核间通过片上互连网络通信，并共享或各自拥有 Cache。共享内存多处理器中，各处理器共享同一物理地址空间，通过读写共享变量通信，需要缓存一致性协议保证数据一致；消息传递多处理器中，各处理器拥有独立地址空间，通过显式发送和接收消息通信。',
      '并行还可按层次划分：指令级并行（ILP，如流水线、超标量）、线程级并行（TLP，如多核多线程）、数据级并行（DLP，如 SIMD 向量运算）。多核同时利用 TLP 与 ILP。考试常要求根据描述判断 Flynn 类别，或区分共享内存与消息传递模型。',
    ],
    points: [
      'Flynn 分类依据：指令流数量与数据流数量。',
      'SISD 单指令流单数据流，传统单核顺序机。',
      'SIMD 单指令流多数据流，向量机、GPU、SIMD 指令。',
      'MISD 多指令流单数据流，实际罕见。',
      'MIMD 多指令流多数据流，多核、多处理器、集群。',
      '共享内存共享地址空间需缓存一致性；消息传递各处理器地址空间独立。',
    ],
  },
  viz: 'array',
  vizData: {
    cells: [0, 1, 2, 3],
    steps: [
      {
        text: '给定四组指令流/数据流数量：[1,1]、[1,4]、[4,1]、[4,4]。',
        cells: [],
        highlight: [],
      },
      {
        text: '[1,1] 单指令流单数据流，属于 SISD，记 0。',
        cells: [0],
        highlight: [0],
      },
      {
        text: '[1,4] 单指令流多数据流，属于 SIMD，记 1。',
        cells: [0, 1],
        highlight: [1],
      },
      {
        text: '[4,1] 多指令流单数据流，属于 MISD，记 2。',
        cells: [0, 1, 2],
        highlight: [2],
      },
      {
        text: '[4,4] 多指令流多数据流，属于 MIMD，记 3。',
        cells: [0, 1, 2, 3],
        highlight: [3],
      },
      {
        text: '结果 [0,1,2,3]：分别对应 SISD、SIMD、MISD、MIMD。',
        cells: [0, 1, 2, 3],
        highlight: [0, 1, 2, 3],
      },
    ],
  },
  exercise: {
    kind: 'function',
    id: 'co-flynn-01',
    title: '根据指令流与数据流数量判定 Flynn 类别',
    statement:
      '实现 solve(pairs)。pairs 是一个二维数组，每个元素是 [指令流数量, 数据流数量]。' +
      '请返回同长度的字符串数组，按数量判定 Flynn 类别：' +
      '指令流=1、数据流=1 返回 "SISD"；指令流=1、数据流>1 返回 "SIMD"；' +
      '指令流>1、数据流=1 返回 "MISD"；指令流>1、数据流>1 返回 "MIMD"。' +
      '输入中的数量均为正整数。例如 solve([[1,1],[1,4]]) 返回 ["SISD","SIMD"]。',
    entry: 'solve',
    starter: STARTER,
    language: 'js',
    tests: [
      { name: '单核顺序机', args: [[[1, 1]]], expected: ['SISD'] },
      { name: '向量处理机', args: [[[1, 8]]], expected: ['SIMD'] },
      { name: '多指令处理同一数据', args: [[[4, 1]]], expected: ['MISD'] },
      { name: '多核处理器', args: [[[4, 4]]], expected: ['MIMD'] },
      { name: '四类按序', args: [[[1, 1], [1, 4], [4, 1], [4, 4]]], expected: ['SISD', 'SIMD', 'MISD', 'MIMD'] },
      { name: '多数据流边界', args: [[[1, 2], [2, 1], [2, 2]]], expected: ['SIMD', 'MISD', 'MIMD'] },
      { name: '全部 SIMD', args: [[[1, 2], [1, 16], [1, 64]]], expected: ['SIMD', 'SIMD', 'SIMD'] },
      { name: '混合顺序', args: [[[4, 4], [1, 1], [1, 32], [3, 1]]], expected: ['MIMD', 'SISD', 'SIMD', 'MISD'] },
    ],
    hints: [
      '只需要判断指令流是否为 1、数据流是否为 1，共四种组合。',
      '用 i > 1 和 d > 1 两个布尔值组合出类别。',
      '例如 i>1 且 d===1 返回 "MISD"。',
    ],
  },
  quiz: [
    {
      id: 'co-flynn-q1',
      stem: 'Flynn 分类的依据是？',
      options: ['处理器主频的高低', '指令流和数据流的数量', 'Cache 容量的大小', '总线位宽与存储容量'],
      answer: 1,
      explain: 'Flynn 分类按指令流与数据流是单还是多，把计算机分为 SISD、SIMD、MISD、MIMD 四类。',
      syllabusId: 'C-CO-05-16',
    },
    {
      id: 'co-flynn-q2',
      stem: '多核处理器通常属于 Flynn 分类中的？',
      options: ['SISD', 'SIMD', 'MISD', 'MIMD'],
      answer: 3,
      explain: '多核处理器各核执行不同指令、处理不同数据，属于多指令流多数据流（MIMD）。',
      syllabusId: 'C-CO-05-16',
    },
    {
      id: 'co-flynn-q3',
      stem: '关于共享内存多处理器，正确的是？',
      options: ['各处理器拥有独立地址空间，通过消息通信', '各处理器共享同一地址空间，需要缓存一致性协议', '多个处理器共享同一条指令流', '只能用于单线程程序'],
      answer: 1,
      explain: '共享内存多处理器共享同一物理地址空间，通过读写共享变量通信，并需缓存一致性协议保证数据一致。',
      syllabusId: 'C-CO-05-16',
    },
  ],
};