import type { UnitContent } from './types';

const STARTER = `// 处理机调度层次归类：
//   0 = 高级调度（作业调度/长程调度）
//   1 = 中级调度（对换调度/中程调度）
//   2 = 低级调度（进程调度/短程调度）
// solve(items)：items 是调度特征标识数组，返回同长度的类别编号数组。
function solve(items) {
  // TODO: 按调度发生的时机与频率归类
  return items.map(() => -1);
}
`;

export const osScheduleLevelUnit: UnitContent = {
  id: 'os-scheduling-levels',
  title: '处理机调度的三个层次',
  course: '操作系统',
  chapter: '处理机调度',
  level: 'basic',
  summary:
    '处理机调度分为三个层次：高级调度（作业调度）从外存选择作业调入内存并创建进程，频率最低；中级调度（对换调度）在内存与外存之间对换进程，频率居中；低级调度（进程调度）从就绪队列选择进程分配 CPU，频率最高。三级调度相互配合，共同决定哪些程序能运行、何时运行。',
  syllabus: [
    {
      syllabusId: 'C-OS-02-07',
      text: '处理机调度的层次（高级/中级/低级调度）',
    },
  ],
  explain: {
    paragraphs: [
      '处理机调度解决“让谁占用 CPU”的问题，但不同层次的调度对象与发生时机不同。操作系统通常把调度分为高级、中级、低级三个层次。',
      '高级调度又称作业调度、长程调度。它从外存的后备作业队列中选择作业，为作业分配内存等资源并创建进程，使其进入就绪状态。由于要完成作业装入与资源分配，高级调度发生的频率最低；它决定的是“哪些作业有机会进入内存”。',
      '中级调度又称对换调度、中程调度，涉及进程在内存与外存之间的对换。当内存紧张时，可把暂时不能运行的进程换出到外存挂起；当条件具备时再换入内存。中级调度提高了内存利用率和系统吞吐量，发生频率高于高级调度、低于低级调度。',
      '低级调度又称进程调度、短程调度，是最基本的调度。它从就绪队列中选择一个进程，把处理机分配给它。进程调度发生的频率最高，必须非常高效，常采用时间片轮转、优先级等算法。',
      '三个层次的关系可以用频率和对象来记忆：高级调度面向作业，频率最低；中级调度面向进程的内存驻留，频率居中；低级调度面向进程的 CPU 占用，频率最高。没有低级调度，进程无法真正运行。',
    ],
    points: [
      '高级调度 = 作业调度/长程调度，从外存选作业调入内存并创建进程。',
      '中级调度 = 对换调度/中程调度，负责进程在内存与外存间对换。',
      '低级调度 = 进程调度/短程调度，从就绪队列选进程分配 CPU。',
      '发生频率：高级最低，中级居中，低级最高。',
      '高级调度决定“哪些作业进入内存”，低级调度决定“谁获得 CPU”。',
    ],
  },
  viz: 'array',
  vizData: {
    cells: [2, 1, 0],
    steps: [
      {
        text: '按发生频率从高到低：低级 2、中级 1、高级 0。',
        cells: [2, 1, 0],
        highlight: [0, 1, 2],
      },
      {
        text: '高级调度从外存选作业调入内存，频率最低，记 0。',
        cells: [2, 1, 0],
        highlight: [2],
      },
      {
        text: '中级调度负责内存与外存之间的进程对换，记 1。',
        cells: [2, 1, 0],
        highlight: [1],
      },
      {
        text: '低级调度从就绪队列选进程分配 CPU，频率最高，记 2。',
        cells: [2, 1, 0],
        highlight: [0],
      },
      {
        text: '三级调度协同：作业进入内存、进程驻留调整、进程获得 CPU。',
        cells: [0, 1, 2],
        highlight: [0, 1, 2],
      },
    ],
  },
  exercise: {
    kind: 'function',
    id: 'os-scheduling-levels-01',
    title: '处理机调度层次归类',
    statement:
      '实现 solve(items)。items 是调度特征标识数组，请返回同长度的类别编号数组：' +
      '0 = 高级调度（作业调度/长程调度），1 = 中级调度（对换调度/中程调度），2 = 低级调度（进程调度/短程调度）。' +
      '高级调度标识：job_scheduling（作业调度）、admission（选择作业调入内存）、long_term（长程调度）、create_process（为作业创建进程）。' +
      '中级调度标识：swap_scheduling（对换调度）、suspend_resume（挂起与激活）、medium_term（中程调度）、memory_exchange（内存与外存对换）。' +
      '低级调度标识：process_scheduling（进程调度）、cpu_dispatch（分配 CPU）、short_term（短程调度）、most_frequent（发生最频繁）。' +
      "例如 solve(['job_scheduling','swap_scheduling','cpu_dispatch']) 返回 [0,1,2]。",
    entry: 'solve',
    starter: STARTER,
    language: 'js',
    tests: [
      { name: '作业调度与进程调度', args: [['job_scheduling', 'process_scheduling']], expected: [0, 2] },
      { name: '对换调度与挂起激活', args: [['swap_scheduling', 'suspend_resume']], expected: [1, 1] },
      { name: '长程与短程调度', args: [['long_term', 'short_term']], expected: [0, 2] },
      { name: '创建进程与内存对换', args: [['create_process', 'memory_exchange']], expected: [0, 1] },
      { name: '中程调度与分配 CPU', args: [['medium_term', 'cpu_dispatch']], expected: [1, 2] },
      { name: '三项混合', args: [['admission', 'swap_scheduling', 'most_frequent']], expected: [0, 1, 2] },
      { name: '作业调度与对换调度', args: [['job_scheduling', 'swap_scheduling']], expected: [0, 1] },
      { name: '进程调度与中程调度', args: [['process_scheduling', 'medium_term']], expected: [2, 1] },
      { name: '长程与挂起激活', args: [['long_term', 'suspend_resume']], expected: [0, 1] },
    ],
    hints: [
      '涉及作业、后备队列、调入内存、创建进程的归高级调度 0。',
      '涉及对换、挂起/激活、内存与外存之间移动的归中级调度 1。',
      '涉及分配 CPU、就绪队列、发生最频繁的归低级调度 2。',
    ],
  },
  quiz: [
    {
      id: 'os-scheduling-levels-q1',
      stem: '高级调度（作业调度）的主要任务是？',
      options: [
        '从就绪队列中选择进程分配 CPU',
        '把进程在内存与外存之间对换',
        '从外存后备队列选择作业调入内存并创建进程',
        '决定中断的优先级',
      ],
      answer: 2,
      explain: '高级调度又称作业调度，从外存后备队列选择作业，为其分配资源、调入内存并创建进程，使其进入就绪状态。',
      syllabusId: 'C-OS-02-07',
    },
    {
      id: 'os-scheduling-levels-q2',
      stem: '中级调度（对换调度）的主要作用是？',
      options: [
        '在内存与外存之间对换进程，提高内存利用率',
        '从就绪队列中选择进程分配 CPU',
        '把作业从外存调入内存',
        '负责文件存储空间的分配',
      ],
      answer: 0,
      explain: '中级调度又称对换调度，通过挂起与激活在内存和外存之间移动进程，缓解内存紧张、提高内存利用率和吞吐量。',
      syllabusId: 'C-OS-02-07',
    },
    {
      id: 'os-scheduling-levels-q3',
      stem: '三级调度中发生频率最高的是？',
      options: ['高级调度', '中级调度', '低级调度', '三者频率相同'],
      answer: 2,
      explain: '低级调度即进程调度，需要频繁从就绪队列选择进程分配 CPU，是三级调度中发生频率最高的。',
      syllabusId: 'C-OS-02-07',
    },
  ],
};