import type { UnitContent } from './types';

const STARTER = `// 统计引起“用户态 → 内核态”切换的事件个数。
// events 取值：'syscall'（系统调用）、'interrupt'（外部中断）、'exception'（异常）会触发切换；
// 'funcall'（普通函数调用）、'return'（内核返回用户态）、'loop'（循环/运算）不会触发。
function solve(events) {
  // TODO: 遍历事件，统计属于 syscall / interrupt / exception 的个数
  return -1;
}
`;

export const osUserKernelUnit: UnitContent = {
  id: 'os-user-kernel',
  title: '程序运行与用户态→内核态切换',
  course: '操作系统',
  chapter: '操作系统概述',
  level: 'advanced',
  summary:
    'CPU 分为用户态与内核态：用户态只能执行非特权指令，内核态可执行全部指令并访问全部资源。系统调用、外部中断和异常会把 CPU 从用户态切换到内核态；切换时需保存用户态 PSW 与 PC、切换内核栈并转入中断/异常处理程序。状态切换不等于进程切换。',
  syllabus: [
    {
      syllabusId: 'C-OS-01-10',
      text: '程序运行与用户态→内核态切换过程',
    },
  ],
  explain: {
    paragraphs: [
      'CPU 的运行状态分为用户态（目态）和内核态（管态）。用户态下只能执行非特权指令，不能直接访问 I/O 设备、修改页表或关闭中断；内核态下可以执行全部指令并访问所有硬件资源。操作系统内核运行在内核态，用户程序运行在用户态，二者通过受控入口交互。',
      '用户程序需要操作系统服务时，执行系统调用（system call）。系统调用在硬件上通常由 trap（访管）指令实现：该指令主动引发一个异常，使 CPU 从用户态陷入内核态，并按中断向量跳到内核的系统调用处理程序。外部中断（如时钟中断、I/O 完成中断）和异常（如缺页、除零、非法指令）同样会强制 CPU 进入内核态。',
      '用户态→内核态的切换过程大致为：CPU 保存用户态的程序状态字 PSW 和程序计数器 PC（断点），根据中断向量表找到处理程序入口，切换到内核栈，保存通用寄存器等现场，然后执行内核代码。返回时恢复现场和用户态 PSW/PC，重新回到用户态继续执行。切换过程中，用户态无法伪造或绕过这一入口。',
      '需要注意：状态切换并不等于进程切换。系统调用完成后，很可能仍返回原进程继续运行，期间只发生了用户态与内核态之间的模式切换；而进程切换必须在内核态完成，会保存当前进程上下文、选择新进程并恢复其上下文。二者概念不同，408 常把它们放在一起辨析。',
      '408 常考：哪些事件引起用户态→内核态切换（系统调用、中断、异常）、切换过程保存哪些信息、为什么用户态不能直接进入内核态、状态切换与进程切换的区别。做题时先判断事件是否“由用户态主动陷入”或“由硬件强制陷入”，再区分是否伴随进程调度。',
    ],
    points: [
      '用户态只能执行非特权指令，内核态可执行全部指令并访问全部资源。',
      '系统调用、外部中断、异常都会引起用户态→内核态切换。',
      '切换时保存用户态 PSW 与 PC，切换到内核栈并转入处理程序。',
      '普通函数调用只是同一状态内的控制转移，不触发模式切换。',
      '状态切换不等于进程切换；进程切换一定在内核态完成。',
    ],
  },
  viz: 'array',
  vizData: {
    cells: [0, 0, 1, 1, 2],
    steps: [
      {
        text: '用户程序先执行普通函数调用 funcall，仍在用户态，PSW 不变。',
        cells: [0],
        highlight: [0],
      },
      {
        text: '执行 trap 指令发起系统调用，CPU 从用户态切换到内核态。',
        cells: [0, 0, 1],
        highlight: [2],
      },
      {
        text: '内核保存用户态 PSW 与 PC，切换内核栈并执行系统调用服务。',
        cells: [0, 0, 1, 1],
        highlight: [3],
      },
      {
        text: '服务完成后执行 return，恢复用户态 PSW/PC，返回用户态（方向相反，不计数）。',
        cells: [0, 0, 1, 1, 1],
        highlight: [4],
      },
      {
        text: '随后发生外部中断 interrupt，再次触发用户态→内核态切换，本序列共 2 次。',
        cells: [2],
        highlight: [0],
      },
    ],
  },
  exercise: {
    kind: 'function',
    id: 'os-user-kernel-01',
    title: '统计触发用户态→内核态切换的事件',
    statement:
      "实现 solve(events)。events 是事件名称字符串数组，可能包含：'syscall'（系统调用）、'interrupt'（外部中断）、'exception'（异常）、'funcall'（普通函数调用）、'return'（从内核返回用户态）、'loop'（循环或普通运算）。" +
      "请返回 events 中引起“用户态→内核态”切换的事件个数：'syscall'、'interrupt'、'exception' 各计 1 次；其余事件（包括方向相反的 'return'）不计。" +
      "例如 ['syscall','return'] 返回 1。",
    entry: 'solve',
    starter: STARTER,
    language: 'js',
    tests: [
      { name: '空事件', args: [[]], expected: 0 },
      { name: '普通函数调用不切换', args: [['funcall']], expected: 0 },
      { name: '系统调用切换一次', args: [['syscall']], expected: 1 },
      { name: '外部中断切换一次', args: [['interrupt']], expected: 1 },
      { name: '异常切换一次', args: [['exception']], expected: 1 },
      { name: '系统调用后返回只计去程', args: [['syscall', 'return']], expected: 1 },
      { name: '中断与异常计入而函数调用不计', args: [['interrupt', 'funcall', 'exception']], expected: 2 },
      { name: '循环与返回都不计入', args: [['loop', 'funcall', 'return']], expected: 0 },
    ],
    hints: [
      '建立集合 const triggers = new Set([\'syscall\', \'interrupt\', \'exception\']) 便于判断。',
      '遍历 events，若事件在 triggers 中则计数加 1。',
      "'return' 是内核态→用户态，方向相反，不能计入。",
    ],
  },
  quiz: [
    {
      id: 'os-user-kernel-q1',
      stem: '用户态程序执行特权指令时，通常会发生？',
      options: ['正常执行并进入内核态', '触发异常，CPU 转入内核态处理', '被自动改为普通运算', '直接切换到其他进程'],
      answer: 1,
      explain: '用户态不能执行特权指令，硬件检测到后会产生异常，CPU 转入内核态由操作系统处理。',
      syllabusId: 'C-OS-01-10',
    },
    {
      id: 'os-user-kernel-q2',
      stem: '系统调用通常通过哪种指令触发用户态→内核态切换？',
      options: ['普通跳转指令', 'trap（访管）指令', '算术加法指令', '空操作指令'],
      answer: 1,
      explain: '系统调用由 trap（访管）指令主动陷入内核，按中断向量进入系统调用处理程序。',
      syllabusId: 'C-OS-01-10',
    },
    {
      id: 'os-user-kernel-q3',
      stem: '关于状态切换与进程切换，下列说法正确的是？',
      options: [
        '状态切换一定伴随进程切换',
        '系统调用返回前一定切换到另一个进程',
        '状态切换不等于进程切换，进程切换必须在内核态完成',
        '进程切换可以完全在用户态完成',
      ],
      answer: 2,
      explain:
        '用户态与内核态之间的模式切换不一定更换进程；系统调用返回后可能仍是原进程。进程切换需要保存/恢复上下文，只能在内核态完成。',
      syllabusId: 'C-OS-01-10',
    },
  ],
};