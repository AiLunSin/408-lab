import type { UnitContent } from './types';

const STARTER = `// SSTF（最短寻道时间优先）磁盘调度。
// requests 为磁道请求序列，head 为磁头初始位置。返回实际的磁道访问顺序数组。
function solve(requests, head) {
  // TODO: 每次从剩余请求中选出距离当前磁头最近的磁道访问，并移动磁头
  return requests.slice();
}
`;

export const sstfUnit: UnitContent = {
  id: 'os-disk-sstf',
  title: '磁盘调度：SSTF（最短寻道时间优先）',
  course: '操作系统',
  chapter: '输入输出管理',
  level: 'basic',
  summary:
    'SSTF（最短寻道时间优先）每次从待访问请求中挑选距当前磁头最近的一个，使本次寻道时间最短。它平均寻道时间优于 FCFS，但可能导致远处请求长期得不到服务（饥饿），且不保证寻道总距离最小。',
  syllabus: [{ syllabusId: 'C-OS-05-08', text: '磁盘调度算法：FCFS 与 SSTF' }],
  explain: {
    paragraphs: [
      'SSTF 在每次调度时，比较所有待处理的磁道请求与当前磁头的距离，选择距离最近（寻道时间最短）的那个先访问，访问后磁头移到该磁道，再从剩余请求中继续选择，直到全部完成。',
      '相比 FCFS 按到达顺序排队，SSTF 能显著降低平均寻道时间；但若新请求不断在磁头附近到达，远处的请求可能长期被推迟，产生“饥饿”现象。',
      'SSTF 是贪心策略，只保证每次局部最优，并不保证整个访问序列的寻道总距离最小；当存在多个距离相同的请求时，可约定选择较小磁道号以保证结果唯一。',
    ],
    points: [
      '每次选择距当前磁头最近的请求。',
      '平均寻道时间通常优于 FCFS。',
      '可能使远处请求饥饿，且不保证总寻道距离最小。',
      '距离相同可约定取较小磁道号。',
    ],
  },
  viz: 'array',
  vizData: {
    cells: [98, 183, 37, 122, 14, 124, 65, 67],
    steps: [
      {
        text: '磁头初始在 53。最近的是 65（下标 6，距离 12）→ 访问 65；接着 67（距离 2）。',
        cells: [98, 183, 37, 122, 14, 124, 65, 67],
        highlight: [6, 7],
      },
      {
        text: '磁头到 67，最近的是 37（下标 2，距离 30）→ 访问 37；再 14（距离 23）。',
        cells: [98, 183, 37, 122, 14, 124, 65, 67],
        highlight: [2, 4],
      },
      {
        text: '磁头到 14，依次向右访问 98 → 122 → 124 → 183。',
        cells: [98, 183, 37, 122, 14, 124, 65, 67],
        highlight: [0, 3, 5, 1],
      },
      {
        text: '完成，访问顺序 [65,67,37,14,98,122,124,183]。',
        cells: [98, 183, 37, 122, 14, 124, 65, 67],
        highlight: [6, 7, 2, 4, 0, 3, 5, 1],
      },
    ],
  },
  exercise: {
    kind: 'function',
    id: 'os-disk-sstf-01',
    title: '实现 SSTF 磁盘调度',
    statement:
      '实现 solve(requests, head)：requests 为待访问的磁道请求数组，head 为磁头初始磁道号。按 SSTF 算法（每次选择距离当前磁头最近的请求）返回实际的磁道访问顺序数组。若多个请求与磁头距离相同，选择磁道号较小者。',
    entry: 'solve',
    starter: STARTER,
    language: 'js',
    tests: [
      {
        name: '经典序列',
        args: [[98, 183, 37, 122, 14, 124, 65, 67], 53],
        expected: [65, 67, 37, 14, 98, 122, 124, 183],
      },
      { name: '递增排列', args: [[10, 25, 40], 15], expected: [10, 25, 40] },
      { name: '单请求', args: [[50], 10], expected: [50] },
      { name: '空请求', args: [[], 10], expected: [] },
    ],
    hints: [
      '用 rest = requests.slice() 保存剩余请求，cur 记录当前磁头位置。',
      '每次遍历 rest 找到 Math.abs(rest[i]-cur) 最小的下标 idx（相等时取较小磁道号）。',
      '访问 rest[idx]：order.push(rest[idx]); cur=rest[idx]; rest.splice(idx,1)。',
    ],
  },
  quiz: [
    {
      id: 'q1',
      stem: 'SSTF 磁盘调度每次选择哪个请求？',
      options: [
        '按到达顺序的下一个',
        '距当前磁头最近的请求',
        '磁道号最大的请求',
        '磁道号最小的请求',
      ],
      answer: 1,
      explain: 'SSTF 每次都选择距当前磁头寻道时间最短（最近）的请求。',
      syllabusId: 'C-OS-05-08',
    },
    {
      id: 'q2',
      stem: 'SSTF 相比 FCFS 的主要缺点是？',
      options: [
        '实现过于复杂',
        '可能使远处请求长期饥饿',
        '寻道时间一定更长',
        '只能用于固态硬盘',
      ],
      answer: 1,
      explain: '若新请求持续在磁头附近到达，远处请求可能长期得不到服务（饥饿）。',
      syllabusId: 'C-OS-05-08',
    },
    {
      id: 'q3',
      stem: '关于 SSTF 的说法正确的是？',
      options: [
        '保证寻道总距离最小',
        '是全局最优算法',
        '每次局部最优但不保证总寻道距离最小',
        '必须按磁道号递增访问',
      ],
      answer: 2,
      explain: 'SSTF 是贪心策略，只保证每次局部最优，并不保证整体寻道总距离最小。',
      syllabusId: 'C-OS-05-08',
    },
  ],
};