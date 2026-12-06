import type { UnitContent } from './types';

const STARTER = `// fraction：可加速部分所占比例 f（0～1）；speedup：该部分的加速倍数 s（>0）。
// 返回整体加速比 S = 1 / ((1 - f) + f / s)，四舍五入保留 3 位小数后转回数值。
function solve(fraction, speedup) {
  // TODO: 套用 Amdahl 定律计算整体加速比
  return 0;
}
`;

export const coAmdahlUnit: UnitContent = {
  id: 'co-amdahl',
  title: '性能综合：加速比与 Amdahl 定律',
  course: '计算机组成原理',
  chapter: '计算机系统概述',
  level: 'advanced',
  summary:
    'Amdahl 定律定量描述「局部优化对整体性能的提升上限」：若程序中可加速部分占比为 f、该部分被加速 s 倍，则整体加速比 S = 1 / ((1-f) + f/s)。当 s 趋于无穷时 S 只能趋近 1/(1-f)，说明不可加速的串行部分最终决定性能上限。',
  syllabus: [
    {
      syllabusId: 'C-CO-01-10',
      text: '性能综合：加速比与 Amdahl 定律',
    },
  ],
  explain: {
    paragraphs: [
      '加速比是衡量性能提升的常用指标：S = 优化前执行时间 / 优化后执行时间。假设一个程序由「可优化部分」和「不可优化部分」组成，可优化部分占原执行时间的比例为 f，优化后这部分速度提升为原来的 s 倍，那么优化后的时间由两部分构成：不可优化部分仍为 (1-f)，可优化部分缩短为 f/s。',
      '由此得到 Amdahl 定律：S = 1 / ((1 - f) + f / s)。例如 f=0.5、s=2 时，S = 1/(0.5+0.25) ≈ 1.333；若把可加速部分加速 10 倍，S = 1/(0.5+0.05) ≈ 1.818。可见即使局部加速倍数很高，整体收益仍受未加速部分制约。',
      '极限情况更能体现定律的意义：令 s 趋于无穷，f/s 趋于 0，于是 S 的上限为 1/(1-f)。若 f=0.5，无论可加速部分多快，整体加速比都不可能超过 2；若 90% 的时间可加速而 10% 串行，则整体加速比上限为 10。这就是「串行部分是性能天花板」的含义。',
      '在 408 与工程实践中，Amdahl 定律用于评价并行计算、流水线、Cache 优化等方案的收益上限。分析时先确定可加速比例 f，再结合实际可达到的加速倍数 s，即可估算整体加速比；它提醒我们优先优化占比大、可显著加速的部分。',
    ],
    points: [
      '加速比 S = 优化前时间 / 优化后时间。',
      'Amdahl 定律：S = 1 / ((1 - f) + f / s)，f 为可加速比例，s 为该部分加速倍数。',
      's 趋于无穷时，S 的上限为 1/(1-f)，由串行部分决定。',
      'f=0 时 S=1；f=1 时 S=s。',
      'Amdahl 定律用于评估并行、流水线、Cache 等优化的收益上限。',
    ],
  },
  viz: 'array',
  vizData: {
    cells: [50, 50],
    steps: [
      {
        text: '设可加速部分占 50%、串行部分占 50%，初始执行时间记为 1。',
        cells: [50, 50],
        highlight: [0, 1],
      },
      {
        text: '可加速部分加速 2 倍：该部分时间由 0.5 降为 0.25。',
        cells: [25, 50],
        highlight: [0],
      },
      {
        text: '优化后总时间为 0.25 + 0.5 = 0.75，整体加速比 = 1 / 0.75 ≈ 1.333。',
        cells: [25, 50],
        highlight: [0, 1],
      },
      {
        text: '即使可加速部分无限快，串行 50% 仍使整体加速比上限为 1/0.5 = 2。',
        cells: [0, 50],
        highlight: [1],
      },
    ],
  },
  exercise: {
    kind: 'function',
    id: 'co-amdahl-01',
    title: '按 Amdahl 定律计算整体加速比',
    statement:
      '实现 solve(fraction, speedup)。fraction 是程序中可加速部分所占比例 f（0 ≤ f ≤ 1），speedup 是该部分优化后的加速倍数 s（s > 0）。按 Amdahl 定律计算整体加速比 S = 1 / ((1 - f) + f / s)，并将结果四舍五入保留 3 位小数后转回数值返回（例如 1.333、1.11、1）。',
    entry: 'solve',
    starter: STARTER,
    language: 'js',
    tests: [
      {
        name: '一半可加速、加速 2 倍',
        args: [0.5, 2],
        expected: 1.333,
      },
      {
        name: '一半可加速、加速 10 倍',
        args: [0.5, 10],
        expected: 1.818,
      },
      {
        name: '10% 可加速、加速 100 倍',
        args: [0.1, 100],
        expected: 1.11,
      },
      {
        name: '无加速部分',
        args: [0, 10],
        expected: 1,
      },
      {
        name: '全部可加速、加速 10 倍',
        args: [1, 10],
        expected: 10,
      },
      {
        name: '90% 可加速、加速 1.5 倍',
        args: [0.9, 1.5],
        expected: 1.429,
      },
      {
        name: '75% 可加速、加速 4 倍',
        args: [0.75, 4],
        expected: 2.286,
      },
      {
        name: '25% 可加速、加速 100 倍',
        args: [0.25, 100],
        expected: 1.329,
      },
      {
        name: '20% 可加速、加速 5 倍',
        args: [0.2, 5],
        expected: 1.19,
      },
    ],
    hints: [
      '不可加速部分耗时为 1 - f，可加速部分优化后耗时为 f / s。',
      '整体加速比是 1 除以两者之和：S = 1 / ((1 - f) + f / s)。',
      '用 Number(S.toFixed(3)) 得到保留 3 位小数后的数值。',
    ],
  },
  quiz: [
    {
      id: 'co-amdahl-q1',
      stem: 'Amdahl 定律中，若可加速部分比例为 f、该部分加速倍数为 s，整体加速比是？',
      options: [
        'S = 1 / ((1 - f) + f / s)',
        'S = (1 - f) + f / s',
        'S = f × s + (1 - f)',
        'S = s / f',
      ],
      answer: 0,
      explain:
        '优化后时间为 (1-f) + f/s，整体加速比是原时间 1 除以优化后时间，即 S = 1 / ((1-f) + f/s)。',
      syllabusId: 'C-CO-01-10',
    },
    {
      id: 'co-amdahl-q2',
      stem: '若可加速部分 f = 0.5、该部分加速倍数 s 趋于无穷，整体加速比的极限是？',
      options: ['2', '10', '无穷大', '1'],
      answer: 0,
      explain:
        's→∞ 时 f/s→0，S 的上限为 1/(1-f) = 1/0.5 = 2，说明串行部分决定了性能上限。',
      syllabusId: 'C-CO-01-10',
    },
    {
      id: 'co-amdahl-q3',
      stem: 'Amdahl 定律的核心结论是？',
      options: [
        '系统整体加速比受不可加速的串行部分限制',
        '只要并行部分足够快，整体可无限加速',
        '加速比与串行部分无关',
        '整体加速比总等于并行部分加速倍数',
      ],
      answer: 0,
      explain:
        'Amdahl 定律表明：当可加速部分无限快时，整体加速比仍趋近 1/(1-f)，即不可加速的串行部分决定了上限。',
      syllabusId: 'C-CO-01-10',
    },
  ],
};