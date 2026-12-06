import type { UnitContent } from './types';

const STARTER = `// 两级 Cache 的平均访问时间 AMAT（单位 ns）。
// 参数：h1、h2 为 L1、L2 的命中率（整数百分比，0~100）；
//       t1、t2 为 L1、L2 的访问时间（ns）；tm 为主存访问时间（ns）。
// 公式：AMAT = t1 + (1 - h1/100) * (t2 + (1 - h2/100) * tm)
function solve(h1, t1, h2, t2, tm) {
  // TODO: 按公式计算两级 Cache 的平均访问时间
  return t1;
}
`;

export const cacheAmatUnit: UnitContent = {
  id: 'co-cache-amat',
  title: 'Cache 命中率与平均访问时间 AMAT',
  course: '计算机组成原理',
  chapter: '存储系统',
  level: 'advanced',
  summary:
    '平均访问时间 AMAT 把命中率与各级访问时间折算成一次访存的平均代价：先查 L1，缺失才查 L2，再缺失才访问主存，逐级叠加。',
  syllabus: [{ syllabusId: 'C-CO-03-16', text: 'Cache 命中率与平均访问时间 AMAT' }],
  explain: {
    paragraphs: [
      'Cache 命中率 h 是在所有访存请求中，能在 Cache 中直接找到所需数据的比例；缺失率 = 1 − h。命中率越高，CPU 越少被迫访问更慢的下一级存储。',
      '单级 Cache 的 AMAT = h × t_cache + (1 − h) × t_main，也可以写成 t_cache + (1 − h) × 缺失代价。两种写法含义相同：命中时付出 Cache 访问时间，缺失时还要额外付出主存访问时间。',
      '两级 Cache 采用“包含式”逐级查找：先访问 L1；L1 缺失才访问 L2；L2 也缺失才访问主存。因此 AMAT = t1 + (1 − h1) × [t2 + (1 − h2) × tm]。',
      '公式中的 h2 是在“已经 L1 缺失”的条件下、L2 命中的比例，称为局部命中率。方括号内是 L1 缺失时继续访问的平均代价，前面乘 (1 − h1) 表示只有 L1 缺失才会走到这一步。',
      '提高 AMAT 性能有两条路：提高命中率（增大容量、优化替换算法、利用局部性）或降低缺失代价（加 L2、加快主存、使用多级结构）。但 Cache 越大多级越多，访问时间和成本也会上升，需要折中。',
    ],
    points: [
      '命中率 h 越高，平均访问时间越接近 Cache 访问时间。',
      '单级：AMAT = t_cache + (1 − h) × 缺失代价。',
      '两级：AMAT = t1 + (1−h1) × [t2 + (1−h2) × tm]。',
      'h2 是 L1 缺失条件下的 L2 局部命中率。',
    ],
  },
  viz: 'array',
  vizData: {
    cells: [100, 90, 10, 80, 2],
    steps: [
      { text: '假设 100 次访存：L1 命中 90 次、缺失 10 次。', cells: [100, 90, 10, 0, 0], highlight: [1, 2] },
      { text: 'L1 缺失的 10 次中，L2 命中 8 次、再缺失 2 次。', cells: [100, 90, 10, 8, 2], highlight: [3, 4] },
      { text: '设 t1=1、t2=10、tm=100（ns），则 AMAT = 1 + 0.1×(10 + 0.2×100) = 4 ns。', cells: [1, 10, 100, 4, 0], highlight: [3] },
      { text: '若 L1 命中率升到 100%，AMAT 就降到 1 ns，说明命中率对性能影响巨大。', cells: [1, 10, 100, 1, 0], highlight: [3] },
    ],
  },
  exercise: {
    kind: 'function',
    id: 'co-cache-amat-01',
    title: '计算两级 Cache 的 AMAT',
    statement:
      '实现 solve(h1, t1, h2, t2, tm)：h1、h2 为 L1、L2 命中率的整数百分比，t1、t2 为 L1、L2 访问时间，tm 为主存访问时间（单位均为 ns）。按 AMAT = t1 + (1 − h1/100) × (t2 + (1 − h2/100) × tm) 返回平均访问时间（ns）。',
    entry: 'solve',
    starter: STARTER,
    language: 'js',
    tests: [
      { name: 'L1/L2 全缺失', args: [0, 1, 0, 2, 10], expected: 13 },
      { name: 'L1 全部命中', args: [100, 1, 50, 10, 100], expected: 1 },
      { name: '两级均 50% 命中', args: [50, 2, 50, 4, 10], expected: 6.5 },
      { name: 'L1 高命中、L2 低命中', args: [75, 1, 25, 4, 8], expected: 3.5 },
      { name: 'L1 低命中、L2 高命中', args: [25, 2, 75, 2, 16], expected: 6.5 },
    ],
    hints: [
      '先把整数百分比转成小数：h1 / 100、h2 / 100。',
      '先算 L1 缺失后继续访问的平均代价：t2 + (1 - h2/100) * tm。',
      '再乘 L1 缺失率 (1 - h1/100)，最后加 t1。',
      '注意缺失率 = 1 − 命中率，不要写成命中率本身。',
    ],
  },
  quiz: [
    {
      id: 'q1',
      stem: '两级 Cache 中，L2 的命中率 h2 通常指？',
      options: [
        '所有访存请求中 L2 命中的比例',
        'L1 缺失的请求中 L2 命中的比例',
        'L1 命中的请求中 L2 命中的比例',
        '主存访问中 L2 命中的比例',
      ],
      answer: 1,
      explain: 'L2 只在 L1 缺失时才会被访问，因此 h2 是“已经 L1 缺失”条件下的局部命中率，公式中与 (1−h1) 配合使用。',
      syllabusId: 'C-CO-03-16',
    },
    {
      id: 'q2',
      stem: '若 Cache 命中率为 0.9、Cache 访问时间 1ns、主存访问时间 11ns，单级 AMAT 约为？',
      options: ['1ns', '2ns', '10ns', '11ns'],
      answer: 1,
      explain: 'AMAT = 1 + (1−0.9)×11 = 1 + 1.1 = 2.1ns，约 2ns；其中 1ns 是命中代价、1.1ns 是缺失代价。',
      syllabusId: 'C-CO-03-16',
    },
    {
      id: 'q3',
      stem: '下列哪项最直接地降低 Cache 的缺失代价？',
      options: ['提高 CPU 主频', '增加一级 Cache 容量', '加入 L2 Cache 或加快主存', '增加指令条数'],
      answer: 2,
      explain: '缺失代价是缺失时访问下一级存储的时间；加入 L2 或加快主存能缩短这段路径。增加 Cache 容量主要提高命中率，而非直接降低单次缺失代价。',
      syllabusId: 'C-CO-03-16',
    },
  ],
};