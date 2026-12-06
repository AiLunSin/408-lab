import type { UnitContent } from './types';

const STARTER = `// 循环单链表：n 个结点编号 0..n-1 依次链接，尾结点的 next 指回 0 号结点。
// 从 start 出发沿 next 指针走 steps 次（含起点共 steps+1 个结点）。
// 返回依次访问到的结点编号数组。
function solve(n, start, steps) {
  // TODO: 循环取模，记录经过的结点编号
  return [];
}
`;

export const dsCircularListUnit: UnitContent = {
  id: 'ds-circular-list',
  title: '循环链表：判空与遍历终止条件',
  course: '数据结构',
  chapter: '线性表',
  level: 'basic',
  summary:
    '循环链表把单链表的尾结点 next 指向头结点，使整条链首尾相接。它的判空条件与遍历终止条件都和普通单链表不同：遍历不能以 p === null 结束，而要以“回到起点”作为终止条件。',
  syllabus: [
    {
      syllabusId: 'C-DS-02-11',
      text: '循环链表：循环单链表与循环双链表，判空与遍历终止条件',
    },
  ],
  explain: {
    paragraphs: [
      '循环单链表在单链表的基础上，把最后一个结点的 next 指针由 null 改为指向头结点，于是整条链形成一个环。这样从任意结点出发都能沿着 next 指针走遍所有结点，适合需要反复扫描的场景，如约瑟夫环问题。',
      '带头结点的循环单链表判空条件是 head->next == head：头结点的 next 指向自己，说明环中只有头结点，没有实际数据结点。不带头结点时判空条件为 head == null；若只有一个结点，则该结点的 next 指向自己。',
      '循环单链表的遍历不能用 p == null 作为结束条件，因为链中不存在 null。正确做法是记录起始位置，当指针重新回到起点（或回到出发结点）时停止。对于带头结点的链表，通常从 head->next 出发，回到 head 时结束。',
      '循环双链表在此基础上让每个结点同时保存 prior 和 next，头结点的 prior 指向尾结点、尾结点的 next 指向头结点。循环双链表的判空条件同样是 head->next == head，但插入删除时可以更方便地同时维护前驱和后继。',
      '408 选择题常把循环链表与普通单链表对比：普通单链表访问前驱要从头扫描，循环单链表可以从任意结点绕一圈；普通单链表遍历以 null 结束，循环单链表以回到起点结束。循环链表并不改变单链表查找第 k 个结点仍需 O(k) 时间的本质。',
    ],
    points: [
      '循环单链表尾结点 next 指向头结点，整条链首尾相接。',
      '带头结点时判空条件为 head->next == head；不带头结点时为 head == null。',
      '遍历终止条件不是 p == null，而是指针回到起点。',
      '循环双链表头结点的 prior 指向尾结点，尾结点的 next 指向头结点。',
      '循环链表从任意结点出发都能遍历全表，适合约瑟夫环等循环扫描场景。',
    ],
  },
  viz: 'array',
  vizData: {
    cells: [0, 1, 2, 3, 4],
    steps: [
      {
        text: '5 个结点 0~4 构成循环单链表：0→1→2→3→4→0，尾结点 4 的 next 指回 0。',
        cells: [0, 1, 2, 3, 4],
        highlight: [4],
      },
      {
        text: '从 start=3 出发，第一次访问结点 3。',
        cells: [3],
        highlight: [0],
      },
      {
        text: '沿 next 走到 4，第二次访问结点 4。',
        cells: [3, 4],
        highlight: [1],
      },
      {
        text: '尾结点 4 的 next 指回头结点 0，第三次访问结点 0。',
        cells: [3, 4, 0],
        highlight: [2],
      },
      {
        text: '继续沿环前进得到 1。若要走满 steps 次，用 (start+k) mod n 计算，不会出现 null。',
        cells: [3, 4, 0, 1],
        highlight: [3],
      },
    ],
  },
  exercise: {
    kind: 'function',
    id: 'ds-circular-list-01',
    title: '循环链表遍历序列',
    statement:
      '实现 solve(n, start, steps)。n 个结点编号为 0 到 n-1，按编号顺序链接成循环单链表，即结点 i 的 next 是 (i+1) mod n。从编号 start 的结点出发，沿 next 指针走 steps 次，返回依次访问到的结点编号数组（包含起点，共 steps+1 个元素）。n ≥ 1，steps ≥ 0。',
    entry: 'solve',
    starter: STARTER,
    language: 'js',
    tests: [
      { name: '走满一圈', args: [5, 0, 4], expected: [0, 1, 2, 3, 4] },
      { name: '从中间出发并绕回', args: [5, 3, 3], expected: [3, 4, 0, 1] },
      { name: '只有一个结点', args: [1, 0, 0], expected: [0] },
      { name: '绕多圈', args: [3, 2, 5], expected: [2, 0, 1, 2, 0, 1] },
      { name: '步数为 0 只访问起点', args: [10, 9, 0], expected: [9] },
      { name: '两个结点交替', args: [2, 1, 3], expected: [1, 0, 1, 0] },
      { name: '恰好走两圈', args: [4, 0, 7], expected: [0, 1, 2, 3, 0, 1, 2, 3] },
      { name: '尾部出发跨过表尾', args: [6, 4, 2], expected: [4, 5, 0] },
    ],
    hints: [
      '循环链表的编号按 (start + k) mod n 前进。',
      '需要访问 steps+1 个结点，第 k 个结点编号为 (start + k) % n。',
      '循环链表不存在 null，不要用指针为空判断结束，而要用访问次数控制。',
    ],
  },
  quiz: [
    {
      id: 'ds-circular-list-q1',
      stem: '带头结点的循环单链表判空条件是？',
      options: ['head == null', 'head.next == null', 'head.next == head', 'head.next == head.next'],
      answer: 2,
      explain: '带头结点时，若头结点的 next 指向自己，说明链中只有头结点，没有数据结点，链表为空。',
      syllabusId: 'C-DS-02-11',
    },
    {
      id: 'ds-circular-list-q2',
      stem: '遍历循环单链表时，正确的终止条件是？',
      options: [
        '指针 p 变为 null',
        '指针 p 回到起始结点',
        '指针 p 的 next 为 null',
        '访问次数固定为 1 次',
      ],
      answer: 1,
      explain: '循环链表中没有 null，遍历必须记录起点，当指针重新回到起点时终止，否则会无限循环。',
      syllabusId: 'C-DS-02-11',
    },
    {
      id: 'ds-circular-list-q3',
      stem: '循环双链表相比循环单链表多出的便利是？',
      options: [
        '查找第 k 个结点变为 O(1)',
        '可以方便地访问前驱结点',
        '不再需要头结点',
        '遍历时不需要终止条件',
      ],
      answer: 1,
      explain: '循环双链表每个结点都有 prior 和 next，可以 O(1) 访问前驱；查找第 k 个结点仍需 O(k)。',
      syllabusId: 'C-DS-02-11',
    },
  ],
};