import type { UnitContent } from './types';

const STARTER = `// 静态链表用数组模拟链表。nodes[i] = { data, next }：
//   next >= 0   指向下一结点的数组下标；
//   next === -1 表示链表结束（NULL）；
//   next === -2 表示该位置空闲（未使用）。
// nodes[0] 为头结点（data 忽略，next 指向第一个真实元素）。
// 请在【第 pos 个真实元素之前】插入值为 value 的新结点（pos 从 0 开始，pos 等于表长表示追加到末尾）：
//   1) 从下标 1 起找到第一个 next === -2 的空闲结点作为新结点；
//   2) 从表头走 pos 步定位前驱，把新结点链入（新结点.next = 前驱.next，前驱.next = 新结点下标）；
//   3) 返回插入后从表头沿 next 遍历得到的 data 序列。
function solve(nodes, value, pos) {
  // TODO: 找到空闲结点、定位前驱、修改 next 指针链入，再从头遍历输出 data
  return [];
}
`;

export const dsStaticLinkedListUnit: UnitContent = {
  id: 'ds-static-linked-list',
  title: '静态链表：用数组模拟链式存储',
  course: '数据结构',
  chapter: '线性表',
  level: 'advanced',
  summary:
    '静态链表用数组模拟链表：在数组中为每个结点分配一个位置，结点包含 data（数据）与 next（下一结点在数组中的下标），用下标代替指针把结点串成链。通常约定下标 0 的元素作头结点，next === -1 表示链尾，next === -2（或其它约定）标记空闲位。插入/删除只改下标、无需移动元素，适合不支持指针的环境，但容量固定、需预先分配连续空间。',
  syllabus: [
    {
      syllabusId: 'C-DS-02-12',
      text: '静态链表：用数组模拟链表，next 存数组下标，0 号作头结点',
    },
  ],
  explain: {
    paragraphs: [
      '静态链表用数组模拟链表的链式存储：在数组中为每个结点分配一个位置，结点包含两个域——data 存放数据，next 存放下一结点在数组中的下标。它用「数组下标」代替「指针」，把散落在数组各处的结点串成一条链。这种结构适合不支持指针的语言（如早期的 BASIC、Fortran），也便于在预分配的连续空间里实现链式存储。',
      '通常约定数组下标 0 的元素作头结点（data 域不使用），头结点的 next 指向第一个真实元素；next === -1（NULL）表示链尾；next === -2 之类的特殊值用来标记该位置空闲、可被回收重用。链表最后一个真实元素的 next 为 -1。遍历时必须沿 next 下标一格一格地跳，不能按数组的自然顺序读取。',
      '插入的过程分三步：先从下标 1 起扫描，找到第一个 next === -2 的空闲结点作为新结点；再从头结点出发走 pos 步定位插入位置的前驱 prev；最后令「新结点.next = prev.next」，再「prev.next = 新结点下标」，把新结点链入。删除则让前驱的 next 跳过被删结点，并把被删结点的 next 置为 -2 回收为空闲。',
      '与动态链表相比，静态链表插入/删除只需修改下标、不必移动元素，这是它继承自链表的最大优点；代价是必须一次性预分配整段空间、容量固定不能动态扩容，且寻找空闲结点需要扫描数组。它与顺序表恰好相反：顺序表按下标随机访问方便但插入删除要移动元素，静态链表插入删除方便但要沿 next 跳转访问。',
      '408 常考静态链表的结构定义、头结点位置（下标 0）、判空条件（head.next === -1），以及插入删除时 next 指针的修改顺序。易错点是用数组顺序而非 next 链去遍历，或把 next 当成真实内存地址。',
    ],
    points: [
      '静态链表用数组模拟链表：结点含 data 与 next，next 存下一结点的数组下标。',
      '通常约定下标 0 作头结点；next === -1 表链尾，next === -2 标记空闲位。',
      '插入：找空闲结点→定位前驱→新结点.next=前驱.next、前驱.next=新结点下标。',
      '插入/删除只改下标不移动元素，但容量固定、找空闲位需扫描数组。',
      '带头结点时判空条件为 head.next === -1；遍历必须沿 next 跳转。',
    ],
  },
  viz: 'array',
  vizData: {
    cells: [2, -2, 4, -2, -1],
    steps: [
      {
        text: '初始静态链表：nodes = [头(next=2), 空闲, {10,next=4}, 空闲, {20,next=-1}]（cells 显示各结点 next，-2 为空闲）。从头遍历得 [10,20]。',
        cells: [2, -2, 4, -2, -1],
        highlight: [0, 2, 4],
      },
      {
        text: '在值 10 之后插入 15：从下标 1 起找到第一个空闲结点（next=-2）下标 1 作为新结点。',
        cells: [2, -2, 4, -2, -1],
        highlight: [1],
      },
      {
        text: '从头结点 0 走 pos=1 步到下标 2（值 10）作前驱：新结点 1.next = 4，前驱 2.next = 1。',
        cells: [2, 4, 1, -2, -1],
        highlight: [1, 2],
      },
      {
        text: '沿 next 遍历：0 → 2(10) → 1(15) → 4(20) → -1，得到 [10,15,20]。',
        cells: [2, 4, 1, -2, -1],
        highlight: [0, 2, 1, 4],
      },
    ],
  },
  exercise: {
    kind: 'function',
    id: 'ds-static-linked-list-01',
    title: '静态链表的插入与遍历',
    statement:
      '用数组模拟的静态链表 nodes：每个元素形如 { data, next }，next ≥ 0 指向下一结点的数组下标，next === -1 表示链尾，next === -2 表示该位置空闲；nodes[0] 为头结点（data 忽略，next 指向第一个真实元素）。实现 solve(nodes, value, pos)：在第 pos 个真实元素之前插入值为 value 的新结点（pos 从 0 开始，pos 等于表长表示追加到末尾）。插入步骤：从下标 1 起找第一个 next === -2 的空闲结点作新结点；从头结点走 pos 步定位前驱 prev；令新结点.next = prev.next、prev.next = 新结点下标。最后返回插入后从表头沿 next 遍历得到的 data 序列。题目保证数组总有空闲结点、pos 不越界。',
    entry: 'solve',
    starter: STARTER,
    language: 'js',
    tests: [
      {
        name: '中间插入',
        args: [
          [
            { data: null, next: 2 },
            { data: null, next: -2 },
            { data: 10, next: 4 },
            { data: null, next: -2 },
            { data: 20, next: -1 },
          ],
          15,
          1,
        ],
        expected: [10, 15, 20],
      },
      {
        name: '表头插入',
        args: [
          [
            { data: null, next: 2 },
            { data: null, next: -2 },
            { data: 10, next: 4 },
            { data: null, next: -2 },
            { data: 20, next: -1 },
          ],
          5,
          0,
        ],
        expected: [5, 10, 20],
      },
      {
        name: '表尾追加',
        args: [
          [
            { data: null, next: 2 },
            { data: null, next: -2 },
            { data: 10, next: 4 },
            { data: null, next: -2 },
            { data: 20, next: -1 },
          ],
          30,
          2,
        ],
        expected: [10, 20, 30],
      },
      {
        name: '空表插入',
        args: [
          [
            { data: null, next: -1 },
            { data: null, next: -2 },
          ],
          7,
          0,
        ],
        expected: [7],
      },
      {
        name: '单元素链表之后插入',
        args: [
          [
            { data: null, next: 1 },
            { data: 5, next: -1 },
            { data: null, next: -2 },
          ],
          8,
          1,
        ],
        expected: [5, 8],
      },
      {
        name: '较长链表中间插入',
        args: [
          [
            { data: null, next: 1 },
            { data: 10, next: 3 },
            { data: null, next: -2 },
            { data: 30, next: 5 },
            { data: null, next: -2 },
            { data: 50, next: -1 },
            { data: null, next: -2 },
          ],
          40,
          2,
        ],
        expected: [10, 30, 40, 50],
      },
    ],
    hints: [
      '从下标 1 开始扫描，第一个 next === -2 的结点就是可复用的空闲结点。',
      '定位前驱：prev 从 0（头结点）出发，循环 pos 次执行 prev = nodes[prev].next。',
      '链入顺序：先 nodes[newIdx].next = nodes[prev].next，再 nodes[prev].next = newIdx。',
    ],
  },
  quiz: [
    {
      id: 'ds-static-linked-list-q1',
      stem: '静态链表中每个结点的 next 域存放的是？',
      options: ['下一结点在内存中的真实地址', '下一结点在数组中的下标', '结点自身的数据值', '前驱结点在数组中的下标'],
      answer: 1,
      explain:
        '静态链表用数组模拟链表，next 存放的是下一结点在数组中的下标，而不是真实的内存地址，用下标代替指针把结点串成链。',
      syllabusId: 'C-DS-02-12',
    },
    {
      id: 'ds-static-linked-list-q2',
      stem: '带头结点的静态链表通常把哪个数组元素作为头结点？',
      options: ['最后放入元素的结点', '下标 0 的元素', '下标 1 的元素', 'data 最大的结点'],
      answer: 1,
      explain:
        '通常约定下标 0 的元素作为头结点，它的 data 域不使用，next 指向第一个真实元素，便于统一处理表头插入与删除。',
      syllabusId: 'C-DS-02-12',
    },
    {
      id: 'ds-static-linked-list-q3',
      stem: '带头结点的静态链表（next 用 -1 表示 NULL）判空的条件是？',
      options: ['head.data === -1', 'head.next === -1', 'head.next === 0', '数组长度 === 0'],
      answer: 1,
      explain:
        '头结点的 next 指向第一个真实元素，若 head.next === -1（NULL）说明表头之后没有元素，链表为空。',
      syllabusId: 'C-DS-02-12',
    },
  ],
};