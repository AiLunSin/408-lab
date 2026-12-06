import type { UnitContent } from './types';

const STARTER = `// 码元速率（波特率）与比特率的换算：R_bit = R_baud × log2(M)。
// 参数：M 为每个码元可取的离散状态数（M 为 2 的整数次幂，M >= 2）；
//       baud 为码元速率（Baud，即每秒码元数）。
// 返回 [bitsPerSymbol, bitRate]：
//   bitsPerSymbol = log2(M)；
//   bitRate 为比特率（bit/s）。
function solve(M, baud) {
  // TODO: 先求每个码元承载的比特数，再乘波特率
  return [0, 0];
}
`;

export const baudBitrateUnit: UnitContent = {
  id: 'cn-baud-bitrate',
  title: '码元速率、波特率与比特率',
  course: '计算机网络',
  chapter: '物理层',
  level: 'advanced',
  summary:
    '码元速率（波特率）是每秒传输的码元个数；比特率是每秒传输的比特数。一个码元可携带 log₂M 个比特，因此 R_bit = R_baud × log₂M。',
  syllabus: [
    {
      syllabusId: 'C-CN-02-03',
      text: '码元、波特率（码元速率）与比特率及其换算',
    },
  ],
  explain: {
    paragraphs: [
      '码元是数字通信中承载信息的基本波形单位。码元速率（又称波特率、调制速率）表示每秒传输的码元个数，单位是 Baud（波特）。比特率表示每秒传输的二进制位数，单位是 bit/s。两者描述的是不同层面的速率。',
      '若一个码元有 M 种离散状态，则每个码元可携带 log₂M 个比特。因此比特率 R_bit = R_baud × log₂M。例如 M=4 时每个码元携带 2 bit，波特率 2000 Baud 对应比特率 4000 bit/s；M=16 时每个码元携带 4 bit。',
      '在无噪声低通信道下，奈奎斯特定理给出码元速率上限 2W Baud（W 为带宽），此时最高比特率 = 2W × log₂M。这也是“奈奎斯特准则”与“香农定理”的衔接点：奈奎斯特限制码元速率，香农限制有噪声信道的极限信息速率。',
      '注意波特率与比特率只有在二进制（M=2）时才数值相等。采用多进制调制可以在不提高波特率的情况下提高比特率，但会降低抗噪声能力，需要更高的信噪比。',
      '易错点：把“波特率”直接当成“比特率”；把 log₂M 写成 log₁₀M；忘记 M 必须是 2 的幂（如 4、8、16、32）；在给定带宽求比特率时把 2W 与 W 混用。',
    ],
    points: [
      '波特率：每秒码元数，单位 Baud；比特率：每秒比特数，单位 bit/s。',
      '每个码元携带 log₂M 比特，R_bit = R_baud×log₂M。',
      'M=2 时两者数值相等；多进制时比特率高于波特率。',
      '无噪声低通信道：码元速率上限 2W Baud。',
    ],
  },
  viz: 'array',
  vizData: {
    cells: [16, 4, 2400, 9600],
    steps: [
      { text: '码元状态数 M=16，则每个码元可表示 log₂16=4 bit。', cells: [16, 4, 0, 0], highlight: [0, 1] },
      { text: '波特率 2400 Baud，表示每秒发送 2400 个码元。', cells: [16, 4, 2400, 0], highlight: [2] },
      { text: '比特率 = 2400×4 = 9600 bit/s。', cells: [16, 4, 2400, 9600], highlight: [1, 2, 3] },
      { text: '若 M=4，则每个码元 2 bit，同样 2400 Baud 对应 4800 bit/s。', cells: [4, 2, 2400, 4800], highlight: [0, 1, 3] },
    ],
  },
  exercise: {
    kind: 'function',
    id: 'cn-baud-bitrate-01',
    title: '实现波特率与比特率换算',
    statement:
      '实现 solve(M, baud)：M 为每个码元的离散状态数（2 的整数次幂，M>=2），baud 为码元速率。返回 [bitsPerSymbol, bitRate]，其中 bitsPerSymbol=log₂M，bitRate=baud×log₂M。',
    entry: 'solve',
    starter: STARTER,
    language: 'js',
    tests: [
      { name: '二进制、2000 Baud', args: [2, 2000], expected: [1, 2000] },
      { name: '四进制、2000 Baud', args: [4, 2000], expected: [2, 4000] },
      { name: '八进制、2400 Baud', args: [8, 2400], expected: [3, 7200] },
      { name: '十六进制、2400 Baud', args: [16, 2400], expected: [4, 9600] },
      { name: '32 状态、1000 Baud', args: [32, 1000], expected: [5, 5000] },
      { name: '零波特率', args: [2, 0], expected: [1, 0] },
      { name: '四进制、1200 Baud', args: [4, 1200], expected: [2, 2400] },
    ],
    hints: [
      '每个码元的比特数 = Math.log2(M)。',
      '比特率 = baud * bitsPerSymbol。',
      'M 是状态数，不是比特数；例如 M=16 对应 4 bit。',
      '返回两个元素的数组 [bitsPerSymbol, bitRate]。',
    ],
  },
  quiz: [
    {
      id: 'q1',
      stem: '波特率为 2400 Baud、每个码元有 4 种状态时，比特率为？',
      options: ['2400 bit/s', '4800 bit/s', '9600 bit/s', '600 bit/s'],
      answer: 1,
      explain: '每个码元携带 log₂4=2 bit，比特率 = 2400×2 = 4800 bit/s。',
      syllabusId: 'C-CN-02-03',
    },
    {
      id: 'q2',
      stem: '每个码元有 16 种离散状态时，一个码元可携带多少比特？',
      options: ['2 bit', '3 bit', '4 bit', '16 bit'],
      answer: 2,
      explain: '16=2⁴，因此每个码元可表示 4 个比特。',
      syllabusId: 'C-CN-02-03',
    },
    {
      id: 'q3',
      stem: '关于波特率与比特率，下列说法正确的是？',
      options: [
        '两者在任何调制方式下都相等',
        '波特率描述码元速率，比特率描述比特速率',
        '比特率一定小于波特率',
        '波特率的单位是 bit/s',
      ],
      answer: 1,
      explain: '波特率是每秒码元数，比特率是每秒比特数；仅 M=2 时两者数值相等。',
      syllabusId: 'C-CN-02-03',
    },
  ],
};