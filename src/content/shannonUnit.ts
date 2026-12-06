import type { UnitContent } from './types';

const STARTER = `// 香农定理：有噪声信道的极限数据率 C = W * log2(1 + S/N)。
// 参数：bandwidth 为信道带宽 W（Hz）；snr 为线性信噪比 S/N（不是 dB）。
// 返回：极限数据率（bit/s），对结果四舍五入取整。
function solve(bandwidth, snr) {
  // TODO: 代入香农公式，注意是对数 log2 而不是 log10
  return bandwidth;
}
`;

export const shannonUnit: UnitContent = {
  id: 'cn-shannon',
  title: '香农定理',
  course: '计算机网络',
  chapter: '物理层',
  level: 'advanced',
  summary:
    '有噪声信道的极限数据率 C = W·log₂(1 + S/N)，其中 W 为带宽，S/N 为线性信噪比。题目常给 dB，需先按 S/N = 10^(dB/10) 换算；香农上限与奈奎斯特上限适用条件不同。',
  syllabus: [{ syllabusId: 'C-CN-02-05', text: '香农定理（有噪声信道极限速率）' }],
  explain: {
    paragraphs: [
      '香农定理给出有噪声信道的理论极限数据率：C = W·log₂(1 + S/N)，单位 bit/s。W 是信道带宽（Hz），S/N 是信号功率与噪声功率之比，即线性信噪比。',
      '信噪比在工程题中常以分贝（dB）给出：dB = 10·log₁₀(S/N)。反过来，线性信噪比 S/N = 10^(dB/10)。例如 30 dB 对应 S/N = 10³ = 1000，20 dB 对应 100。',
      '把线性值代入公式即可计算。以 W=3000 Hz、30 dB 为例：C = 3000×log₂(1+1000) ≈ 3000×9.967 ≈ 29902 bit/s。计算时注意 log₂ 与 log₁₀ 的区别，可用换底公式 log₂x = ln x / ln 2。',
      '香农定理说明：带宽越大、信噪比越高，可达到的极限速率越高；但速率随信噪比只呈对数增长，单纯提高发射功率收益递减。实际系统受编码、调制与器件限制，不可能超过该上限。',
      '易错点是与奈奎斯特混淆：奈奎斯特 C=2W·log₂V 针对无噪声低通信道，香农针对有噪声信道。若题目同时给出带宽、信号状态数与信噪比，应按“先算奈奎斯特码元速率、再用香农判断能否达到”的顺序分析。',
    ],
    points: [
      '香农公式 C = W·log₂(1 + S/N)。',
      'dB 转线性：S/N = 10^(dB/10)。',
      '30 dB → S/N=1000；20 dB → S/N=100。',
      '香农适用于有噪声信道，是理论上限。',
    ],
  },
  viz: 'array',
  vizData: {
    cells: [3000, 1023, 10, 30000],
    steps: [
      { text: '带宽 W=3000 Hz；取 S/N=1023，则 1+S/N=1024。', cells: [3000, 1023, 0, 0], highlight: [0, 1] },
      { text: 'log₂1024 = 10，每个 Hz 每秒可承载 10 bit 的信息。', cells: [3000, 1023, 10, 0], highlight: [2] },
      { text: '极限数据率 C = 3000×10 = 30000 bit/s。', cells: [3000, 1023, 10, 30000], highlight: [3] },
      { text: '若 1+S/N=1001，则 log₂1001≈9.967，C≈29902 bit/s。', cells: [3000, 1000, 9.967, 29902], highlight: [1, 2, 3] },
    ],
  },
  exercise: {
    kind: 'function',
    id: 'cn-shannon-01',
    title: '计算香农极限速率',
    statement:
      '实现 solve(bandwidth, snr)：bandwidth 为信道带宽 W（Hz），snr 为线性信噪比 S/N（不是 dB）。返回香农极限数据率 W×log₂(1+S/N)，单位为 bit/s，并四舍五入取整。',
    entry: 'solve',
    starter: STARTER,
    language: 'js',
    tests: [
      { name: 'W=3000、S/N=3', args: [3000, 3], expected: 6000 },
      { name: 'W=3000、S/N=1023（30dB）', args: [3000, 1023], expected: 30000 },
      { name: 'W=4000、S/N=15', args: [4000, 15], expected: 16000 },
      { name: 'W=1000、S/N=255', args: [1000, 255], expected: 8000 },
      { name: 'W=2000、S/N=1', args: [2000, 1], expected: 2000 },
    ],
    hints: [
      '公式为 bandwidth * Math.log2(1 + snr)。',
      'snr 已经是线性比值，不要再按 dB 换算。',
      '若题目给 dB，应先算 10 ** (dB / 10) 得到线性信噪比。',
      '结果用 Math.round 取整。',
    ],
  },
  quiz: [
    {
      id: 'q1',
      stem: '香农定理 C = W·log₂(1+S/N) 适用于哪种信道？',
      options: ['无噪声低通信道', '有噪声信道', '理想带通信道', '只有光纤信道'],
      answer: 1,
      explain: '香农定理讨论有噪声信道的理论极限数据率；无噪声低通信道对应奈奎斯特定理。',
      syllabusId: 'C-CN-02-05',
    },
    {
      id: 'q2',
      stem: '信噪比为 30 dB 时，线性信噪比 S/N 等于？',
      options: ['30', '100', '1000', '3000'],
      answer: 2,
      explain: 'S/N = 10^(dB/10) = 10^3 = 1000；不能直接把 30 当作线性比值。',
      syllabusId: 'C-CN-02-05',
    },
    {
      id: 'q3',
      stem: '带宽 3000 Hz、S/N=1023 时，香农极限数据率约为？',
      options: ['6000 bit/s', '9000 bit/s', '24000 bit/s', '30000 bit/s'],
      answer: 3,
      explain: '1+S/N=1024，log₂1024=10，C=3000×10=30000 bit/s。',
      syllabusId: 'C-CN-02-05',
    },
  ],
};