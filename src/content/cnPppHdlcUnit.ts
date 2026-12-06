import type { UnitContent } from './types';

const STARTER = `// PPP 与 HDLC 的透明传输：
// protocol === 'hdlc' 时 data 是 '0'/'1' 字符串，做零比特填充（连续 5 个 1 后插 0）；
// protocol === 'ppp'  时 data 是字节值数组，做字节填充（0x7E→0x7D 0x5E，0x7D→0x7D 0x5D）；
// 其他 protocol 返回空数组。
function solve(protocol, data) {
  // TODO: 按协议分别实现零比特填充与字节填充
  return [];
}
`;

export const cnPppHdlcUnit: UnitContent = {
  id: 'cn-ppp-hdlc',
  title: 'PPP 与 HDLC：两种点对点数据链路协议',
  course: '计算机网络',
  chapter: '数据链路层',
  level: 'advanced',
  summary:
    'PPP 是面向字节的点对点协议，帧标志为 0x7E，采用字节填充（转义符 0x7D，转义后与 0x20 异或），提供差错检测但默认不纠错、不重传、无序号，常用于拨号与 PPPoE 接入。HDLC 是面向比特的协议，帧标志为 01111110，采用零比特填充，具有序号与确认机制，支持可靠传输。',
  syllabus: [
    {
      syllabusId: 'C-CN-03-20',
      text: 'PPP 协议与 HDLC 协议',
    },
  ],
  explain: {
    paragraphs: [
      'PPP（Point-to-Point Protocol）是点对点链路上广泛使用的数据链路层协议，常用于拨号上网、PPPoE 宽带接入等场景。PPP 是面向字节的协议，帧以标志字段 0x7E 开始和结束，帧中还包含地址字段 0xFF、控制字段 0x03、协议字段、信息字段和帧检验序列 FCS。',
      'PPP 的透明传输使用字节填充：当信息字段中出现与标志 0x7E 相同的字节时，发送方先发送转义字节 0x7D，再把该字节与 0x20 异或后发送，得到 0x7D 0x5E；若信息中出现转义字节本身 0x7D，则发送 0x7D 0x5D。接收方遇到 0x7D 就删除它，并把下一个字节与 0x20 异或还原。',
      'PPP 提供差错检测（FCS，通常用 CRC），但默认不提供纠错和序号，也不保证可靠交付；它把可靠性交给上层协议（如 TCP）。PPP 还包含链路控制协议 LCP 用于建立、配置和测试链路，以及一组网络控制协议 NCP 用于配置不同网络层协议。PPP 只支持点对点链路，不支持多点共享。',
      'HDLC（High-level Data Link Control）是面向比特的协议，用固定比特模式 01111110 作为帧标志。为保证透明传输，HDLC 采用零比特填充：数据中每出现连续 5 个 1 就插入一个 0，接收方再删除。HDLC 具有序号和确认机制，可进行可靠传输，支持信息帧（I）、监督帧（S）和无编号帧（U）三类帧。',
      'HDLC 的站类型包括主站、从站和复合站：主站负责发起链路控制，从站响应，复合站兼具两者能力。408 常考 PPP 与 HDLC 的对比：PPP 面向字节、字节填充、无纠错无序号、点对点；HDLC 面向比特、零比特填充、有序号与确认、可靠性更高。看到 0x7D 转义想到 PPP，看到连续 5 个 1 插 0 想到 HDLC。',
    ],
    points: [
      'PPP 面向字节，帧标志 0x7E，采用字节填充，转义字节 0x7D。',
      'PPP 字节填充：0x7E→0x7D 0x5E，0x7D→0x7D 0x5D。',
      'PPP 默认不纠错、不重传、无序号，可靠性交给上层；仅支持点对点。',
      'HDLC 面向比特，帧标志 01111110，采用零比特填充。',
      'HDLC 有序号与确认机制，支持 I/S/U 三类帧，可靠性高于 PPP。',
    ],
  },
  viz: 'array',
  vizData: {
    cells: [126],
    steps: [
      {
        text: 'PPP 信息字段中出现字节 0x7E（126），与帧标志相同，必须转义。',
        cells: [126],
        highlight: [0],
      },
      {
        text: '先发送转义字节 0x7D（125）。',
        cells: [125],
        highlight: [0],
      },
      {
        text: '把 0x7E 与 0x20 异或得到 0x5E（94），发送 0x7D 0x5E。',
        cells: [125, 94],
        highlight: [0, 1],
      },
      {
        text: 'HDLC 则按比特处理：数据 111110 中连续 5 个 1 后插入一个 0。',
        cells: [1, 1, 1, 1, 1, 0],
        highlight: [0, 1, 2, 3, 4],
      },
      {
        text: '填充结果为 1111100，接收方按规则删除填充位还原。',
        cells: [1, 1, 1, 1, 1, 0, 0],
        highlight: [5],
      },
    ],
  },
  exercise: {
    kind: 'function',
    id: 'cn-ppp-hdlc-01',
    title: '实现 PPP 字节填充与 HDLC 零比特填充',
    statement:
      "实现 solve(protocol, data)。当 protocol === 'hdlc' 时，data 是只含字符 '0'/'1' 的字符串，请做零比特填充：扫描到连续 5 个 1 后立即插入一个 '0'（插入的 0 不参与后续连续计数），返回填充后的字符串。" +
      "当 protocol === 'ppp' 时，data 是字节值数组（0~255），请做字节填充并返回新数组：0x7E 替换为 [0x7D,0x5E]，0x7D 替换为 [0x7D,0x5D]，其余字节原样保留。" +
      "其他 protocol 返回 []。例如 solve('hdlc','11111') 返回 '111110'；solve('ppp',[126]) 返回 [125,94]。",
    entry: 'solve',
    starter: STARTER,
    language: 'js',
    tests: [
      { name: 'HDLC 不足 5 个 1 不填充', args: ['hdlc', '11110'], expected: '11110' },
      { name: 'HDLC 连续 5 个 1 后插入 0', args: ['hdlc', '11111'], expected: '111110' },
      { name: 'HDLC 插入后计数重新开始', args: ['hdlc', '1111110'], expected: '11111010' },
      { name: 'HDLC 两段连续 1 分别填充', args: ['hdlc', '11111011111'], expected: '1111100111110' },
      { name: 'PPP 标志字节 0x7E 转义', args: ['ppp', [126]], expected: [125, 94] },
      { name: 'PPP 转义字节 0x7D 自身转义', args: ['ppp', [125]], expected: [125, 93] },
      { name: 'PPP 普通字节保持不变', args: ['ppp', [1, 2, 3]], expected: [1, 2, 3] },
      { name: 'PPP 混合字节按序填充', args: ['ppp', [126, 125, 65]], expected: [125, 94, 125, 93, 65] },
    ],
    hints: [
      "hd = 'hdlc' 分支逐个字符追加到输出字符串，用 count 记录当前连续 1 的个数。",
      "每追加一个 '1' 后 count 加 1，达到 5 时向输出追加 '0' 并令 count=0（这个填充 0 不计入连续 1）。",
      "ppp 分支遍历字节数组，遇到 126 推入 125 和 94，遇到 125 推入 125 和 93，否则推入原字节。",
    ],
  },
  quiz: [
    {
      id: 'cn-ppp-hdlc-q1',
      stem: 'PPP 采用的透明传输方式与帧标志分别是？',
      options: [
        '零比特填充，标志 01111110',
        '字节填充，标志 0x7E',
        '字符计数，标志 0xFF',
        '违规编码，标志 0x03',
      ],
      answer: 1,
      explain: 'PPP 面向字节，帧标志为 0x7E，使用字节填充（转义字节 0x7D）。零比特填充是 HDLC 的透明传输方式。',
      syllabusId: 'C-CN-03-20',
    },
    {
      id: 'cn-ppp-hdlc-q2',
      stem: '关于 PPP 与 HDLC 的可靠性，下列说法正确的是？',
      options: [
        'PPP 默认提供纠错与重传，HDLC 不提供',
        'PPP 默认不纠错、不重传、无序号；HDLC 具有序号和确认机制',
        '两者都提供序号与确认机制',
        '两者都不做差错检测',
      ],
      answer: 1,
      explain: 'PPP 只做差错检测，默认不纠错、不重传、无序号；HDLC 具有序号与确认机制，可靠性更高。',
      syllabusId: 'C-CN-03-20',
    },
    {
      id: 'cn-ppp-hdlc-q3',
      stem: 'PPP 信息字段中出现字节 0x7E 时，字节填充后的结果是？',
      options: ['0x7E 0x7E', '0x7D 0x5E', '0x7D 0x5D', '0x7E 0x20'],
      answer: 1,
      explain: 'PPP 先发送转义字节 0x7D，再把 0x7E 与 0x20 异或得到 0x5E，因此填充为 0x7D 0x5E。',
      syllabusId: 'C-CN-03-20',
    },
  ],
};