import type { UnitContent } from './types';

const STARTER = `// 网络体系结构中：
// - 协议（protocol）是同一层次对等实体之间通信的规则，包括语法、语义、同步三要素；
// - 服务（service）是下层通过层间接口向上层提供的功能，是垂直方向的；
// - SAP（服务访问点）是相邻两层实体进行交互的逻辑接口，例如传输层的端口。
// solve(items)：items 是概念实例标识数组，返回同长度分类数组：
//   0 = 协议（protocol），1 = 服务（service），2 = SAP（服务访问点）。
// 题目只会给出下面列出的标识。
function solve(items) {
  // TODO: 按 协议 / 服务 / SAP 分类
  return [-1];
}
`;

export const cnServiceSapUnit: UnitContent = {
  id: 'cn-service-sap',
  title: '实体、协议、服务与服务访问点 SAP',
  course: '计算机网络',
  chapter: '计算机网络体系结构',
  level: 'advanced',
  summary:
    '协议是同一层次对等实体之间进行通信的规则，由语法、语义、同步三要素组成；服务是下层通过层间接口向上层提供的功能，是垂直方向的；服务访问点 SAP 是相邻两层实体交互的逻辑接口，传输层的 SAP 就是端口。协议对上级透明，上层只能看到服务。',
  syllabus: [
    {
      syllabusId: 'C-CN-01-10',
      text: '实体、协议、服务、服务访问点 SAP 的关系',
    },
  ],
  explain: {
    paragraphs: [
      '实体（entity）是任何可以发送或接收信息的硬件或软件进程。在同一层次中，能够进行通信的活动元素称为对等实体（peer entity）。网络体系结构把通信功能划分到若干层，每一层都有自己的实体，层与层之间通过接口交互。',
      '协议（protocol）是为网络中数据交换而建立的规则、标准或约定。它只在同一层次的对等实体之间使用，是“水平方向”的。协议由三要素组成：语法，规定数据与控制信息的结构或格式；语义，规定需要发出何种控制信息、完成何种动作以及做出何种应答；同步（时序），规定事件实现的顺序。',
      '服务（service）是下层通过层间接口向上层提供的功能，是“垂直方向”的。上层使用下层提供的服务，但不需要知道该服务如何实现。服务分为面向连接服务与无连接服务；服务原语是上层使用下层服务时交换的命令，如请求、指示、响应、证实。',
      '服务访问点（Service Access Point，SAP）是同一系统中相邻两层的实体进行交互的地方，是一个逻辑接口。每一层都可以有多个 SAP：传输层的 SAP 就是端口号，网络层的 SAP 可以理解为 IP 地址，数据链路层的 SAP 是帧的类型字段或 LLC 地址。',
      '关键区分：协议是对等层之间的规则，对上层透明；服务是相邻层之间的功能提供；SAP 是相邻层交互的逻辑接口。上层只能看见服务，看不见协议，更看不见下层内部实现。考试中常把“服务”和“协议”的方向说反，需要牢记“协议水平、服务垂直”。',
    ],
    points: [
      '实体是层中的活动元素，同层通信双方称为对等实体。',
      '协议是水平方向的：同层对等实体之间的规则，三要素为语法、语义、同步。',
      '服务是垂直方向的：下层通过层间接口提供给上层的功能。',
      'SAP 是相邻两层实体交互的逻辑接口，传输层 SAP 即端口。',
      '协议对上层透明，上层只能使用服务而不能直接使用协议。',
    ],
  },
  viz: 'array',
  vizData: {
    cells: [0, 1, 2],
    steps: [
      {
        text: '给定三个实例：语法规则、文件传输功能、传输层端口，需要判断各自属于协议 / 服务 / SAP。',
        cells: [],
        highlight: [],
      },
      {
        text: '语法规则是同层对等实体通信的约定，属于协议，记 0。',
        cells: [0],
        highlight: [0],
      },
      {
        text: '文件传输功能是下层提供给上层的功能，属于服务，记 1。',
        cells: [0, 1],
        highlight: [1],
      },
      {
        text: '传输层端口是相邻层交互的逻辑接口，属于 SAP，记 2。',
        cells: [0, 1, 2],
        highlight: [2],
      },
      {
        text: '结果 [0,1,2]：协议水平、服务垂直、SAP 是接口。',
        cells: [0, 1, 2],
        highlight: [0, 1, 2],
      },
    ],
  },
  exercise: {
    kind: 'function',
    id: 'cn-service-sap-01',
    title: '区分协议、服务与服务访问点',
    statement:
      '实现 solve(items)。items 是由概念实例标识组成的字符串数组，请逐项判断它属于哪一类，' +
      '返回同长度数组：0 表示协议（protocol），1 表示服务（service），2 表示 SAP（服务访问点）。' +
      '协议标识：syntax_rule（语法规则）、semantic_rule（语义规则）、timing_rule（同步/时序规则）、' +
      'error_control_rule（差错控制规则）、frame_format_agreement（帧格式约定）。' +
      '服务标识：file_transfer_function（文件传输功能）、reliable_delivery（可靠传输服务）、' +
      'connection_setup（连接建立服务）、mail_service（邮件服务）、directory_service（目录服务）。' +
      'SAP 标识：transport_port（传输层端口）、socket_address（套接字地址）、layer_interface（相邻层逻辑接口）。' +
      "例如 solve(['syntax_rule','transport_port']) 返回 [0,2]。",
    entry: 'solve',
    starter: STARTER,
    language: 'js',
    tests: [
      { name: '语法规则与传输层端口', args: [['syntax_rule', 'transport_port']], expected: [0, 2] },
      { name: '文件传输功能是服务', args: [['file_transfer_function']], expected: [1] },
      { name: '语义与同步都是协议', args: [['semantic_rule', 'timing_rule']], expected: [0, 0] },
      { name: '两种 SAP', args: [['transport_port', 'socket_address']], expected: [2, 2] },
      { name: '可靠传输与连接建立', args: [['reliable_delivery', 'connection_setup']], expected: [1, 1] },
      { name: '差错控制与帧格式约定', args: [['error_control_rule', 'frame_format_agreement']], expected: [0, 0] },
      { name: '邮件与目录服务', args: [['mail_service', 'directory_service']], expected: [1, 1] },
      { name: '相邻层逻辑接口是 SAP', args: [['layer_interface']], expected: [2] },
      {
        name: '三类混合',
        args: [['syntax_rule', 'reliable_delivery', 'transport_port', 'semantic_rule', 'mail_service', 'socket_address']],
        expected: [0, 1, 2, 0, 1, 2],
      },
    ],
    hints: [
      '协议标识与语法、语义、时序、差错控制、帧格式相关。',
      '服务标识描述的是下层提供给上层的功能，如传输、连接、目录、邮件。',
      '端口、套接字地址、层间接口都是 SAP；用三个 Set 分类最清楚。',
    ],
  },
  quiz: [
    {
      id: 'cn-service-sap-q1',
      stem: '协议的三要素是指？',
      options: ['语法、语义、同步', '实体、服务、接口', '请求、指示、响应', '分层、封装、复用'],
      answer: 0,
      explain: '协议由语法（数据与控制信息格式）、语义（动作与应答含义）和同步/时序（事件顺序）三要素组成。',
      syllabusId: 'C-CN-01-10',
    },
    {
      id: 'cn-service-sap-q2',
      stem: '关于协议与服务的区别，正确的是？',
      options: [
        '协议是垂直方向相邻层之间的，服务是水平方向同层之间的',
        '协议是水平方向同层对等实体之间的，服务是垂直方向下层向上层提供的',
        '协议和服务都是同层对等实体之间的约定',
        '服务和协议都直接对上层用户可见',
      ],
      answer: 1,
      explain: '协议是水平方向、同层对等实体之间的通信规则；服务是垂直方向、下层通过层间接口向上层提供的功能。',
      syllabusId: 'C-CN-01-10',
    },
    {
      id: 'cn-service-sap-q3',
      stem: '传输层的服务访问点 SAP 通常对应？',
      options: ['IP 地址', 'MAC 地址', '端口号', '帧类型字段'],
      answer: 2,
      explain: '传输层的 SAP 是端口号；网络层的 SAP 可理解为 IP 地址，数据链路层的 SAP 是帧类型或 LLC 地址。',
      syllabusId: 'C-CN-01-10',
    },
  ],
};