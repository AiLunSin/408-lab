import type { UnitContent } from './types';

const STARTER = `// SCAN / C-SCAN 磁盘调度。
// 参数：requests 为请求磁道号数组；head 为当前磁头位置；
//       direction 为 'up' 或 'down'；policy 为 'SCAN' 或 'CSCAN'。
// 磁道号范围 0~199。返回 [order, total]：
//   order 为服务请求的顺序（数组，重复请求只服务一次）；
//   total 为磁头移动的总磁道数。
// SCAN：沿方向服务请求，直到磁道端点后折返，回程继续服务；
// C-SCAN：沿方向服务到端点后直接回到另一端，回程不服务，再沿同方向服务剩余请求。
function solve(requests, head, direction, policy) {
  // TODO: 按方向与策略确定服务顺序，并计算经过端点的总移动距离
  return [[...requests].sort((x, y) => x - y), 0];
}
`;

export const scanDiskUnit: UnitContent = {
  id: 'os-scan-disk',
  title: 'SCAN 与 C-SCAN 磁盘调度',
  course: '操作系统',
  chapter: '输入输出管理',
  level: 'advanced',
  summary:
    'SCAN（电梯算法）沿当前方向服务请求到磁道端点后折返，回程继续服务；C-SCAN 只单向服务，到达端点后直接返回另一端且回程不服务，因此各磁道等待时间更均匀。',
  syllabus: [{ syllabusId: 'C-OS-05-09', text: '磁盘调度算法：SCAN 与 C-SCAN' }],
  explain: {
    paragraphs: [
      '磁盘调度决定请求队列的服务顺序，直接影响平均寻道时间。FCFS 按到达顺序服务，公平但效率低；SSTF 每次选最近的请求，寻道最短但可能让远端请求饥饿；SCAN 则在效率与公平之间折中。',
      'SCAN 又称电梯算法：磁头保持当前移动方向，沿途服务经过的请求，到达磁道端点（0 或 199）后掉头，回程继续服务尚未处理的请求。因回程也服务，靠近折返点的请求可能等待较久。',
      'C-SCAN（循环扫描）把磁道看成环：磁头只在一个方向上服务，到达端点后直接快速返回到另一端，回程不服务任何请求，再从端点沿同一方向开始服务。这样所有磁道的等待时间更均匀。',
      '计算总移动距离时必须计入“空走”到端点的距离，而不是只按请求间的距离累加。SCAN 上行的总移动 = (199 − 当前磁头) + (199 − 最小请求)，C-SCAN 上行则为 (199 − 当前磁头) + 199 + 最大剩余请求。',
      'SCAN 的变体 LOOK 只移动到该方向最远的请求就折返、不必到物理端点；本题按标准 SCAN/C-SCAN 的“到端点”语义实现，便于与教材公式对齐。',
    ],
    points: [
      'SCAN 到端点折返且回程服务，又称电梯算法。',
      'C-SCAN 单向服务，回程直接返回另一端且不服务。',
      '总移动距离要计入移动到端点的空走距离。',
      'SSTF 寻道最短但可能饥饿；SCAN 系列更公平。',
    ],
  },
  viz: 'array',
  vizData: {
    cells: [53, 65, 67, 98, 122, 124, 183, 37, 14],
    steps: [
      { text: '磁头位于 53，方向向上，请求为 65、67、98、122、124、183、37、14。', cells: [53, 65, 67, 98, 122, 124, 183, 37, 14], highlight: [0] },
      { text: 'SCAN 向上依次服务 65、67、98、122、124、183。', cells: [53, 65, 67, 98, 122, 124, 183, 37, 14], highlight: [1, 2, 3, 4, 5, 6] },
      { text: '到达 199 后折返，回程服务 37、14；总移动 146+185=331。', cells: [53, 65, 67, 98, 122, 124, 183, 37, 14], highlight: [7, 8] },
    ],
  },
  exercise: {
    kind: 'function',
    id: 'os-scan-disk-01',
    title: '实现 SCAN 与 C-SCAN',
    statement:
      '实现 solve(requests, head, direction, policy)：磁道范围 0~199；direction 为 "up"/"down"；policy 为 "SCAN"/"CSCAN"。返回 [order, total]，order 为服务请求的顺序（重复请求只保留一次），total 为磁头移动总磁道数。SCAN 到端点后折返并继续服务；C-SCAN 到端点后返回另一端、回程不服务。',
    entry: 'solve',
    starter: STARTER,
    language: 'js',
    tests: [
      {
        name: 'SCAN 上行',
        args: [[98, 183, 37, 122, 14, 124, 65, 67], 53, 'up', 'SCAN'],
        expected: [[65, 67, 98, 122, 124, 183, 37, 14], 331],
      },
      {
        name: 'SCAN 下行',
        args: [[98, 183, 37, 122, 14, 124, 65, 67], 53, 'down', 'SCAN'],
        expected: [[37, 14, 65, 67, 98, 122, 124, 183], 236],
      },
      {
        name: 'C-SCAN 上行',
        args: [[98, 183, 37, 122, 14, 124, 65, 67], 53, 'up', 'CSCAN'],
        expected: [[65, 67, 98, 122, 124, 183, 14, 37], 382],
      },
      {
        name: 'C-SCAN 下行',
        args: [[98, 183, 37, 122, 14, 124, 65, 67], 53, 'down', 'CSCAN'],
        expected: [[37, 14, 183, 124, 122, 98, 67, 65], 386],
      },
      {
        name: '单个请求也需移动到端点',
        args: [[100], 50, 'up', 'SCAN'],
        expected: [[100], 149],
      },
    ],
    hints: [
      '先对请求去重并升序排序，再按 head 分成 >=head 的 above 与 <head 的 below。',
      'SCAN 上行顺序 = above 升序 + below 降序；下行 = below 降序 + above 升序。',
      'C-SCAN 上行顺序 = above 升序 + below 升序；下行 = below 降序 + above 降序。',
      '总距离要加上移动到端点（SCAN 折返点；C-SCAN 回到 0 或 199）的空走距离。',
    ],
  },
  quiz: [
    {
      id: 'q1',
      stem: 'C-SCAN 与 SCAN 的主要区别是？',
      options: ['C-SCAN 回程不服务请求', 'C-SCAN 不移动到端点', 'SCAN 只能单向服务', 'SCAN 不需要计算寻道距离'],
      answer: 0,
      explain: 'C-SCAN 到达端点后直接返回另一端，回程快速移动且不服务请求，使各磁道等待更均匀。',
      syllabusId: 'C-OS-05-09',
    },
    {
      id: 'q2',
      stem: 'SCAN 算法又被称为？',
      options: ['电梯算法', '最短寻道时间优先', '先来先服务', '轮转调度'],
      answer: 0,
      explain: 'SCAN 像电梯一样沿一个方向走到底再折返，故称电梯算法。',
      syllabusId: 'C-OS-05-09',
    },
    {
      id: 'q3',
      stem: '哪种磁盘调度算法寻道距离通常最短，但可能造成远端请求饥饿？',
      options: ['FCFS', 'SSTF', 'SCAN', 'C-SCAN'],
      answer: 1,
      explain: 'SSTF 每次选最近的请求，局部寻道最优，但新到的近距请求会不断插队，远端请求可能长期得不到服务。',
      syllabusId: 'C-OS-05-09',
    },
  ],
};