import type { UnitContent } from './types';

const STARTER = `// 物理层四大特性归类：
//   0 = 机械特性  1 = 电气特性  2 = 功能特性  3 = 过程特性
// solve(items)：items 为特性特征标识数组，返回同长度编号数组。
function solve(items) {
  // TODO: 按特征标识归类为 0~3
  return items.map(() => -1);
}
`;

export const cnPhysLayerFeatureUnit: UnitContent = {
  id: 'cn-phys-layer-feature',
  title: '物理层的基本概念与四大特性（机械 / 电气 / 功能 / 过程）',
  course: '计算机网络',
  chapter: '物理层',
  level: 'basic',
  summary:
    '物理层的任务是透明地传输比特流，并为建立、维持和释放物理连接提供条件。物理层规程（协议）规定接口的四大特性：机械特性规定接口所用接线器的形状、尺寸、引脚数目与排列；电气特性规定接口电缆上信号的电压范围、阻抗、传输速率与信号电平；功能特性规定各条信号线的用途及某条线上电平所表示的含义；过程特性（规程特性）规定各信号线出现事件的顺序与时序关系，如握手与应答过程。',
  syllabus: [
    {
      syllabusId: 'C-CN-02-01',
      text: '物理层的基本概念与四大特性（机械 / 电气 / 功能 / 过程）',
    },
  ],
  explain: {
    paragraphs: [
      '物理层位于 OSI 参考模型的最底层，其任务是实现相邻结点之间比特流的透明传输，并为建立、维持和释放物理连接提供机械、电气、功能和过程上的条件。',
      '物理层协议（又称物理层规程）常围绕接口的四大特性来规定，它们回答了“接口长什么样、用什么电平、每根线干什么、动作按什么顺序”四个问题。',
      '机械特性：规定接口所用接线器的形状、尺寸、引脚数目与排列方式、固定与锁定装置等，解决“如何插接”的物理形状问题。',
      '电气特性：规定接口电缆上各条线的电压范围、阻抗匹配、传输速率与信号电平，如用多少伏表示 1 和 0，解决“用什么电信号”的问题。',
      '功能特性：规定接口各条信号线的用途，即某条线上出现的某电平表示何种含义（如数据线、控制线、地线），解决“每根线做什么”。',
      '过程特性（规程特性）：规定各条信号线出现事件的顺序与时序关系，即在建立、维护和拆除物理连接时各信号线的动作先后，如握手与应答的先后过程，解决“动作按什么顺序”。',
    ],
    points: [
      '物理层透明传输比特流，协议由接口四大特性规定。',
      '机械特性：接线器形状、尺寸、引脚数目与排列。',
      '电气特性：电压范围、阻抗、传输速率、信号电平。',
      '功能特性：各信号线的用途与电平含义。',
      '过程特性：信号线事件出现的顺序与时序（握手、应答）。',
    ],
  },
  viz: 'array',
  vizData: {
    cells: [0, 1, 2, 3],
    steps: [
      {
        text: '四大特性依次记 0~3：机械、电气、功能、过程。',
        cells: [0, 1, 2, 3],
        highlight: [0, 1, 2, 3],
      },
      {
        text: '接口形状、尺寸、引脚数目与排列 → 机械特性，记 0。',
        cells: [0, 1, 2, 3],
        highlight: [0],
      },
      {
        text: '电压范围、阻抗、传输速率、信号电平 → 电气特性，记 1。',
        cells: [0, 1, 2, 3],
        highlight: [1],
      },
      {
        text: '各线用途与电平含义 → 功能特性(2)；事件顺序与时序 → 过程特性(3)。',
        cells: [0, 1, 2, 3],
        highlight: [2, 3],
      },
    ],
  },
  exercise: {
    kind: 'function',
    id: 'cn-phys-layer-feature-01',
    title: '物理层四大特性归类',
    statement:
      '实现 solve(items)。items 是特性特征标识数组，请返回同长度编号数组：' +
      '0 = 机械特性，1 = 电气特性，2 = 功能特性，3 = 过程特性。' +
      '机械特性标识：connector_shape、pin_count、pin_layout、plug_size。' +
      '电气特性标识：voltage_range、impedance、transmission_rate、signal_level。' +
      '功能特性标识：pin_function、line_use、signal_meaning、which_line。' +
      '过程特性标识：timing、event_order、handshake_order、response_process。' +
      "例如 solve(['connector_shape','voltage_range']) 返回 [0,1]。",
    entry: 'solve',
    starter: STARTER,
    language: 'js',
    tests: [
      { name: '形状与电压', args: [['connector_shape', 'voltage_range']], expected: [0, 1] },
      { name: '引脚功能与时序', args: [['pin_function', 'timing']], expected: [2, 3] },
      { name: '引脚数与阻抗', args: [['pin_count', 'impedance']], expected: [0, 1] },
      { name: '线路用途与事件顺序', args: [['line_use', 'event_order']], expected: [2, 3] },
      { name: '插头尺寸与信号电平', args: [['plug_size', 'signal_level']], expected: [0, 1] },
      { name: '信号含义与握手顺序', args: [['signal_meaning', 'handshake_order']], expected: [2, 3] },
      { name: '引脚排列与传输速率', args: [['pin_layout', 'transmission_rate']], expected: [0, 1] },
      {
        name: '四特性混合',
        args: [['connector_shape', 'voltage_range', 'pin_function', 'timing']],
        expected: [0, 1, 2, 3],
      },
      {
        name: '四项交替',
        args: [['pin_count', 'impedance', 'which_line', 'response_process']],
        expected: [0, 1, 2, 3],
      },
    ],
    hints: [
      '涉及“形状、尺寸、引脚数目与排列”的归机械特性 0。',
      '涉及“电压、阻抗、速率、电平”的归电气特性 1。',
      '涉及“线的作用与含义”归功能特性 2；涉及“顺序与时序”归过程特性 3。',
    ],
  },
  quiz: [
    {
      id: 'cn-phys-layer-feature-q1',
      stem: '物理层协议中规定接口所用接线器的形状、尺寸、引脚数目和排列，属于？',
      options: ['机械特性', '电气特性', '功能特性', '过程特性'],
      answer: 0,
      explain: '机械特性规定接口接线器的形状、尺寸、引脚数目与排列、锁定装置等物理几何特征。',
      syllabusId: 'C-CN-02-01',
    },
    {
      id: 'cn-phys-layer-feature-q2',
      stem: '规定接口电缆上电压范围、阻抗、传输速率等，属于？',
      options: ['机械特性', '电气特性', '功能特性', '过程特性'],
      answer: 1,
      explain: '电气特性规定接口电路上信号的电压范围、阻抗匹配、传输速率与信号电平。',
      syllabusId: 'C-CN-02-01',
    },
    {
      id: 'cn-phys-layer-feature-q3',
      stem: '规定各条信号线的用途及某条线上出现的电平表示何种含义，属于？',
      options: ['机械特性', '电气特性', '功能特性', '过程特性'],
      answer: 2,
      explain: '功能特性规定接口各信号线的用途以及某条线上电平所表示的含义，回答“每根线做什么”。',
      syllabusId: 'C-CN-02-01',
    },
  ],
};