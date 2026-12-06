import type { UnitContent } from './types';

const STARTER = `// 数据通信方式归类：
//   0 = 单工（只能单向传输）
//   1 = 半双工（双向交替，不能同时）
//   2 = 全双工（双向同时传输）
// solve(items)：items 为通信方式特征标识数组，返回同长度类别编号数组。
function solve(items) {
  // TODO: 按特征标识归类为 0/1/2
  return items.map(() => -1);
}
`;

export const cnCommModeUnit: UnitContent = {
  id: 'cn-comm-mode',
  title: '数据通信系统模型与通信方式',
  course: '计算机网络',
  chapter: '物理层',
  level: 'basic',
  summary:
    '数据通信系统由信源、信道、信宿和噪声组成：信源产生数据，发送器将数据转换为信号，经信道传输（叠加噪声），再由接收器还原为数据送给信宿。按数据在信道上的传输方向，通信方式分为单工、半双工和全双工：单工只能单向传输；半双工可双向但交替进行；全双工可双向同时传输。',
  syllabus: [
    {
      syllabusId: 'C-CN-02-02',
      text: '数据通信系统模型（信源、信道、信宿、噪声）',
    },
  ],
  explain: {
    paragraphs: [
      '一个数据通信系统可划分为三大部分：源系统（发送端）、传输系统（信道）和目的系统（接收端）。源系统包括信源和发送器，信源产生要传输的数据，发送器把数据转换成适合在信道上传输的信号。',
      '传输系统即信道，信号在信道中传输时会叠加噪声干扰。目的系统包括接收器和信宿，接收器把收到的信号还原为数据，信宿则是数据的最终接收者。噪声是信道中除有用信号外的所有干扰信号。',
      '按数据在信道上的传输方向，通信方式分为三类。单工通信：只能沿一个方向传输，一方固定发送、另一方固定接收，如广播、电视、键盘向主机输入。',
      '半双工通信：双方都能发送和接收，但不能同时进行，必须交替切换方向，如对讲机、集线器共享链路。全双工通信：双方可以同时发送和接收，如电话通话。',
      '区分三种通信方式的关键在于“能否双向”和“能否同时”：单向为单工，双向但交替为半双工，双向且同时为全双工。',
    ],
    points: [
      '数据通信系统模型：信源—发送器—信道（含噪声）—接收器—信宿。',
      '信源产生数据，发送器把数据转为信号，接收器把信号还原为数据。',
      '单工：单向传输，如广播、电视、键盘输入。',
      '半双工：双向交替、不能同时，如对讲机。',
      '全双工：双向同时传输，如电话。',
    ],
  },
  viz: 'array',
  vizData: {
    cells: [0, 1, 2],
    steps: [
      {
        text: '单工记 0，半双工记 1，全双工记 2。',
        cells: [0, 1, 2],
        highlight: [0, 1, 2],
      },
      {
        text: '广播只能单向发送，属单工，记 0。',
        cells: [0, 1, 2],
        highlight: [0],
      },
      {
        text: '对讲机双向但需交替，属半双工，记 1。',
        cells: [0, 1, 2],
        highlight: [1],
      },
      {
        text: '电话可双向同时讲话，属全双工，记 2。',
        cells: [0, 1, 2],
        highlight: [2],
      },
    ],
  },
  exercise: {
    kind: 'function',
    id: 'cn-comm-mode-01',
    title: '通信方式归类',
    statement:
      '实现 solve(items)。items 是通信方式特征标识数组，请返回同长度的类别编号数组：' +
      '0 = 单工（单向），1 = 半双工（双向交替），2 = 全双工（双向同时）。' +
      '单工标识：simplex、one_way、broadcast、keyboard_input。' +
      '半双工标识：half_duplex、alternate、walkie_talkie、turn_around。' +
      '全双工标识：full_duplex、simultaneous、telephone、both_way。' +
      "例如 solve(['broadcast','walkie_talkie','telephone']) 返回 [0,1,2]。",
    entry: 'solve',
    starter: STARTER,
    language: 'js',
    tests: [
      { name: '广播与电话', args: [['broadcast', 'telephone']], expected: [0, 2] },
      { name: '对讲机与键盘', args: [['walkie_talkie', 'keyboard_input']], expected: [1, 0] },
      { name: '同时双向与单向', args: [['simultaneous', 'one_way']], expected: [2, 0] },
      { name: '交替与双向同时', args: [['alternate', 'both_way']], expected: [1, 2] },
      { name: '单工与半双工', args: [['simplex', 'half_duplex']], expected: [0, 1] },
      { name: '电话与对讲机', args: [['telephone', 'walkie_talkie']], expected: [2, 1] },
      { name: '三项混合', args: [['keyboard_input', 'turn_around', 'full_duplex']], expected: [0, 1, 2] },
      { name: '广播与双向同时', args: [['broadcast', 'both_way']], expected: [0, 2] },
      { name: '半双工与单工', args: [['alternate', 'one_way']], expected: [1, 0] },
    ],
    hints: [
      '只能单向传输的归单工 0（广播、键盘输入）。',
      '能双向但需交替切换的归半双工 1（对讲机）。',
      '能双向同时传输的归全双工 2（电话）。',
    ],
  },
  quiz: [
    {
      id: 'cn-comm-mode-q1',
      stem: '数据通信系统模型中，把数据转换为适合在信道传输的信号的是？',
      options: ['信源', '发送器', '接收器', '信宿'],
      answer: 1,
      explain: '信源产生数据，发送器负责把数据转换成适合在信道上传输的信号，接收器再把信号还原为数据。',
      syllabusId: 'C-CN-02-02',
    },
    {
      id: 'cn-comm-mode-q2',
      stem: '对讲机通信属于哪种通信方式？',
      options: ['单工通信', '半双工通信', '全双工通信', '广播通信'],
      answer: 1,
      explain: '对讲机双方都能收发，但同一时刻只能一方发送，需交替切换方向，属于半双工通信。',
      syllabusId: 'C-CN-02-02',
    },
    {
      id: 'cn-comm-mode-q3',
      stem: '下列属于单工通信的是？',
      options: ['电话', '对讲机', '电视广播', '集线器共享链路'],
      answer: 2,
      explain: '电视广播只能单向发送，属于单工通信；电话为全双工，对讲机为半双工，集线器共享链路通常为半双工。',
      syllabusId: 'C-CN-02-02',
    },
  ],
};