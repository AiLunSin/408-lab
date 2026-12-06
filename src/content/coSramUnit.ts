import type { UnitContent } from './types';

const STARTER = `// items：若干存储器特性描述。返回每项属于「SRAM」「DRAM」还是「两者」。
// 未识别的描述返回「未知」。
function solve(items) {
  // TODO: 区分 SRAM 与 DRAM 的典型特性
  return '未知';
}
`;

export const coSramUnit: UnitContent = {
  id: 'co-sram',
  title: 'SRAM 与 DRAM 的特性对比',
  course: '计算机组成原理',
  chapter: '存储系统',
  level: 'basic',
  summary:
    'SRAM 用双稳态触发器存储信息，无需刷新、速度快但集成度低、成本高，用作 Cache；DRAM 用电容存储电荷，需定期刷新、集成度高、成本低，用作主存。',
  syllabus: [
    {
      syllabusId: 'C-CO-03-03',
      text: 'SRAM',
    },
  ],
  explain: {
    paragraphs: [
      'SRAM（Static Random Access Memory，静态随机存取存储器）用双稳态触发器来存储一位信息。只要不断电，触发器就能保持状态，因此 SRAM 不需要刷新，存取速度快。它的缺点是每个存储单元使用的晶体管多、集成度低、功耗较大、成本高，所以通常用来构成容量较小但速度要求高的 Cache。',
      'DRAM（Dynamic Random Access Memory，动态随机存取存储器）用电容上的电荷来存储信息。电容会漏电，电荷会逐渐消失，因此必须定期刷新；它的存取速度比 SRAM 慢，但每个存储单元结构简单、集成度高、成本低，适合构成大容量的主存。',
      '“静态”与“动态”的区别在于是否需要刷新，而不是断电后是否保存数据。SRAM 和 DRAM 都是易失性存储器，断电后信息都会丢失；两者也都支持随机存取，即存取时间与存储单元的物理位置无关。',
      '在 408 选择题中，常把两者的速度、集成度、功耗、刷新、成本和用途放在一起比较。记住关键映射：触发器、不需刷新、速度快、集成度低、成本高、用作 Cache 对应 SRAM；电容、需要刷新、速度慢、集成度高、成本低、用作主存对应 DRAM。',
    ],
    points: [
      'SRAM 用双稳态触发器存储，DRAM 用电容存储电荷。',
      'SRAM 不需刷新；DRAM 需要定期刷新。',
      'SRAM 速度快但集成度低、成本高，用作 Cache。',
      'DRAM 速度较慢但集成度高、成本低，用作主存。',
      '两者均为易失性存储器，断电后信息丢失。',
      '两者都支持随机存取，存取时间与物理位置无关。',
    ],
  },
  viz: 'array',
  vizData: {
    cells: [0, 1],
    steps: [
      {
        text: '0 表示 SRAM，1 表示 DRAM。',
        cells: [0, 1],
        highlight: [0, 1],
      },
      {
        text: 'SRAM 用触发器存储、不需刷新、速度快，用作 Cache。',
        cells: [0, 1],
        highlight: [0],
      },
      {
        text: 'DRAM 用电容存储、需要刷新、集成度高，用作主存。',
        cells: [0, 1],
        highlight: [1],
      },
      {
        text: '两者都是易失性、随机存取的存储器。',
        cells: [0, 1],
        highlight: [0, 1],
      },
    ],
  },
  exercise: {
    kind: 'function',
    id: 'co-sram-01',
    title: '归类存储器特性',
    statement:
      '实现 solve(items)。items 是若干存储器特性描述组成的数组，返回与输入等长的数组，给出每项所属类型：「SRAM」「DRAM」或「两者」；无法识别的返回「未知」。SRAM 特性：触发器存储、不需刷新、速度快、集成度低、成本高、功耗高、用作Cache。DRAM 特性：电容存储、需要刷新、速度慢、集成度高、成本低、功耗低、用作主存。两者共有：随机存取、易失性。',
    entry: 'solve',
    starter: STARTER,
    language: 'js',
    tests: [
      {
        name: '触发器、刷新、集成度',
        args: [['触发器存储', '需要刷新', '集成度高']],
        expected: ['SRAM', 'DRAM', 'DRAM'],
      },
      {
        name: '速度与用途',
        args: [['速度快', '用作Cache', '用作主存']],
        expected: ['SRAM', 'SRAM', 'DRAM'],
      },
      {
        name: '随机存取与易失性属于两者',
        args: [['随机存取', '易失性']],
        expected: ['两者', '两者'],
      },
      {
        name: '不需刷新、电容存储、功耗低',
        args: [['不需刷新', '电容存储', '功耗低']],
        expected: ['SRAM', 'DRAM', 'DRAM'],
      },
      {
        name: '成本高低与触发器',
        args: [['成本高', '成本低', '触发器存储']],
        expected: ['SRAM', 'DRAM', 'SRAM'],
      },
      {
        name: '空数组',
        args: [[]],
        expected: [],
      },
      {
        name: '速度慢、集成度低、随机存取',
        args: [['速度慢', '集成度低', '随机存取']],
        expected: ['DRAM', 'SRAM', '两者'],
      },
      {
        name: '主存与 Cache 用途',
        args: [['用作主存', '用作Cache']],
        expected: ['DRAM', 'SRAM'],
      },
    ],
    hints: [
      '准备三个集合：SRAM 特性、DRAM 特性、两者共有特性。',
      '按「SRAM → DRAM → 两者 → 未知」的顺序依次判断。',
      '用 map 保证输出与输入等长、顺序一致。',
    ],
  },
  quiz: [
    {
      id: 'co-sram-q1',
      stem: 'SRAM 不需要刷新的根本原因是？',
      options: [
        '它使用电容存储电荷',
        '它使用双稳态触发器存储信息',
        '它是只读存储器',
        '它断电后信息不会丢失',
      ],
      answer: 1,
      explain: 'SRAM 用双稳态触发器存储信息，只要不断电状态就能保持，因此无需刷新。',
      syllabusId: 'C-CO-03-03',
    },
    {
      id: 'co-sram-q2',
      stem: '与 DRAM 相比，SRAM 的典型特点是？',
      options: [
        '集成度高、成本低',
        '需要定期刷新',
        '速度快、集成度低、成本高',
        '只能顺序存取',
      ],
      answer: 2,
      explain: 'SRAM 速度快，但单元结构复杂、集成度低、成本高，通常用于 Cache。',
      syllabusId: 'C-CO-03-03',
    },
    {
      id: 'co-sram-q3',
      stem: '下列关于 SRAM 和 DRAM 的说法，正确的是？',
      options: [
        'SRAM 需要刷新，DRAM 不需要刷新',
        'SRAM 和 DRAM 都是易失性存储器',
        'SRAM 主要用作主存，DRAM 主要用作 Cache',
        'SRAM 只能随机存取，DRAM 只能顺序存取',
      ],
      answer: 1,
      explain: 'SRAM 与 DRAM 断电后信息都会丢失，均为易失性存储器；SRAM 不需刷新并用作 Cache，DRAM 需刷新并用作主存。',
      syllabusId: 'C-CO-03-03',
    },
  ],
};