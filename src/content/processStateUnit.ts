import type { UnitContent } from './types';

const STARTER = `// 根据当前状态和事件返回下一个进程状态；非法转换返回 null。
// 状态：'new'、'ready'、'running'、'blocked'、'terminated'
// 合法转换：
//   new     + 'admit'    -> 'ready'
//   ready   + 'dispatch' -> 'running'
//   running + 'timeout'  -> 'ready'
//   running + 'wait'     -> 'blocked'
//   blocked + 'wakeup'   -> 'ready'
//   running + 'exit'     -> 'terminated'
// 其他组合一律返回 null。
function solve(state, event) {
  // TODO: 按合法转换表判断，非法组合返回 null
  return null;
}
`;

export const processStateUnit: UnitContent = {
  id: 'os-process-state',
  title: '进程状态与状态转换',
  course: '操作系统',
  chapter: '进程管理',
  level: 'basic',
  summary:
    '进程有三态（就绪、运行、阻塞）与五态（新建、就绪、运行、阻塞、终止）模型。就绪→运行由调度触发，运行→就绪由时间片用完触发，运行→阻塞由等待事件触发，阻塞→就绪由事件完成唤醒。',
  syllabus: [
    {
      syllabusId: 'C-OS-02-02',
      text: '进程的状态与转换（三态、五态、七态模型）',
    },
  ],
  explain: {
    paragraphs: [
      '进程是程序的一次动态执行过程，具有动态性、并发性、独立性、异步性和结构性。为了描述进程在不同阶段的行为，操作系统用状态模型刻画其生命周期：三态模型包含就绪、运行、阻塞；五态模型在此基础上增加新建与终止。',
      '就绪态表示进程已具备运行条件，只差处理机；运行态表示进程正占用处理机执行；阻塞态表示进程因等待某事件（如 I/O 完成、信号量）而暂时无法运行。三态之间并非任意转换：阻塞态不能直接变为运行态，必须先回到就绪态等待调度。',
      '常见转换及触发事件：新建→就绪（admit，被接纳）；就绪→运行（dispatch，进程调度）；运行→就绪（timeout，时间片用完或被抢占）；运行→阻塞（wait，主动等待 I/O 或事件）；阻塞→就绪（wakeup，等待的事件发生）；运行→终止（exit，正常结束或异常退出）。',
      '五态模型把“新建”和“终止”显式列出。七态模型还会增加挂起就绪、挂起阻塞等状态，用于描述进程被换出主存的情形。408 选择题常给出状态图和事件，要求判断转换是否合法或由哪个事件触发。',
      '易错点：认为阻塞态可以直接被调度运行（错误，必须先唤醒到就绪）；把“运行→阻塞”说成被动过程（实际是进程主动请求等待）；混淆“时间片用完”与“等待事件”两种离开运行态的原因。',
    ],
    points: [
      '三态：就绪、运行、阻塞；五态增加新建与终止。',
      '就绪→运行：调度 dispatch；运行→就绪：时间片用完 timeout。',
      '运行→阻塞：进程主动等待事件 wait；阻塞→就绪：事件完成 wakeup。',
      '阻塞态不能直接转为运行态，必须先进入就绪态。',
    ],
  },
  viz: 'array',
  vizData: {
    cells: [0, 1, 2, 3, 4],
    steps: [
      { text: '五态模型编号：0=新建，1=就绪，2=运行，3=阻塞，4=终止。', cells: [0, 1, 2, 3, 4], highlight: [0, 1, 2, 3, 4] },
      { text: '新建 --admit--> 就绪。', cells: [0, 1, 2, 3, 4], highlight: [0, 1] },
      { text: '就绪 --dispatch--> 运行；运行 --timeout--> 就绪。', cells: [0, 1, 2, 3, 4], highlight: [1, 2] },
      { text: '运行 --wait--> 阻塞；阻塞 --wakeup--> 就绪。', cells: [0, 1, 2, 3, 4], highlight: [2, 3, 1] },
      { text: '运行 --exit--> 终止。阻塞态不能直接跳到运行态。', cells: [0, 1, 2, 3, 4], highlight: [2, 4] },
    ],
  },
  exercise: {
    kind: 'function',
    id: 'os-process-state-01',
    title: '实现进程状态转换判定',
    statement:
      "实现 solve(state, event)：state 取 'new'、'ready'、'running'、'blocked'、'terminated'，event 取 'admit'、'dispatch'、'timeout'、'wait'、'wakeup'、'exit'。按合法转换表返回下一个状态，非法组合返回 null。",
    entry: 'solve',
    starter: STARTER,
    language: 'js',
    tests: [
      { name: '新建被接纳', args: ['new', 'admit'], expected: 'ready' },
      { name: '就绪被调度', args: ['ready', 'dispatch'], expected: 'running' },
      { name: '时间片用完', args: ['running', 'timeout'], expected: 'ready' },
      { name: '主动等待事件', args: ['running', 'wait'], expected: 'blocked' },
      { name: '事件完成被唤醒', args: ['blocked', 'wakeup'], expected: 'ready' },
      { name: '正常终止', args: ['running', 'exit'], expected: 'terminated' },
      { name: '阻塞态不能被直接调度', args: ['blocked', 'dispatch'], expected: null },
      { name: '终止态不能再被接纳', args: ['terminated', 'admit'], expected: null },
      { name: '就绪态不能重复接纳', args: ['ready', 'admit'], expected: null },
    ],
    hints: [
      '合法转换只有题面列出的六条，可以逐条判断。',
      "注意 'blocked' 只能通过 'wakeup' 回到 'ready'。",
      "运行态有三个出口：'timeout'、'wait'、'exit'。",
      '其余组合统一返回 null，不要抛出异常。',
    ],
  },
  quiz: [
    {
      id: 'q1',
      stem: '进程从运行态转为阻塞态通常由什么引起？',
      options: ['时间片用完', '等待 I/O 或某事件发生', '被更高优先级进程抢占', '进程正常结束'],
      answer: 1,
      explain: '运行态进程主动请求等待某事件（如 I/O）时进入阻塞态；时间片用完则回到就绪态。',
      syllabusId: 'C-OS-02-02',
    },
    {
      id: 'q2',
      stem: '阻塞态进程被唤醒后，直接进入的状态是？',
      options: ['运行态', '就绪态', '新建态', '终止态'],
      answer: 1,
      explain: '阻塞态必须先转为就绪态，等待调度后才能运行，不能直接进入运行态。',
      syllabusId: 'C-OS-02-02',
    },
    {
      id: 'q3',
      stem: '下列进程状态转换中，合法的是？',
      options: ['阻塞态 → 运行态', '就绪态 → 阻塞态', '运行态 → 就绪态', '终止态 → 就绪态'],
      answer: 2,
      explain: '运行态在时间片用完或被抢占时转为就绪态；其余三项都不是合法转换。',
      syllabusId: 'C-OS-02-02',
    },
  ],
};