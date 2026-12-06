import type { UnitContent } from './types';

const STARTER = `// 进程控制原语模拟：初始状态为 'ready'。
// 事件序列 events 中可能包含 'dispatch'、'block'、'wakeup'、'terminate'。
// 合法转换：
//   ready --dispatch--> running
//   running --block--> blocked
//   running --terminate--> terminated
//   blocked --wakeup--> ready
//   blocked --terminate--> terminated
// 非法事件保持原状态，已终止的进程不再变化。
// 返回状态数组：首项为初始状态，之后每一项为执行对应事件后的状态。
function solve(events) {
  // TODO: 按状态机规则逐步处理事件，记录每一步后的状态
  return [];
}
`;

export const osProcessControlUnit: UnitContent = {
  id: 'os-process-control',
  title: '进程控制原语：创建、终止、阻塞与唤醒',
  course: '操作系统',
  chapter: '进程管理',
  level: 'basic',
  summary:
    '进程控制原语是操作系统内核提供的原子操作，用于完成进程状态的转换。常见的进程控制原语包括创建、终止、阻塞、唤醒、挂起与激活。阻塞是进程自身主动放弃处理机进入阻塞态，唤醒则由其他进程或系统在事件发生后把阻塞进程转为就绪态。',
  syllabus: [
    {
      syllabusId: 'C-OS-02-04',
      text: '进程控制原语（创建、终止、阻塞、唤醒、挂起、激活）',
    },
  ],
  explain: {
    paragraphs: [
      '进程控制的一般过程包括创建进程、终止进程、阻塞与唤醒进程、挂起与激活进程。这些操作由内核中的原语完成。原语在执行期间不可被中断，具有原子性，否则进程状态机可能出现不一致的中间状态。',
      '进程至少有三种基本状态：就绪、运行、阻塞。就绪进程已具备运行条件，只等处理机；运行进程正占用处理机；阻塞进程因等待某事件（如 I/O 完成）而暂时无法运行。进程创建后进入就绪态，被调度后由就绪转为运行，运行中请求 I/O 或等待事件时主动阻塞，事件完成后被唤醒回到就绪，运行结束则终止。',
      '阻塞与唤醒是一对原语：阻塞由正在运行的进程自己调用，它知道等待的事件尚不具备，于是主动让出处理机；唤醒由其他进程或系统调用，因为它掌握事件已经发生的信息。二者都必须在内核态执行，并修改 PCB 中的状态与相应队列。',
      '进程终止原语用于回收进程占用的资源，包括关闭打开文件、释放内存、撤销 PCB 等。终止可由进程自身正常结束触发，也可由外界强制终止。挂起与激活则把进程在内存与外存之间换入换出，对应中级调度，与就绪/阻塞状态组合后形成更细的状态划分。',
      '408 常考原语的原子性、阻塞与唤醒的触发者、状态转换的合法性，以及创建/终止时资源与 PCB 的处理。本题把状态转换做成状态机练习，帮助你把“哪条原语能从哪个状态转到哪个状态”记牢。',
    ],
    points: [
      '进程控制原语具有原子性，执行期间不可中断。',
      '创建使新进程进入就绪态；终止释放资源并撤销 PCB。',
      '阻塞由进程自身主动调用，唤醒由其他进程或系统调用。',
      '阻塞态不能直接运行，必须先被唤醒回到就绪态。',
      '挂起/激活对应进程在内存与外存之间的换入换出。',
    ],
  },
  viz: 'array',
  vizData: {
    cells: [0, 1, 2, 3],
    steps: [
      {
        text: 'cells 依次表示状态编号：0 就绪、1 运行、2 阻塞、3 终止。初始为就绪。',
        cells: [0, 1, 2, 3],
        highlight: [0],
      },
      {
        text: 'dispatch：就绪 → 运行，进程获得处理机。',
        cells: [0, 1, 2, 3],
        highlight: [1],
      },
      {
        text: 'block：运行 → 阻塞，进程等待 I/O 等事件，主动让出处理机。',
        cells: [0, 1, 2, 3],
        highlight: [2],
      },
      {
        text: 'wakeup：阻塞 → 就绪，事件完成，但不能直接运行，需重新调度。',
        cells: [0, 1, 2, 3],
        highlight: [0],
      },
      {
        text: 'terminate：运行 → 终止，进程结束并释放资源。',
        cells: [0, 1, 2, 3],
        highlight: [3],
      },
    ],
  },
  exercise: {
    kind: 'function',
    id: 'os-process-control-01',
    title: '模拟进程控制原语引起的状态转换',
    statement:
      '实现 solve(events)，进程初始状态为 "ready"。events 是事件数组，元素取值为 "dispatch"、"block"、"wakeup"、"terminate"。' +
      '合法转换：ready --dispatch--> running；running --block--> blocked；running --terminate--> terminated；' +
      'blocked --wakeup--> ready；blocked --terminate--> terminated。' +
      '非法事件保持当前状态，已终止的进程不再响应任何事件。' +
      '返回状态数组，首项为初始状态 "ready"，之后每一项为执行对应事件后的状态。' +
      '例如 events=["dispatch","block","wakeup"] 返回 ["ready","running","blocked","ready"]。',
    entry: 'solve',
    starter: STARTER,
    language: 'js',
    tests: [
      { name: '没有事件时保持就绪', args: [[]], expected: ['ready'] },
      { name: '一次调度进入运行', args: [['dispatch']], expected: ['ready', 'running'] },
      {
        name: '运行后阻塞',
        args: [['dispatch', 'block']],
        expected: ['ready', 'running', 'blocked'],
      },
      {
        name: '阻塞后被唤醒回到就绪',
        args: [['dispatch', 'block', 'wakeup']],
        expected: ['ready', 'running', 'blocked', 'ready'],
      },
      {
        name: '运行中终止',
        args: [['dispatch', 'terminate']],
        expected: ['ready', 'running', 'terminated'],
      },
      {
        name: '唤醒后再次调度',
        args: [['dispatch', 'block', 'wakeup', 'dispatch']],
        expected: ['ready', 'running', 'blocked', 'ready', 'running'],
      },
      { name: '就绪态不能直接阻塞', args: [['block']], expected: ['ready', 'ready'] },
      {
        name: '重复调度保持运行',
        args: [['dispatch', 'dispatch']],
        expected: ['ready', 'running', 'running'],
      },
      {
        name: '阻塞态可直接终止',
        args: [['dispatch', 'block', 'terminate']],
        expected: ['ready', 'running', 'blocked', 'terminated'],
      },
      {
        name: '终止后不再响应事件',
        args: [['dispatch', 'terminate', 'wakeup', 'dispatch']],
        expected: ['ready', 'running', 'terminated', 'terminated', 'terminated'],
      },
    ],
    hints: [
      '用变量 st 记录当前状态，answers 先放入 "ready"。',
      '按事件逐一判断：只有当前状态与事件匹配时才转换。',
      'terminated 是吸收态，之后任何事件都保持 terminated。',
      '非法转换时把当前状态原样 push 进 answers。',
    ],
  },
  quiz: [
    {
      id: 'os-process-control-q1',
      stem: '进程控制原语最重要的特性是？',
      options: ['可被中断', '原子性，执行期间不可中断', '只能在用户态执行', '不需要修改 PCB'],
      answer: 1,
      explain: '原语是内核中不可分割的基本操作，必须原子执行，否则进程状态与队列可能不一致。',
      syllabusId: 'C-OS-02-04',
    },
    {
      id: 'os-process-control-q2',
      stem: '关于阻塞与唤醒原语，下列说法正确的是？',
      options: [
        '阻塞由其他进程调用，唤醒由自己调用',
        '阻塞由进程自身主动调用，唤醒由其他进程或系统调用',
        '两者都在用户态执行',
        '阻塞后进程直接进入运行态',
      ],
      answer: 1,
      explain: '阻塞是进程自己发现等待事件不满足而主动让出处理机；唤醒是其他进程或系统在事件发生后调用。',
      syllabusId: 'C-OS-02-04',
    },
    {
      id: 'os-process-control-q3',
      stem: '阻塞态的进程被唤醒后，通常进入什么状态？',
      options: ['运行态', '就绪态', '终止态', '创建态'],
      answer: 1,
      explain: '唤醒只是让进程重新具备运行条件，还需等待调度，因此进入就绪态而不是直接运行。',
      syllabusId: 'C-OS-02-04',
    },
  ],
};