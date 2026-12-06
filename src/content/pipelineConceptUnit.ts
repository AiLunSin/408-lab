import type { UnitContent } from './types';

const STARTER = `// k 段流水线，每段耗时均为 cycle，连续执行 n 条指令。
// 返回 [pipelineTime, speedupPercent]：
//   pipelineTime：流水线完成全部 n 条指令的总时间（含单位）；
//   speedupPercent：相对顺序执行（k*n*cycle）的加速比，用百分比表示并四舍五入取整。
// 公式：T = (k + n - 1) * cycle；加速比 = k*n / (k + n - 1)。
function solve(k, n, cycle) {
  // TODO: 计算流水线总时间与加速比（百分数四舍五入）
  return [0, 0];
}
`;

export const pipelineConceptUnit: UnitContent = {
  id: 'co-pipeline-concept',
  title: '指令流水线基本概念与加速比',
  course: '计算机组成原理',
  chapter: '中央处理器',
  level: 'advanced',
  summary:
    '指令流水线把指令执行划分为若干阶段，让多条指令的不同阶段在时间上重叠，从而提高吞吐率。k 段流水线连续执行 n 条指令，装满后每周期完成一条，总时间为 (k+n−1) 个时钟周期，理想加速比为 kn/(k+n−1)。流水线提高的是吞吐率，并不能缩短单条指令的延迟。',
  syllabus: [
    {
      syllabusId: 'C-CO-05-11',
      text: '指令流水线基本概念',
    },
  ],
  explain: {
    paragraphs: [
      '指令流水线借鉴工业生产流水线思想，把一条指令的执行过程分成若干个阶段（如取指 IF、译码 ID、执行 EX、访存 MEM、写回 WB），每个阶段由独立的功能部件完成。指令在各阶段依次流动，不同指令的不同阶段可以同时进行。',
      '流水线的关键指标是吞吐率（单位时间完成的指令数）和加速比（相对非流水线的速度提升）。k 段流水线每段耗时相同为 t，执行单条指令仍需 k·t；但连续执行 n 条指令时，第 1 条需要 k 个周期充满流水线，之后每个周期输出一条，总时间为 (k+n−1)·t。',
      '非流水线顺序执行 n 条指令需要 k·n·t。因此理想加速比 S = k·n·t / ((k+n−1)·t) = kn/(k+n−1)。当 n 很大时，S 趋近于 k，即流水线段数；但受流水线建立时间影响，实际加速比总小于 k。',
      '流水线提高的是吞吐率，而不是单条指令的执行时间。事实上由于寄存器开销、时钟偏移等原因，流水线单条指令的延迟可能略大于非流水线，但它让多条指令重叠，整体吞吐率大幅提高。',
      '流水线要能持续高效工作，需要各阶段时间尽量均衡（以最慢阶段决定时钟周期），并处理好结构冒险、数据冒险、控制冒险。若各段时间不等，时钟周期取最长的阶段，此时公式中的 t 应换成最大阶段时间，其余阶段产生空闲。',
    ],
    points: [
      '流水线让多条指令的不同阶段重叠，提高吞吐率。',
      'k 段、每段 t、n 条指令：总时间 (k+n−1)·t。',
      '理想加速比 kn/(k+n−1)，n 很大时趋近段数 k。',
      '流水线不缩短单条指令的延迟，只提高吞吐率。',
      '时钟周期由最慢的阶段决定，各段不平衡会降低效率。',
    ],
  },
  viz: 'array',
  vizData: {
    cells: [1, 2, 3, 4, 5, 6, 7],
    steps: [
      { text: '4 段流水线（IF/ID/EX/WB）连续执行 3 条指令，横轴为时钟周期。', cells: [1, 2, 3, 4, 5, 6, 0], highlight: [] },
      { text: '周期 1~4：第 1 条指令依次经过 4 个阶段，流水线被充满。', cells: [1, 2, 3, 4, 0, 0, 0], highlight: [0, 1, 2, 3] },
      { text: '周期 5~6：第 2、3 条指令依次完成最后阶段，每周期输出一条。', cells: [1, 2, 3, 4, 5, 6, 0], highlight: [4, 5] },
      { text: '总周期数 = k+n−1 = 4+3−1 = 6；顺序执行需 k·n = 12 个周期。', cells: [1, 2, 3, 4, 5, 6, 0], highlight: [0, 1, 2, 3, 4, 5] },
      { text: '理想加速比 = 12/6 = 2，即 kn/(k+n−1) = 12/6。', cells: [1, 2, 3, 4, 5, 6, 0], highlight: [] },
    ],
  },
  exercise: {
    kind: 'function',
    id: 'co-pipeline-concept-01',
    title: '计算流水线总时间与加速比',
    statement:
      '实现 solve(k, n, cycle)。k 为流水线段数，n 为连续执行的指令条数，cycle 为每个时钟周期的时间（各段时间相等）。返回 [pipelineTime, speedupPercent]：pipelineTime = (k+n−1)×cycle，即流水线完成全部指令的总时间；speedupPercent 为相对顺序执行 k×n×cycle 的加速比，用百分比表示并四舍五入取整，即 Math.round(k*n*100/(k+n−1))。k、n 均为正整数。',
    entry: 'solve',
    starter: STARTER,
    language: 'js',
    tests: [
      { name: '5 段流水线执行 1 条指令', args: [5, 1, 1], expected: [5, 100] },
      { name: '5 段流水线执行 10 条指令', args: [5, 10, 1], expected: [14, 357] },
      { name: '4 段流水线执行 100 条指令，周期 2', args: [4, 100, 2], expected: [206, 388] },
      { name: '1 段流水线无加速', args: [1, 10, 3], expected: [30, 100] },
      { name: '5 段流水线执行 2 条指令', args: [5, 2, 1], expected: [6, 167] },
      { name: '3 段流水线执行 3 条指令', args: [3, 3, 1], expected: [5, 180] },
    ],
    hints: [
      'pipelineTime = (k + n - 1) * cycle。',
      '加速比 = k*n/(k+n-1)，乘以 100 后四舍五入取整。',
      '用 Math.round(k * n * 100 / (k + n - 1))。',
      'n=1 时加速比为 100%，因为单条指令无法重叠。',
    ],
  },
  quiz: [
    {
      id: 'co-pipeline-concept-q1',
      stem: 'k 段流水线连续执行 n 条指令（各段等长），总时钟周期数为？',
      options: ['k·n', 'k+n−1', 'k+n', 'n/k'],
      answer: 1,
      explain: '第 1 条指令需 k 个周期充满流水线，之后每周期输出一条，共 k+(n−1)=k+n−1 个周期。',
      syllabusId: 'C-CO-05-11',
    },
    {
      id: 'co-pipeline-concept-q2',
      stem: '关于指令流水线，下列说法正确的是？',
      options: [
        '流水线能缩短单条指令的执行时间',
        '流水线主要提高吞吐率，不能缩短单条指令的延迟',
        '流水线加速比一定等于段数 k',
        '流水线不需要处理数据冒险',
      ],
      answer: 1,
      explain: '流水线通过指令重叠提高吞吐率；单条指令仍要经过所有阶段，延迟不会缩短，实际加速比也小于 k。',
      syllabusId: 'C-CO-05-11',
    },
    {
      id: 'co-pipeline-concept-q3',
      stem: '4 段流水线执行 100 条指令，理想加速比约为？',
      options: ['2.0', '3.88', '4.0', '100'],
      answer: 1,
      explain: 'S = kn/(k+n−1) = 400/103 ≈ 3.88，接近但小于段数 4。',
      syllabusId: 'C-CO-05-11',
    },
  ],
};