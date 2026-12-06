import type { UnitContent } from './types';

const STARTER = `// 银行家算法：安全性检查。
// available 为当前可用资源向量；allocation[i] 为进程 i 已分配资源；
// need[i] 为进程 i 尚需资源。返回一个安全序列（进程编号，0 基）。
// 约定：每一步从编号 0 开始扫描，选择第一个 need[i] <= work 的未完成进程。
// 若不存在安全序列，返回空数组 []。
function solve(available, allocation, need) {
  // TODO: 复制 work，按上述规则逐个挑选可完成进程并回收其资源
  return allocation.map((_, i) => i);
}
`;

export const bankerUnit: UnitContent = {
  id: 'os-banker',
  title: '死锁避免：银行家算法',
  course: '操作系统',
  chapter: '进程管理',
  level: 'advanced',
  summary:
    '银行家算法在每次分配资源前先做安全性检查：模拟把资源借给进程，若存在一个安全序列使所有进程都能顺利完成，则分配是安全的。安全状态一定不会死锁，但无死锁的状态不一定安全。',
  syllabus: [{ syllabusId: 'C-OS-02-22', text: '死锁避免与银行家算法' }],
  explain: {
    paragraphs: [
      '死锁避免不等同于死锁检测：它在资源分配发生之前就判断“若这次分配，系统是否仍处于安全状态”。银行家算法是最具代表性的死锁避免算法，名字源于银行不会把全部现金贷出，总要留足周转。',
      '数据结构：Available 为可用资源向量；Max[i] 为进程 i 的最大需求；Allocation[i] 为已分配；Need[i]=Max[i]-Allocation[i] 为尚需。安全性检查时先令 Work=Available，Finish 全为 false。',
      '每一轮从编号小到大扫描未完成进程，找到第一个满足 Need[i] ≤ Work 的进程 i（逐维比较）。若找到，就假定它获得资源并运行结束，回收其资源：Work = Work + Allocation[i]，Finish[i]=true，把 i 追加到安全序列；若一轮扫描找不到任何可满足的进程，而仍有进程未完成，则系统不安全，不存在安全序列。',
      '安全性检查的时间复杂度为 O(n²·m)（n 个进程、m 类资源）。安全性检查通过只是“存在至少一个安全序列”，具体某个资源请求是否立即批准，还要在假定分配后重新做一次安全性检查。',
      '重要结论：安全状态一定无死锁；不安全状态只是“可能”进入死锁，并不等于已经死锁。银行家算法要求预先知道每个进程的最大需求，且进程之间不能有环形等待之外的额外同步约束，实际系统中较难完全满足。',
    ],
    points: [
      'Need[i] = Max[i] - Allocation[i]。',
      '安全性检查：Work 初值为 Available，按规则找 Need[i] ≤ Work 的进程并回收资源。',
      '能找到覆盖全部进程的安全序列则为安全状态。',
      '安全状态一定无死锁；无死锁不一定安全。',
      '每次请求都要先试分配，再做安全性检查，不安全则回滚。',
    ],
  },
  viz: 'array',
  vizData: {
    cells: [3, 3, 2],
    steps: [
      {
        text: '初始 Work = Available = (3,3,2)。扫描：P0 需 (7,4,3) 不满足；P1 需 (1,2,2) 满足 → 先运行 P1。',
        cells: [3, 3, 2],
        highlight: [0, 1, 2],
      },
      {
        text: 'P1 完成，回收其已分配的 (2,0,0)：Work = (5,3,2)。继续扫描：P0 需 7>5 不满足；P2 需 (6,0,0) 不满足；P3 需 (0,1,1) 满足 → 运行 P3。',
        cells: [5, 3, 2],
        highlight: [0],
      },
      {
        text: 'P3 完成，回收 (2,1,1)：Work = (7,4,3)。扫描：P0 需 (7,4,3) 满足 → 运行 P0。',
        cells: [7, 4, 3],
        highlight: [0, 1, 2],
      },
      {
        text: 'P0 完成，回收 (0,1,0)：Work = (7,5,3)。扫描：P2 需 (6,0,0) 满足 → 运行 P2。',
        cells: [7, 5, 3],
        highlight: [1],
      },
      {
        text: 'P2 完成，回收 (3,0,2)：Work = (10,5,5)。最后 P4 需 (4,3,1) 满足 → 运行 P4。',
        cells: [10, 5, 5],
        highlight: [0, 2],
      },
      {
        text: '安全序列 = [P1, P3, P0, P2, P4]（0 基编号 [1,3,0,2,4]），系统处于安全状态。',
        cells: [10, 5, 5],
        highlight: [0, 1, 2],
      },
    ],
  },
  exercise: {
    kind: 'function',
    id: 'os-banker-01',
    title: '银行家算法：求安全序列',
    statement:
      '实现 solve(available, allocation, need)：available 为可用资源向量，allocation[i] 为进程 i 已分配资源向量，need[i] 为其尚需资源向量。做安全性检查，返回一个安全序列（进程编号数组，0 基）。约定：每轮从编号 0 开始扫描，选择第一个未完成且 need[i] 各维都不大于 work 的进程；找到后 work 加上 allocation[i] 并将其标记完成。若无法让全部进程完成，返回空数组 []。',
    entry: 'solve',
    starter: STARTER,
    language: 'js',
    tests: [
      {
        name: '经典安全状态',
        args: [
          [3, 3, 2],
          [
            [0, 1, 0],
            [2, 0, 0],
            [3, 0, 2],
            [2, 1, 1],
            [0, 0, 2],
          ],
          [
            [7, 4, 3],
            [1, 2, 2],
            [6, 0, 0],
            [0, 1, 1],
            [4, 3, 1],
          ],
        ],
        expected: [1, 3, 0, 2, 4],
      },
      {
        name: '不安全状态',
        args: [
          [1, 0, 0],
          [
            [0, 1, 0],
            [1, 0, 0],
            [0, 0, 1],
          ],
          [
            [1, 1, 0],
            [0, 1, 0],
            [1, 0, 1],
          ],
        ],
        expected: [],
      },
      {
        name: '零需求全部可完成',
        args: [
          [0, 0],
          [
            [0, 0],
            [0, 0],
          ],
          [
            [0, 0],
            [0, 0],
          ],
        ],
        expected: [0, 1],
      },
      {
        name: '单进程',
        args: [[2, 2], [[1, 1]], [[1, 1]]],
        expected: [0],
      },
      {
        name: '空进程集合',
        args: [[0], [], []],
        expected: [],
      },
    ],
    hints: [
      '先复制 work = available.slice()，finish 用 new Array(n).fill(false)。',
      '外层循环最多执行 n 轮：每轮从 0 到 n-1 扫描，找到第一个未完成且 need[i] 每一维都 ≤ work 对应维的进程。',
      '找到后把 allocation[i] 加到 work、标记完成、push 到结果；若一整轮都没找到而仍有进程未完成，立即返回 []。',
    ],
  },
  quiz: [
    {
      id: 'q1',
      stem: '银行家算法中 Need[i] 如何计算？',
      options: [
        'Need[i] = Max[i] + Allocation[i]',
        'Need[i] = Max[i] - Allocation[i]',
        'Need[i] = Available - Allocation[i]',
        'Need[i] = Allocation[i] - Max[i]',
      ],
      answer: 1,
      explain: 'Need 表示进程尚需资源，等于最大需求减去已分配：Need[i]=Max[i]-Allocation[i]。',
      syllabusId: 'C-OS-02-22',
    },
    {
      id: 'q2',
      stem: '关于安全状态与死锁的关系，正确的是？',
      options: [
        '安全状态一定无死锁，不安全状态一定已死锁',
        '安全状态一定无死锁，不安全状态可能死锁',
        '安全状态可能死锁，不安全状态一定死锁',
        '两者没有关系',
      ],
      answer: 1,
      explain: '安全状态一定能找到安全序列，故必然无死锁；不安全状态只是可能进入死锁，未必已经死锁。',
      syllabusId: 'C-OS-02-22',
    },
    {
      id: 'q3',
      stem: '安全性检查的每一轮，系统如何推进？',
      options: [
        '随机选择一个进程运行',
        '选择 Need 最大的进程运行',
        '从编号小到大找到第一个 Need[i] ≤ Work 的进程，回收其 Allocation 后继续',
        '只检查 Available 是否大于 0',
      ],
      answer: 2,
      explain:
        '安全性检查按约定顺序扫描，找到可满足的进程后假定其完成，Work += Allocation[i]，再继续下一轮，直到全部完成或无法推进。',
      syllabusId: 'C-OS-02-22',
    },
  ],
};