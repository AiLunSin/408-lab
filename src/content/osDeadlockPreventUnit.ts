import type { UnitContent } from './types';

const STARTER = `// 死锁预防：通过破坏四个必要条件之一来防止死锁。
// strategies 是策略标识数组，返回每种策略破坏的必要条件名称数组。
// 已知映射：spooling→互斥；staticAlloc→占有并等待；preemption→不可剥夺；orderedAlloc→循环等待；
// 其余标识返回 "未知"。
function solve(strategies) {
  // TODO: 用映射表转换策略标识，返回与输入等长的条件名称数组
  return [];
}
`;

export const osDeadlockPreventUnit: UnitContent = {
  id: 'os-deadlock-prevent',
  title: '死锁预防：破坏四个必要条件',
  course: '操作系统',
  chapter: '进程管理',
  level: 'advanced',
  summary:
    '死锁产生的四个必要条件是互斥、占有并等待、不可剥夺和循环等待。死锁预防就是通过限制资源分配方式，至少破坏其中一个条件：SPOOLing 改造独占设备（针对互斥）、一次性分配全部资源（破坏占有并等待）、允许抢占资源（破坏不可剥夺）、资源有序分配（破坏循环等待）。',
  syllabus: [
    {
      syllabusId: 'C-OS-02-21',
      text: '死锁预防（破坏四个必要条件）',
    },
  ],
  explain: {
    paragraphs: [
      '死锁是多个进程因竞争资源而相互等待、若无外力介入都无法推进的僵局。产生死锁必须同时满足四个必要条件：互斥（资源一次只能被一个进程占用）、占有并等待（进程已占有资源又申请新资源且被阻塞）、不可剥夺（资源只能由占有者主动释放）、循环等待（存在进程与资源的环形等待链）。',
      '死锁预防（deadlock prevention）的思路是直接破坏四个必要条件中的至少一个，使死锁在结构上不可能发生。破坏互斥：用 SPOOLing 技术把打印机等独占设备改造成共享设备（虚拟设备）；但有些资源本质上无法共享，因此破坏互斥并不总是可行。',
      '破坏占有并等待：采用静态分配策略，要求进程在开始运行前一次性申请所需的全部资源，资源未满足就不启动，运行中不再申请。这样进程不会“占着一些资源再等另一些”。代价是资源利用率低、进程可能长期等待，且难以预知所需全部资源。',
      '破坏不可剥夺：规定进程已获得的资源在申请新资源失败时，必须释放已占有的资源（或允许系统抢占），待以后重新申请。这可以避免“占着不放”，但实现复杂、可能造成频繁的抢占与回滚，影响系统吞吐。',
      '破坏循环等待：采用资源有序分配法，给所有资源编号，规定进程只能按编号递增的顺序申请资源。这样不可能形成环形等待链。该策略实现相对简单、资源利用率较好，是四种预防策略中最常用的一种。408 常考四条件与对应破坏策略的配对，以及死锁预防与死锁避免（银行家算法）的区别：预防破坏必要条件，避免则动态判断分配是否安全。',
    ],
    points: [
      '死锁四个必要条件：互斥、占有并等待、不可剥夺、循环等待。',
      'SPOOLing 技术把独占设备虚拟为共享设备，用于破坏互斥。',
      '一次性分配全部资源（静态分配）破坏占有并等待。',
      '允许抢占/剥夺已分配资源破坏不可剥夺。',
      '资源有序分配法（按编号递增申请）破坏循环等待。',
    ],
  },
  viz: 'array',
  vizData: {
    cells: [1, 1, 1, 1],
    steps: [
      {
        text: '四个必要条件同时成立时才可能死锁：互斥、占有并等待、不可剥夺、循环等待。',
        cells: [1, 1, 1, 1],
        highlight: [0, 1, 2, 3],
      },
      {
        text: '破坏互斥：用 SPOOLing 把独占设备改造为共享设备。',
        cells: [1, 1, 1, 1],
        highlight: [0],
      },
      {
        text: '破坏占有并等待：进程一次性申请全部资源，运行中不再申请。',
        cells: [1, 1, 1, 1],
        highlight: [1],
      },
      {
        text: '破坏不可剥夺：申请失败时释放已占资源，或允许系统抢占。',
        cells: [1, 1, 1, 1],
        highlight: [2],
      },
      {
        text: '破坏循环等待：资源统一编号，只能按编号递增顺序申请。',
        cells: [1, 1, 1, 1],
        highlight: [3],
      },
    ],
  },
  exercise: {
    kind: 'function',
    id: 'os-deadlock-prevent-01',
    title: '把死锁预防策略映射到其破坏的必要条件',
    statement:
      '实现 solve(strategies)。strategies 是策略标识字符串数组，可能的取值为：' +
      "'spooling'（SPOOLing 技术）、'staticAlloc'（一次性静态分配全部资源）、'preemption'（允许抢占/剥夺资源）、'orderedAlloc'（资源有序分配法）。" +
      '请返回与输入等长的数组，给出每种策略所破坏的必要条件名称，取值只能是 "互斥"、"占有并等待"、"不可剥夺"、"循环等待"；无法识别的策略标识返回 "未知"。' +
      "例如 ['spooling','orderedAlloc'] 返回 ['互斥','循环等待']。",
    entry: 'solve',
    starter: STARTER,
    language: 'js',
    tests: [
      { name: '空策略列表返回空数组', args: [[]], expected: [] },
      { name: 'SPOOLing 破坏互斥', args: [['spooling']], expected: ['互斥'] },
      { name: '静态分配破坏占有并等待', args: [['staticAlloc']], expected: ['占有并等待'] },
      { name: '抢占破坏不可剥夺', args: [['preemption']], expected: ['不可剥夺'] },
      { name: '有序分配破坏循环等待', args: [['orderedAlloc']], expected: ['循环等待'] },
      { name: '未知策略返回未知', args: [['banker']], expected: ['未知'] },
      {
        name: '四种策略按顺序映射',
        args: [['spooling', 'staticAlloc', 'preemption', 'orderedAlloc']],
        expected: ['互斥', '占有并等待', '不可剥夺', '循环等待'],
      },
      {
        name: '重复与未知混合保持顺序',
        args: [['orderedAlloc', 'unknown', 'orderedAlloc']],
        expected: ['循环等待', '未知', '循环等待'],
      },
    ],
    hints: [
      '建立一个对象映射：{ spooling: "互斥", staticAlloc: "占有并等待", preemption: "不可剥夺", orderedAlloc: "循环等待" }。',
      '遍历 strategies，用映射表取对应值，取不到时返回 "未知"。',
      '返回数组顺序必须与输入顺序一致。',
    ],
  },
  quiz: [
    {
      id: 'os-deadlock-prevent-q1',
      stem: '资源有序分配法（按编号递增申请）破坏的是哪个必要条件？',
      options: ['互斥', '占有并等待', '不可剥夺', '循环等待'],
      answer: 3,
      explain: '强制按资源编号递增申请，使进程间不可能形成环形等待链，因此破坏循环等待条件。',
      syllabusId: 'C-OS-02-21',
    },
    {
      id: 'os-deadlock-prevent-q2',
      stem: '要求进程运行前一次性申请全部所需资源，破坏的是？',
      options: ['互斥', '占有并等待', '不可剥夺', '循环等待'],
      answer: 1,
      explain: '一次性静态分配使进程不会“占有部分资源再等待其他资源”，从而破坏占有并等待条件。',
      syllabusId: 'C-OS-02-21',
    },
    {
      id: 'os-deadlock-prevent-q3',
      stem: '关于死锁预防与死锁避免，下列说法正确的是？',
      options: [
        '两者都通过破坏必要条件来防止死锁',
        '死锁预防通过破坏必要条件，死锁避免通过动态判断分配是否安全',
        '银行家算法属于死锁预防',
        '死锁避免不需要知道进程的最大资源需求',
      ],
      answer: 1,
      explain: '死锁预防直接破坏四个必要条件之一；死锁避免（如银行家算法）在每次分配前动态判断系统是否仍处于安全状态。',
      syllabusId: 'C-OS-02-21',
    },
  ],
};