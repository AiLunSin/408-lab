import type { UnitContent } from './types';

const STARTER = `// 用数组模拟单链表：values 为初始链表，ops 为插入/删除操作序列。
// insert：在 index 位置之前插入 value（0 表示头插，index 等于链表长度表示尾插）。
// delete：删除 index 位置的结点。index 越界的操作直接忽略，链表保持不变。
// 返回最终链表的值数组。
function solve(values, ops) {
  // TODO: 依次处理操作，注意头插、尾插、头删、尾删与越界边界
  return values.slice();
}
`;

export const linkedListInsertDeleteUnit: UnitContent = {
  id: 'ds-linked-list-insert-delete',
  title: '单链表的插入与删除',
  course: '数据结构',
  chapter: '线性表',
  level: 'advanced',
  summary:
    '单链表由数据域和指针域组成，逻辑相邻的结点物理上不必相邻。插入的关键是先让新结点指向后继、再让前驱指向新结点（先连后断）；删除的关键是找到前驱并保存待删结点，改指针后再释放。头插、尾插、头删、尾删和空表都是高频边界。',
  syllabus: [
    {
      syllabusId: 'C-DS-02-08',
      text: '单链表插入与删除：指针修改顺序、前驱查找、边界处理',
    },
  ],
  explain: {
    paragraphs: [
      '单链表的每个结点包含数据域 data 和指针域 next，next 指向逻辑上的后继结点。由于结点地址不连续，按序号访问必须从头指针出发沿 next 逐个移动，时间复杂度 O(n)；这也决定了插入、删除前必须先找到目标位置的前驱。',
      '在第 i 个位置插入新结点 s，标准顺序是：先令 s.next = p.next（新结点接上原后继），再令 p.next = s（前驱指向新结点）。这个“先连后断”的顺序不能反，否则先改 p.next 会丢失原后继链，造成断链。若带哨兵头结点，头插与中间插入可以用同一套代码，减少特判。',
      '删除第 i 个结点时，先令 p 指向待删结点的前驱，q = p.next，再执行 p.next = q.next，最后 free(q)。如果直接改指针却不保存 q，就无法释放被删结点，造成内存泄漏。删除尾结点同样需要前驱；删除头结点则要修改头指针本身。',
      '边界处理是单链表算法设计题的得分点：空表插入、在表头插入、在表尾插入、删除唯一结点、删除表头、删除表尾，以及 index 越界。考试中常要求就地操作、空间复杂度 O(1)，因此不能借助额外数组重建链表。',
      '本题用数组模拟链表的“逻辑顺序”，重点训练按位置插入/删除时的边界判断与前驱定位。真正写 C 代码时，还要区分头指针与头结点、检查 malloc 返回值、处理 free 后的悬空指针。力扣 203（移除链表元素）与 237（删除给定结点）是常见变形。',
    ],
    points: [
      '插入顺序：新结点先指向后继，再让前驱指向新结点，先连后断。',
      '删除顺序：先保存待删结点，再改前驱指针，最后释放结点。',
      '按序号插入/删除都要先找前驱，时间复杂度 O(n)。',
      '头结点可消除头插、头删的特判；空表与单结点表要单独验证。',
      'index 越界必须显式判断，不能直接访问不存在的结点。',
    ],
  },
  viz: 'array',
  vizData: {
    cells: [1, 2, 3, 0, 0],
    steps: [
      { text: '初始单链表：1 → 2 → 3，逻辑顺序存放在前三个格子。', cells: [1, 2, 3, 0, 0], highlight: [0, 1, 2] },
      { text: '头插 0：新结点指向原头结点 1，头指针改指新结点。', cells: [0, 1, 2, 3, 0], highlight: [0, 1] },
      { text: '在 2 之前插入 9：先找到前驱 0，令 9 指向 1，再让 0 指向 9。', cells: [0, 9, 1, 2, 3], highlight: [1, 2] },
      { text: '删除下标 2 的结点 1：前驱 9 直接指向后继 2，结点 1 被摘除。', cells: [0, 9, 2, 3, 0], highlight: [1, 2] },
      { text: '最终链表：0 → 9 → 2 → 3，所有修改都只改动指针。', cells: [0, 9, 2, 3, 0], highlight: [0, 1, 2, 3] },
    ],
  },
  exercise: {
    kind: 'function',
    id: 'ds-linked-list-insert-delete-01',
    title: '模拟单链表的按位置插入与删除',
    statement:
      "实现 solve(values, ops)：values 是链表初始值数组（按链表顺序），ops 是操作数组。每个操作是 {op:'insert', index, value} 或 {op:'delete', index}。insert 表示在第 index 个位置之前插入 value，index 从 0 开始，0 为头插，index 等于当前长度时为尾插；delete 表示删除第 index 个结点。index 越界的操作直接忽略。返回最终链表的值数组。",
    entry: 'solve',
    starter: STARTER,
    language: 'js',
    tests: [
      { name: '头插', args: [[1, 2, 3], [{ op: 'insert', index: 0, value: 0 }]], expected: [0, 1, 2, 3] },
      { name: '中间插入', args: [[1, 3], [{ op: 'insert', index: 1, value: 2 }]], expected: [1, 2, 3] },
      { name: '尾插', args: [[1, 2], [{ op: 'insert', index: 2, value: 3 }]], expected: [1, 2, 3] },
      { name: '头删', args: [[1, 2, 3], [{ op: 'delete', index: 0 }]], expected: [2, 3] },
      { name: '中间删除', args: [[1, 2, 3], [{ op: 'delete', index: 1 }]], expected: [1, 3] },
      { name: '尾删', args: [[1, 2, 3], [{ op: 'delete', index: 2 }]], expected: [1, 2] },
      {
        name: '连续插入与删除',
        args: [[1, 2, 3], [{ op: 'insert', index: 0, value: 9 }, { op: 'delete', index: 2 }]],
        expected: [9, 1, 3],
      },
      {
        name: '越界操作被忽略',
        args: [[1, 2], [{ op: 'delete', index: 5 }, { op: 'insert', index: -1, value: 7 }]],
        expected: [1, 2],
      },
      { name: '空表尾插', args: [[], [{ op: 'insert', index: 0, value: 5 }]], expected: [5] },
    ],
    hints: [
      '先复制一份 values，避免直接修改传入参数。',
      'insert 时合法的 index 范围是 0 到当前长度；delete 时合法的 index 范围是 0 到当前长度减 1。',
      '模拟前驱查找：删除 index 位置时，要操作的其实是 index 与前驱之间的指针。',
      '尾插和尾删不要写错成 index-1 或 index+1，先用小例子手工推演。',
    ],
  },
  quiz: [
    {
      id: 'q1',
      stem: '在单链表第 i 个位置插入新结点 s 时，正确的指针修改顺序是？',
      options: ['先改前驱指针，再连新结点后继', '先令 s.next = p.next，再令 p.next = s', '同时修改两个指针', '先释放后继结点再插入'],
      answer: 1,
      explain: '必须先让新结点接上原后继，再让前驱指向新结点；顺序反了会丢失原后继链。',
      syllabusId: 'C-DS-02-08',
    },
    {
      id: 'q2',
      stem: '单链表删除结点时，除了找到前驱 p，还必须做的是？',
      options: ['直接令 p.next = p.next.next 即可，无需保存', '先保存待删结点 q = p.next，再改指针并释放 q', '先释放前驱 p', '把待删结点数据清零即可'],
      answer: 1,
      explain: '先保存 q 才能在改完 p.next 后释放被删结点，否则会内存泄漏且产生悬空指针。',
      syllabusId: 'C-DS-02-08',
    },
    {
      id: 'q3',
      stem: '带哨兵头结点的单链表，与不带头结点的实现相比主要好处是？',
      options: ['查找更快，达到 O(1)', '可消除头插、头删的特判，统一操作', '不需要指针域', '一定更省空间'],
      answer: 1,
      explain: '头结点使所有位置都有前驱，头插、头删不必单独修改头指针，代码更统一。',
      syllabusId: 'C-DS-02-08',
    },
  ],
};