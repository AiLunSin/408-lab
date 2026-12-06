import type { UnitContent } from './types';

const STARTER = `// FCFS（先来先服务）调度（非抢占，按到达顺序执行）。
// arrival[i] 为到达时间，burst[i] 为运行时间。返回所有进程的平均周转时间。
// 周转时间 = 完成时间 - 到达时间。
function solve(arrival, burst) {
  let time = 0;
  let sumTurnaround = 0;
  for (let i = 0; i < arrival.length; i++) {
    // TODO: time 先推进到到达时间，累加运行时间，累加周转
  }
  return sumTurnaround / arrival.length;
}
`;

export const fcfsUnit: UnitContent = {
  id: 'os-sched-fcfs',
  title: '进程调度：FCFS（先来先服务）',
  course: '操作系统',
  chapter: '进程管理',
  level: 'basic',
  summary:
    'FCFS（先来先服务）按进程到达的先后顺序调度，非抢占。实现简单，但对短作业不利（可能“护航”长作业），平均周转时间常用于评价调度算法。',
  syllabus: [{ syllabusId: 'C-OS-02-10', text: 'FCFS 与 SJF 调度算法' }],
  explain: {
    paragraphs: [
      'FCFS 按到达顺序依次执行进程，一个进程必须运行完才轮到下一个（非抢占）。若某进程到达时 CPU 空闲，会先推进到其到达时刻再开始。',
      '周转时间 = 完成时间 - 到达时间；平均周转时间 = 各进程周转时间之和 / 进程数，是评价调度的重要指标。',
      'FCFS 实现简单、公平，但短作业若排在长作业之后会等待很久（护航效应），平均周转时间可能较大。',
    ],
    points: [
      '按到达顺序调度，非抢占。',
      'time 先推进到 max(time, arrival[i])，再加 burst[i]。',
      '周转 = 完成 - 到达；返回平均周转时间。',
      '简单公平，但短作业可能被长作业拖累。',
    ],
  },
  viz: 'wip',
  exercise: {
    kind: 'function',
    id: 'os-fcfs-01',
    title: '计算 FCFS 平均周转时间',
    statement:
      '给定进程到达时间数组 arrival 与运行时间数组 burst（均已按到达顺序排列），按 FCFS 非抢占调度，返回所有进程的平均周转时间（可为小数）。周转时间 = 完成时间 - 到达时间。',
    entry: 'solve',
    starter: STARTER,
    language: 'js',
    tests: [
      { name: '同时到达', args: [[0, 0, 0], [3, 5, 2]], expected: 7 },
      { name: '先后到达', args: [[0, 1, 2], [2, 2, 2]], expected: 3 },
      { name: '单进程', args: [[0], [5]], expected: 5 },
    ],
    hints: [
      'time 初始 0；对每个进程：time = Math.max(time, arrival[i])。',
      'time += burst[i] 后，该进程完成时间为 time，周转 = time - arrival[i]。',
      '最后 sumTurnaround / n 即为平均周转时间。',
    ],
  },
  quiz: [
    {
      id: 'q1',
      stem: 'FCFS 调度算法的主要缺点是？',
      options: ['实现复杂', '短作业可能被长作业拖累（护航效应）', '需要抢占', '不利于长作业'],
      answer: 1,
      explain: 'FCFS 非抢占且按到达顺序，短作业排在长作业后需等待很久。',
      syllabusId: 'C-OS-02-10',
    },
    {
      id: 'q2',
      stem: '周转时间的定义是？',
      options: ['开始-到达', '完成-到达', '完成-运行', '运行-等待'],
      answer: 1,
      explain: '周转时间 = 完成时间 - 到达时间。',
      syllabusId: 'C-OS-02-10',
    },
  ],
};