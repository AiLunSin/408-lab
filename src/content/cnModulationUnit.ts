import type { UnitContent } from './types';

const STARTER = `// 调制方式与数据率：M 为每个符号的状态数（星座点数），baud 为波特率（符号/秒）。
// 返回数据传输速率（比特/秒）= baud * log2(M)。
function solve(M, baud) {
  // TODO: 每个符号携带 log2(M) 个比特，据此计算比特率
  return 0;
}
`;

export const cnModulationUnit: UnitContent = {
  id: 'cn-modulation',
  title: '调制方式 ASK/FSK/PSK/QAM：符号数与数据率',
  course: '计算机网络',
  chapter: '物理层',
  level: 'advanced',
  summary:
    '数字调制把数字信号搬移到模拟载波上，常见方式有幅移键控 ASK、频移键控 FSK、相移键控 PSK 和正交调幅 QAM；每个符号可携带 log2(M) 个比特，数据率 = 波特率 × log2(M)。',
  syllabus: [
    {
      syllabusId: 'C-CN-02-07',
      text: '调制方式：ASK、FSK、PSK、QAM',
    },
  ],
  explain: {
    paragraphs: [
      '调制是把数字基带信号转换为适合在模拟信道传输的高频模拟信号的过程。数字调制通过改变载波的幅度、频率或相位来携带信息，对应的基本方式分别是幅移键控（ASK）、频移键控（FSK）和相移键控（PSK）。',
      'ASK 用载波的有无（幅度）表示 0/1，实现简单但抗干扰能力弱；FSK 用不同频率表示不同符号，抗干扰能力较强，常用于低速传输；PSK 用载波的相位表示信息，如 2PSK 用 0、π 两个相位，4PSK（QPSK）用四个相位可表示 2 个比特。',
      'QAM（正交调幅）同时改变载波的幅度和相位，把两个相互正交的载波（正弦与余弦）叠加，形成二维星座图。星座点越多，每个符号携带的比特越多，如 16QAM 每符号 4 比特、64QAM 每符号 6 比特，但也更易受噪声影响，对信噪比要求更高。',
      '若每个符号有 M 种状态（M 个星座点），则每个符号携带的比特数为 log2(M)。波特率（Baud rate）是每秒传输的符号数，数据率（比特率）= 波特率 × log2(M)。例如 2400 波特的 16QAM，比特率 = 2400 × 4 = 9600 bit/s。',
      '408 常考：区分波特率与比特率、根据调制方式与星座点数计算数据率，以及奈奎斯特准则下 M 进制无噪声信道的极限速率。要牢记：在波特率相同的前提下，采用更多状态的调制方式可提高数据率，但对信道质量要求更高。',
    ],
    points: [
      'ASK 改变幅度、FSK 改变频率、PSK 改变相位，QAM 同时改变幅度与相位。',
      '每个符号有 M 种状态时，携带 log2(M) 个比特。',
      '数据率（比特率）= 波特率 × log2(M)。',
      '16QAM 每符号 4 比特，64QAM 每符号 6 比特。',
      '状态数越多数据率越高，但抗噪声能力越差、对信噪比要求越高。',
    ],
  },
  viz: 'array',
  vizData: {
    cells: [2, 4, 8, 16, 64],
    steps: [
      {
        text: '2ASK / 2PSK：只有 2 个状态，每符号携带 log2(2)=1 比特。',
        cells: [2],
        highlight: [0],
      },
      {
        text: '4PSK（QPSK）：4 个相位状态，每符号携带 log2(4)=2 比特。',
        cells: [2, 4],
        highlight: [1],
      },
      {
        text: '8PSK：8 个状态，每符号携带 log2(8)=3 比特。',
        cells: [2, 4, 8],
        highlight: [2],
      },
      {
        text: '16QAM：16 个星座点，每符号 4 比特；64QAM：每符号 6 比特。',
        cells: [2, 4, 8, 16, 64],
        highlight: [3, 4],
      },
      {
        text: '波特率 2400 的 16QAM：数据率 = 2400 × 4 = 9600 bit/s，状态越多数据率越高。',
        cells: [9600],
        highlight: [0],
      },
    ],
  },
  exercise: {
    kind: 'function',
    id: 'cn-modulation-01',
    title: '由符号状态数与波特率计算数据率',
    statement:
      '实现 solve(M, baud)。M 为调制方式中每个符号的状态数（星座点数，取 2 的整数次幂，如 2、4、8、16、64），baud 为波特率（每秒符号数）。每个符号携带 log2(M) 个比特，请返回数据传输速率（比特/秒）= baud * log2(M)，结果应为整数。',
    entry: 'solve',
    starter: STARTER,
    language: 'js',
    tests: [
      { name: '16QAM 2400 波特', args: [16, 2400], expected: 9600 },
      { name: '4PSK 1200 波特', args: [4, 1200], expected: 2400 },
      { name: '2ASK 9600 波特', args: [2, 9600], expected: 9600 },
      { name: '64QAM 1000 波特', args: [64, 1000], expected: 6000 },
      { name: '8PSK 4800 波特', args: [8, 4800], expected: 14400 },
      { name: '2FSK 2400 波特', args: [2, 2400], expected: 2400 },
      { name: '4QAM 2400 波特', args: [4, 2400], expected: 4800 },
      { name: '32QAM 800 波特', args: [32, 800], expected: 4000 },
    ],
    hints: [
      '每个符号携带的比特数 = log2(M)，JavaScript 中可用 Math.log2(M)。',
      '数据率 = 波特率 × 每符号比特数。',
      'M 是 2 的整数次幂，结果应为整数。',
    ],
  },
  quiz: [
    {
      id: 'cn-modulation-q1',
      stem: '16QAM 调制每个符号（码元）可以携带多少个比特？',
      options: ['2 个', '3 个', '4 个', '6 个'],
      answer: 2,
      explain: '16QAM 有 16 个星座点，每符号携带 log2(16)=4 个比特。',
      syllabusId: 'C-CN-02-07',
    },
    {
      id: 'cn-modulation-q2',
      stem: '若波特率为 2400 Baud，采用 8PSK 调制，则数据率为？',
      options: ['2400 bit/s', '4800 bit/s', '7200 bit/s', '19200 bit/s'],
      answer: 2,
      explain: '8PSK 每符号携带 log2(8)=3 个比特，数据率 = 2400 × 3 = 7200 bit/s。',
      syllabusId: 'C-CN-02-07',
    },
    {
      id: 'cn-modulation-q3',
      stem: '下列哪种调制方式同时改变了载波的幅度和相位？',
      options: ['ASK', 'FSK', 'PSK', 'QAM'],
      answer: 3,
      explain: 'QAM（正交调幅）同时利用幅度和相位变化，形成二维星座图，状态数多、频谱效率高。',
      syllabusId: 'C-CN-02-07',
    },
  ],
};