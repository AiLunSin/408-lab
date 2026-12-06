import type { UnitContent } from './types';

const STARTER = `// 操作系统类型归类：
//   0 = 批处理  1 = 分时  2 = 实时  3 = 网络  4 = 分布式  5 = 个人计算机  6 = 嵌入式
// solve(items)：items 为系统特征标识数组，返回同长度类型编号数组。
function solve(items) {
  // TODO: 按特征标识归类为 0~6
  return items.map(() => -1);
}
`;

export const osDevelopmentUnit: UnitContent = {
  id: 'os-development',
  title: '操作系统的发展与分类',
  course: '操作系统',
  chapter: '操作系统概述',
  level: 'basic',
  summary:
    '操作系统随硬件与需求演进，形成批处理、分时、实时、网络、分布式、个人计算机和嵌入式等类型。批处理系统成批提交作业、追求吞吐量；分时系统让多个用户通过终端交互共享主机；实时系统强调在截止时间内响应；网络与分布式系统管理多机资源共享；个人计算机系统面向单用户交互；嵌入式系统则运行在资源受限的专用设备中。',
  syllabus: [
    {
      syllabusId: 'C-OS-01-04',
      text: '操作系统的发展与分类（批处理/分时/实时/网络/分布式/个人计算机/嵌入式）',
    },
  ],
  explain: {
    paragraphs: [
      '操作系统的发展与计算机硬件、用户需求密切相关。早期为无操作系统的手工操作，随后出现批处理系统，以提高 CPU 与设备利用率。',
      '批处理系统把一批作业交给系统，由系统自动、连续地调度执行，减少人工干预，追求系统吞吐量。它又分为单道批处理和多道批处理，后者通过多道程序并发提高资源利用率。',
      '分时系统把 CPU 时间划分为时间片，轮流分配给多个终端用户，使用户感觉独占主机。它强调交互性与响应及时性，是通用操作系统的重要形态。',
      '实时系统要求在规定的截止时间内完成对事件的响应与处理，强调确定性和可靠性，常用于工业控制、航空航天、军事防御等场景。',
      '网络系统在计算机网络环境中管理网络资源、提供网络通信与资源共享；分布式系统则把多台计算机组织成一个整体，任务可分布执行，具有透明性与更高的可靠性和并行性。',
      '个人计算机系统面向单个用户，强调友好的图形界面、易用性与丰富的应用支持；嵌入式系统运行在资源受限的专用设备中，强调实时性、可靠性与低功耗。',
    ],
    points: [
      '批处理系统成批自动处理作业，追求吞吐量。',
      '分时系统按时间片轮转，强调交互与响应。',
      '实时系统强调截止时间内的确定性响应。',
      '网络系统管理网络资源与通信，分布式系统多机协同、对用户透明。',
      '个人计算机系统面向单用户；嵌入式系统面向资源受限的专用设备。',
    ],
  },
  viz: 'array',
  vizData: {
    cells: [0, 1, 2, 3, 4, 5, 6],
    steps: [
      {
        text: '七类操作系统依次记 0~6：批处理、分时、实时、网络、分布式、个人计算机、嵌入式。',
        cells: [0, 1, 2, 3, 4, 5, 6],
        highlight: [0, 1, 2, 3, 4, 5, 6],
      },
      {
        text: '批处理(0)成批自动处理作业，追求吞吐量。',
        cells: [0, 1, 2, 3, 4, 5, 6],
        highlight: [0],
      },
      {
        text: '分时(1)按时间片轮转，多个终端用户交互共享主机。',
        cells: [0, 1, 2, 3, 4, 5, 6],
        highlight: [1],
      },
      {
        text: '实时(2)强调截止时间内响应；网络(3)管理网络资源共享。',
        cells: [0, 1, 2, 3, 4, 5, 6],
        highlight: [2, 3],
      },
      {
        text: '分布式(4)多机协同；个人计算机(5)单用户交互；嵌入式(6)资源受限专用设备。',
        cells: [0, 1, 2, 3, 4, 5, 6],
        highlight: [4, 5, 6],
      },
    ],
  },
  exercise: {
    kind: 'function',
    id: 'os-development-01',
    title: '操作系统类型归类',
    statement:
      '实现 solve(items)。items 是操作系统特征标识数组，请返回同长度类型编号数组：' +
      '0 = 批处理，1 = 分时，2 = 实时，3 = 网络，4 = 分布式，5 = 个人计算机，6 = 嵌入式。' +
      '批处理标识：batch、throughput、job_batch、auto_schedule。' +
      '分时标识：time_sharing、time_slice、interactive、multi_terminal。' +
      '实时标识：real_time、deadline、deterministic、industrial_control。' +
      '网络标识：network_os、network_resource、remote_share、network_comm。' +
      '分布式标识：distributed、multi_machine、transparent、parallel_task。' +
      '个人计算机标识：pc_os、single_user、gui、easy_use。' +
      '嵌入式标识：embedded、resource_limited、low_power、dedicated_device。' +
      "例如 solve(['batch','real_time']) 返回 [0,2]。",
    entry: 'solve',
    starter: STARTER,
    language: 'js',
    tests: [
      { name: '批处理与实时', args: [['batch', 'real_time']], expected: [0, 2] },
      { name: '分时与分布式', args: [['time_sharing', 'distributed']], expected: [1, 4] },
      { name: '个人计算机与嵌入式', args: [['pc_os', 'embedded']], expected: [5, 6] },
      { name: '吞吐量与时间片', args: [['throughput', 'time_slice']], expected: [0, 1] },
      { name: '截止时间与网络资源', args: [['deadline', 'network_resource']], expected: [2, 3] },
      { name: '多机透明与单用户', args: [['multi_machine', 'single_user']], expected: [4, 5] },
      { name: '低功耗与交互式', args: [['low_power', 'interactive']], expected: [6, 1] },
      { name: '七项混合', args: [['batch', 'time_sharing', 'real_time', 'network_os', 'distributed', 'pc_os', 'embedded']], expected: [0, 1, 2, 3, 4, 5, 6] },
      { name: '远程共享与专用设备', args: [['remote_share', 'dedicated_device']], expected: [3, 6] },
    ],
    hints: [
      '成批、吞吐量指向批处理(0)；时间片、多终端指向分时(1)。',
      '截止时间、确定性指向实时(2)；网络资源共享指向网络系统(3)。',
      '多机透明协同指向分布式(4)；单用户、图形界面指向个人计算机(5)；资源受限专用设备指向嵌入式(6)。',
    ],
  },
  quiz: [
    {
      id: 'os-development-q1',
      stem: '按时间片轮流为多个终端用户服务、强调交互性的操作系统是？',
      options: ['批处理系统', '分时系统', '实时系统', '嵌入式系统'],
      answer: 1,
      explain: '分时系统把 CPU 时间划分为时间片，轮流分配给多个终端用户，使用户感觉独占主机，强调交互与响应。',
      syllabusId: 'C-OS-01-04',
    },
    {
      id: 'os-development-q2',
      stem: '要求在严格截止时间内完成响应与处理的操作系统类型是？',
      options: ['批处理系统', '分时系统', '实时系统', '网络系统'],
      answer: 2,
      explain: '实时系统强调响应的确定性与及时性，必须在规定的截止时间内完成事件处理，常用于工业控制与航空航天等场景。',
      syllabusId: 'C-OS-01-04',
    },
    {
      id: 'os-development-q3',
      stem: '关于分布式系统，下列说法正确的是？',
      options: [
        '只管理单台计算机的资源',
        '把多台计算机组织成整体，任务可分布执行且对用户透明',
        '只能用于实时控制',
        '不需要网络支持',
      ],
      answer: 1,
      explain: '分布式系统将多台计算机组织成一个整体，任务可以分布执行，并具有透明性、可靠性和并行性等特点。',
      syllabusId: 'C-OS-01-04',
    },
  ],
};