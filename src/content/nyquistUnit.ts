import type { UnitContent } from './types';

const STARTER = `// 奈奎斯特定理：无噪声低通信道的极限数据率。
// 参数：bandwidth 为信道带宽 W（Hz）；levels 为信号状态数 V（2 的幂）。
// 返回：极限数据率（bit/s），公式为 2 * W * log2(V)。
function solve(bandwidth, levels) {
  // TODO: 每个码元携带 log2(V) 个比特，每秒采样 2W 次
  return bandwidth;
}
`;

export const nyquistUnit: UnitContent = {
  id: 'cn-nyquist',
  title: '奈奎斯特定理',
  course: '计算机网络',
  chapter: '物理层',
  level: 'advanced',
  summary:
    '无噪声低通信道的极限码元速率为 2W Baud（W 为带宽）；若每个码元有 V 种离散状态，则每个码元携带 log₂V 个比特，极限数据率为 2W·log₂V bit/s。',
  syllabus: [{ syllabusId: 'C-CN-02-04', text: '奈奎斯特定理（无噪声信道极限速率）' }],
  explain: {
    paragraphs: [
      '奈奎斯特定理讨论的是理想无噪声低通信道：带宽为 W Hz 的信道，最多每秒传输 2W 个码元。这个上限来自采样定理——要无失真地恢复最高频率为 W 的信号，每秒至少需要 2W 个采样点。',
      '码元速率（波特率）单位是 Baud，表示每秒传输的码元个数；比特率单位是 bit/s，表示每秒传输的比特数。若一个码元有 V 种离散状态，则每个码元携带 log₂V 个比特，比特率 = 波特率 × log₂V。',
      '把两者结合：无噪声低通信道的极限数据率 C = 2W × log₂V。例如 W=3000 Hz、V=4（4 种电平），每个码元 2 bit，极限速率为 2×3000×2 = 12000 bit/s。',
      '注意题设必须是“低通信道、无噪声”。若信道有噪声，则要改用香农定理 C = W·log₂(1+S/N)，它给出的是有噪声信道的信息论上限，与奈奎斯特的适用条件不同。',
      '实际系统中不可能无限增加 V：噪声会压缩可区分的电平间隔，V 太大时接收端难以可靠判决。因此奈奎斯特给出的是理想上限，工程上还要受信噪比、编码与器件限制。',
    ],
    points: [
      '奈奎斯特适用于无噪声低通信道。',
      '极限码元速率 = 2W Baud。',
      '每个码元携带 log₂V 个比特。',
      '极限数据率 = 2W·log₂V bit/s。',
    ],
  },
  viz: 'array',
  vizData: {
    cells: [3000, 2, 6000, 0],
    steps: [
      { text: '信道带宽 W = 3000 Hz，无噪声低通信道，每秒最多 2W = 6000 个码元。', cells: [3000, 6000, 0, 0], highlight: [0, 1] },
      { text: '若信号只有 2 种状态（V=2），每个码元携带 log₂2 = 1 bit。', cells: [3000, 6000, 1, 6000], highlight: [2, 3] },
      { text: '极限数据率 = 6000 × 1 = 6000 bit/s。', cells: [3000, 6000, 1, 6000], highlight: [3] },
      { text: '若提高到 8 种状态（V=8），每码元 3 bit，极限速率升到 18000 bit/s。', cells: [3000, 6000, 3, 18000], highlight: [2, 3] },
    ],
  },
  exercise: {
    kind: 'function',
    id: 'cn-nyquist-01',
    title: '计算奈奎斯特极限速率',
    statement:
      '实现 solve(bandwidth, levels)：bandwidth 为无噪声低通信道的带宽 W（Hz），levels 为信号状态数 V（2 的幂）。按奈奎斯特定理返回极限数据率（bit/s），即 2W·log₂V。',
    entry: 'solve',
    starter: STARTER,
    language: 'js',
    tests: [
      { name: 'W=3000, V=2', args: [3000, 2], expected: 6000 },
      { name: 'W=3000, V=4', args: [3000, 4], expected: 12000 },
      { name: 'W=4000, V=8', args: [4000, 8], expected: 24000 },
      { name: 'W=1000, V=16', args: [1000, 16], expected: 8000 },
      { name: 'W=1200, V=2', args: [1200, 2], expected: 2400 },
    ],
    hints: [
      '每秒码元数（波特率）为 2 * bandwidth。',
      '每个码元携带的比特数为 Math.log2(levels)。',
      '两者相乘得到极限数据率。',
      'V 是状态数，不是比特数；V=4 时每码元才是 2 bit。',
    ],
  },
  quiz: [
    {
      id: 'q1',
      stem: '奈奎斯特定理适用于下列哪种信道？',
      options: ['有噪声低通信道', '无噪声低通信道', '有噪声带通信道', '任意无线信道'],
      answer: 1,
      explain: '奈奎斯特定理的前提是理想无噪声低通信道；有噪声信道应使用香农定理。',
      syllabusId: 'C-CN-02-04',
    },
    {
      id: 'q2',
      stem: '若一个码元有 8 种离散状态，每个码元可携带多少比特？',
      options: ['1 bit', '2 bit', '3 bit', '8 bit'],
      answer: 2,
      explain: '每码元比特数 = log₂V = log₂8 = 3 bit。',
      syllabusId: 'C-CN-02-04',
    },
    {
      id: 'q3',
      stem: '带宽 4000 Hz 的无噪声低通信道、采用 4 种电平，极限数据率为？',
      options: ['4000 bit/s', '8000 bit/s', '12000 bit/s', '16000 bit/s'],
      answer: 3,
      explain: '2W = 8000 Baud，V=4 时每码元 2 bit，故 8000×2 = 16000 bit/s。',
      syllabusId: 'C-CN-02-04',
    },
  ],
};