import type { UnitContent } from './types';

const STARTER = `// 流水线性能：k 段流水线，每段耗时可能不同，流水线周期取最慢的一段。
// 参数：segmentTimes 为各段耗时数组；n 为连续执行的指令条数。
// 返回：[完成 n 条指令的总时间, 相对顺序执行的加速比（保留 2 位小数）]。
// n <= 0 或段数为 0 时返回 [0, 0]。
function solve(segmentTimes, n) {
  // TODO: 找到最慢段，代入总时间 (k+n-1)×周期 与加速比 nk/(k+n-1)
  return [n, 1];
}
`;

export const pipelinePerfUnit: UnitContent = {
  id: 'co-pipeline-perf',
  title: '流水线性能：吞吐率、加速比与效率',
  course: '计算机组成原理',
  chapter: '中央处理器',
  level: 'advanced',
  summary:
    'k 段流水线连续执行 n 条指令，总时间 T=(k+n−1)·Δt（Δt 为最慢段耗时）；加速比 S=nk/(k+n−1)，效率 E=S/k=n/(k+n−1)。加速比上限为 k，效率上限为 1。',
  syllabus: [
    {
      syllabusId: 'C-CO-05-14',
      text: '流水线性能（吞吐率/加速比/效率）',
    },
  ],
  explain: {
    paragraphs: [
      '流水线把一条指令的执行拆成 k 个阶段，各阶段由不同部件并行工作。理想情况下，每隔一个流水线周期就有一条指令流出，因此连续执行 n 条指令的总时间为 T = (k + n − 1)·Δt。',
      '流水线周期 Δt 取各段中最慢的一段：因为整条流水线必须等待最慢阶段完成，其他较快的段会出现空闲。题中给出各段耗时不同时，要先取最大值作为 Δt。',
      '加速比 S = 不使用流水线的顺序执行时间 / 使用流水线的时间。顺序执行时间为 n·k·Δt，故 S = nk / (k + n − 1)。当 n→∞ 时 S→k，所以 k 段流水线的加速比上限就是 k。',
      '效率 E = 加速比 / k = n / (k + n − 1)，表示流水线设备的利用率，上限为 1。吞吐率 TP = n / T = n / ((k + n − 1)·Δt)，单位是条/时间。',
      '易错点：n=1 时流水线并不比顺序执行快（S=1）；计算加速比时若各段时间不等，不能简单用 k 段平均时间，而应统一按最慢段周期计算。另外实际流水线还要考虑建立时间、排空时间与冒险停顿。',
    ],
    points: [
      '总时间 T = (k + n − 1)·Δt，Δt 为最慢段耗时。',
      '加速比 S = nk / (k + n − 1)，上限为 k。',
      '效率 E = S / k = n / (k + n − 1)，上限为 1。',
      '段数越多理论加速比越高，但受最慢段与冒险限制。',
    ],
  },
  viz: 'array',
  vizData: {
    cells: [4, 4, 7, 100, 2.29],
    steps: [
      { text: '4 段流水线各段均耗时 100，执行 n=4 条指令。', cells: [4, 4, 4, 100, 0], highlight: [0, 3] },
      { text: '总时间 T = (4+4−1)×100 = 700。', cells: [4, 4, 7, 100, 0], highlight: [2, 3] },
      { text: '加速比 S = 4×4/(4+4−1) = 16/7 ≈ 2.29。', cells: [4, 4, 7, 100, 2.29], highlight: [4] },
      { text: '效率 E = S/k = 2.29/4 ≈ 0.57；指令越多，S 越接近 4。', cells: [4, 4, 7, 100, 2.29], highlight: [0, 4] },
    ],
  },
  exercise: {
    kind: 'function',
    id: 'co-pipeline-perf-01',
    title: '计算流水线总时间与加速比',
    statement:
      '实现 solve(segmentTimes, n)：segmentTimes 为各流水段耗时数组，n 为连续执行的指令条数。流水线周期取最慢段耗时。返回 [总时间, 加速比]；总时间 = (k+n−1)×最慢段耗时，加速比 = nk/(k+n−1) 并四舍五入保留 2 位小数。n≤0 或数组为空时返回 [0, 0]。',
    entry: 'solve',
    starter: STARTER,
    language: 'js',
    tests: [
      { name: '4 段等长、4 条指令', args: [[100, 100, 100, 100], 4], expected: [700, 2.29] },
      { name: '4 段、只有 1 条指令', args: [[100, 100, 100, 100], 1], expected: [400, 1] },
      { name: '段长不等取最慢段', args: [[50, 100, 50], 10], expected: [1200, 2.5] },
      { name: '5 段、100 条指令', args: [[20, 20, 20, 20, 20], 100], expected: [2080, 4.81] },
      { name: '3 段、2 条指令', args: [[10, 30, 20], 2], expected: [120, 1.5] },
      { name: '无指令', args: [[10, 20], 0], expected: [0, 0] },
    ],
    hints: [
      'k = segmentTimes.length，周期 = Math.max(...segmentTimes)。',
      '总时间 = (k + n - 1) * 周期。',
      '加速比 = (n * k) / (k + n - 1)。',
      '用 Number(value.toFixed(2)) 保留两位小数。',
    ],
  },
  quiz: [
    {
      id: 'q1',
      stem: 'k 段流水线连续执行大量指令时，加速比的上限是？',
      options: ['1', 'k', 'n', 'k + n'],
      answer: 1,
      explain: 'S = nk/(k+n−1)，n→∞ 时 S→k，因此加速比上限为流水段数 k。',
      syllabusId: 'C-CO-05-14',
    },
    {
      id: 'q2',
      stem: '各段耗时不等时，流水线周期应取？',
      options: ['各段平均耗时', '最快段耗时', '最慢段耗时', '各段耗时之和'],
      answer: 2,
      explain: '流水线必须等待最慢阶段完成，因此周期取最慢段耗时，较快段会产生空闲。',
      syllabusId: 'C-CO-05-14',
    },
    {
      id: 'q3',
      stem: '4 段等长流水线执行 4 条指令，加速比约为？',
      options: ['1.00', '2.29', '4.00', '7.00'],
      answer: 1,
      explain: 'S = 4×4/(4+4−1) = 16/7 ≈ 2.29；指令数不足以填满流水线，达不到上限 4。',
      syllabusId: 'C-CO-05-14',
    },
  ],
};