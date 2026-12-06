import type { UnitContent } from './types';

const STARTER = `// 按五层体系结构自顶向下封装，返回各层 PDU 的字节数：
// [应用层, 传输层, 网络层, 数据链路层, 物理层]。
// payload 为应用层数据字节数；tcpHeader/ipHeader 为传输层/网络层首部字节数；
// frameHeader 和 frameTrailer 为数据链路层帧首部和帧尾字节数。
// 物理层以比特计量，等于数据链路层字节数 * 8。
function solve(payload, tcpHeader, ipHeader, frameHeader, frameTrailer) {
  // TODO: 逐层累加首部并换算物理层比特数
  return [0, 0, 0, 0, 0];
}
`;

export const fiveLayerUnit: UnitContent = {
  id: 'cn-five-layer',
  title: '五层体系结构与逐层封装',
  course: '计算机网络',
  chapter: '计算机网络体系结构',
  level: 'basic',
  summary:
    '五层体系结构自下而上为物理层、数据链路层、网络层、传输层、应用层。发送方数据自上而下逐层加首部（链路层还加帧尾）形成各层 PDU，物理层以比特流传输；接收方自下而上逐层解封装。',
  syllabus: [
    {
      syllabusId: 'C-CN-01-08',
      text: '五层体系结构（物理、数据链路、网络、传输、应用）',
    },
  ],
  explain: {
    paragraphs: [
      '五层体系结构是教学与考试中常用的折中模型，自下而上依次为：物理层、数据链路层、网络层、传输层、应用层。它把 OSI 七层中的会话层和表示层并入应用层，同时保留 TCP/IP 四层模型的核心思想。',
      '每一层都有自己的协议数据单元（PDU）：应用层是报文，传输层 TCP 是报文段、UDP 是用户数据报，网络层是分组（数据报），数据链路层是帧，物理层是比特。层与层之间通过接口和服务访问点交互。',
      '发送数据时采用封装：应用数据交给传输层，传输层加上 TCP 或 UDP 首部；网络层再加上 IP 首部；数据链路层加上帧首部和帧尾（用于定界和差错检测）；物理层把帧转换为比特流发送。每一层只添加本层的控制信息，不关心其他层的内部实现。',
      '接收数据时采用解封装，顺序与封装相反：物理层把比特还原为帧，链路层检查并去掉帧首尾，网络层去掉 IP 首部，传输层去掉 TCP/UDP 首部，最后把应用数据交给应用程序。对等层之间逻辑上直接通信，实际数据要逐层穿过整个协议栈。',
      '与 OSI 七层的对应关系是：五层的应用层对应 OSI 的应用层、表示层、会话层；五层的传输层、网络层、数据链路层、物理层分别对应 OSI 的同名层。TCP/IP 四层的网络接口层则对应五层的数据链路层和物理层。',
    ],
    points: [
      '五层自下而上：物理层、数据链路层、网络层、传输层、应用层。',
      '各层 PDU：比特、帧、分组、报文段/用户数据报、报文。',
      '封装自上而下逐层加首部，链路层还加帧尾；解封装顺序相反。',
      '五层应用层对应 OSI 的应用层、表示层、会话层。',
      'TCP/IP 网络接口层对应五层的数据链路层与物理层。',
    ],
  },
  viz: 'array',
  vizData: {
    cells: [1, 2, 3, 4, 5],
    steps: [
      {
        text: '五层结构自下而上：1 物理层、2 数据链路层、3 网络层、4 传输层、5 应用层。',
        cells: [1, 2, 3, 4, 5],
        highlight: [],
      },
      {
        text: '应用层产生 HTTP 报文，交给传输层；传输层加上 TCP 首部形成报文段。',
        cells: [1, 2, 3, 4, 5],
        highlight: [4],
      },
      {
        text: '网络层加上 IP 首部形成分组，数据链路层再加上帧首部和帧尾形成帧。',
        cells: [1, 2, 3, 4, 5],
        highlight: [3, 2],
      },
      {
        text: '物理层把帧转换为比特流发送；接收方按相反顺序逐层解封装。',
        cells: [1, 2, 3, 4, 5],
        highlight: [0, 1],
      },
      {
        text: '每层只处理本层控制信息，对等层逻辑通信，实际数据逐层穿过协议栈。',
        cells: [1, 2, 3, 4, 5],
        highlight: [0, 1, 2, 3, 4],
      },
    ],
  },
  exercise: {
    kind: 'function',
    id: 'cn-five-layer-01',
    title: '计算五层封装后各层 PDU 的长度',
    statement:
      '实现 solve(payload, tcpHeader, ipHeader, frameHeader, frameTrailer)。payload 是应用层数据字节数，tcpHeader 和 ipHeader 分别是传输层、网络层首部字节数，frameHeader 和 frameTrailer 是数据链路层帧首部与帧尾字节数。按五层自顶向下封装，返回 [应用层字节数, 传输层字节数, 网络层字节数, 数据链路层字节数, 物理层比特数]。其中应用层等于 payload，传输层 = 应用层 + tcpHeader，网络层 = 传输层 + ipHeader，数据链路层 = 网络层 + frameHeader + frameTrailer，物理层 = 数据链路层 × 8。',
    entry: 'solve',
    starter: STARTER,
    language: 'js',
    tests: [
      {
        name: '典型 HTTP 请求逐层封装',
        args: [100, 20, 20, 14, 4],
        expected: [100, 120, 140, 158, 1264],
      },
      { name: '应用层无数据时仍然要加各层首部', args: [0, 20, 20, 14, 4], expected: [0, 20, 40, 58, 464] },
      { name: '各层首部都为 0 时长度保持不变', args: [1000, 0, 0, 0, 0], expected: [1000, 1000, 1000, 1000, 8000] },
      { name: '短数据也要计算帧首尾', args: [46, 20, 20, 14, 4], expected: [46, 66, 86, 104, 832] },
      { name: '最小首部单位', args: [1, 1, 1, 1, 1], expected: [1, 2, 3, 5, 40] },
      { name: '只有帧尾没有帧首部', args: [50, 10, 20, 0, 4], expected: [50, 60, 80, 84, 672] },
    ],
    hints: [
      '应用层 PDU 就是 payload 本身。',
      '传输层 = payload + tcpHeader；网络层 = 传输层 + ipHeader。',
      '数据链路层 = 网络层 + frameHeader + frameTrailer，别漏掉帧尾。',
      '物理层以比特为单位，等于链路层字节数乘以 8。',
    ],
  },
  quiz: [
    {
      id: 'cn-five-layer-q1',
      stem: '五层体系结构自下而上的正确顺序是？',
      options: [
        '物理层、数据链路层、网络层、传输层、应用层',
        '应用层、传输层、网络层、数据链路层、物理层',
        '物理层、网络层、数据链路层、传输层、应用层',
        '数据链路层、物理层、网络层、传输层、应用层',
      ],
      answer: 0,
      explain: '五层模型自下而上依次是物理层、数据链路层、网络层、传输层、应用层；自上而下则相反。',
      syllabusId: 'C-CN-01-08',
    },
    {
      id: 'cn-five-layer-q2',
      stem: 'TCP 在传输层形成的协议数据单元（PDU）通常称为？',
      options: ['帧', '分组', '报文段', '比特'],
      answer: 2,
      explain: '传输层 TCP 的 PDU 是报文段；UDP 的是用户数据报；网络层是分组，链路层是帧，物理层是比特。',
      syllabusId: 'C-CN-01-08',
    },
    {
      id: 'cn-five-layer-q3',
      stem: 'TCP/IP 四层模型中的网络接口层，对应五层体系结构的哪两层？',
      options: [
        '应用层和传输层',
        '网络层和传输层',
        '数据链路层和物理层',
        '传输层和网络层',
      ],
      answer: 2,
      explain: 'TCP/IP 的网络接口层把五层的数据链路层和物理层合并，负责与具体网络硬件的接入。',
      syllabusId: 'C-CN-01-08',
    },
  ],
};