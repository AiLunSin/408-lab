import type { UnitContent } from './types';

const STARTER = `// 共享栈：容量为 capacity 的一维数组，栈0从下标 0 向右增长，栈1从下标 capacity-1 向左增长。
// ops：操作序列，元素形如
//   { op: 'push', stack: 0|1, value }  入栈
//   { op: 'pop',  stack: 0|1 }         出栈
//   { op: 'peek', stack: 0|1 }         取栈顶
// 返回每次操作的执行结果数组：
//   push 成功返回 'ok'，栈满返回 'overflow'；
//   pop  成功返回被弹出的值，空栈返回 'underflow'；
//   peek 成功返回栈顶值，空栈返回 'empty'。
function solve(capacity, ops) {
  // TODO: 栈0栈顶 top0 初值 -1，栈1栈顶 top1 初值 capacity；
  //       栈满条件 top0 + 1 === top1，据此完成 push / pop / peek。
  return [];
}
`;

export const dsSharedStackUnit: UnitContent = {
  id: 'ds-shared-stack',
  title: '共享栈：两栈共用一片存储空间',
  course: '数据结构',
  chapter: '栈、队列和数组',
  level: 'advanced',
  summary:
    '共享栈让两个栈共用同一个一维数组：栈0的栈底在下标 0、向右增长，栈1的栈底在下标 n-1、向左增长，两栈向中间靠拢。栈0栈顶指针 top0 初值 -1，栈1栈顶指针 top1 初值 n，当 top0 + 1 === top1 时两栈之间只剩一个空槽，即为栈满。它提高了空间利用率、降低了单栈上溢的概率。',
  syllabus: [
    {
      syllabusId: 'C-DS-03-03',
      text: '共享栈：两栈共用一维数组，栈底分设两端，栈满条件 top0+1==top1',
    },
  ],
  explain: {
    paragraphs: [
      '共享栈是让两个栈共用同一个一维数组的存储结构：把数组的两端分别作为两个栈的栈底，栈0从下标 0 向高位（右侧）增长，栈1从下标 n-1 向低位（左侧）增长，两个栈向中间靠拢，直到它们的栈顶相遇为止。这样两栈可以在总量固定的前提下此消彼长地占用空间。',
      '两个栈顶指针的初始值很关键：栈0的 top0 初始为 -1（表示栈空，栈顶在数组左端外侧），栈1的 top1 初始为 n（表示栈空，栈顶在数组右端外侧）。入栈栈0时先 top0++ 再写入 data[top0]；入栈栈1时先 top1-- 再写入 data[top1]。出栈顺序相反。栈0为空的条件是 top0 === -1，栈1为空的条件是 top1 === n。',
      '判断栈满不能简单写成 top0 === top1：真正无法再容纳任何新元素，是在两栈顶之间只剩下一个空槽的时候，即 top0 + 1 === top1。此时无论向哪个栈入栈都会越界。如果把栈满条件错写成 top0 === top1，就会放过最后一个空槽被两个栈同时争用的情形，造成越界或覆盖。',
      '共享栈的优点是提高存储空间利用率、降低某个栈单独上溢的概率——当两个栈的元素总数较稳定、但各自数量波动较大时尤其划算，不必为每个栈都预留最坏情况的容量。缺点是仍需一次性预分配整段连续空间、容量固定，且单次入栈/出栈的时间复杂度仍是 O(1)，并未变快。',
      '408 选择题常考两点：栈顶指针的初值（top0=-1、top1=n）与栈满条件（top0+1===top1）。还要能辨析共享栈与两个独立数组的区别：前者空间按需互相让渡，后者各自固定、互不通用。',
    ],
    points: [
      '共享栈 = 一个一维数组 + 两个栈底分设两端、向中间增长。',
      '栈0：top0 初值 -1、向右增长；栈1：top1 初值 n、向左增长。',
      '栈满条件是 top0 + 1 === top1（只剩一个空槽），不是 top0 === top1。',
      '栈0空判定 top0 === -1，栈1空判定 top1 === n；单次操作仍 O(1)。',
      '优势是提高空间利用率、降低单栈上溢概率，代价是容量固定、需连续空间。',
    ],
  },
  viz: 'array',
  vizData: {
    cells: [0, 0, 0, 0, 0],
    steps: [
      {
        text: '初始：容量 5，top0 = -1、top1 = 5，两栈皆空（0 表示空槽）。',
        cells: [0, 0, 0, 0, 0],
        highlight: [],
      },
      {
        text: 'push 栈0 值 1：top0 变为 0，写入下标 0。',
        cells: [1, 0, 0, 0, 0],
        highlight: [0],
      },
      {
        text: 'push 栈1 值 9：top1 变为 4，写入下标 4。',
        cells: [1, 0, 0, 0, 9],
        highlight: [4],
      },
      {
        text: 'push 栈0 值 2：top0 = 1，写入下标 1，此时 top0+1 = 2 < top1 = 4。',
        cells: [1, 2, 0, 0, 9],
        highlight: [1],
      },
      {
        text: 'push 栈1 值 8：top1 = 3，写入下标 3，中间只剩下标 2 一个空槽。',
        cells: [1, 2, 0, 8, 9],
        highlight: [3],
      },
      {
        text: 'push 栈0 值 3：top0 = 2，写入下标 2，此时 top0+1 = 3 === top1，两栈恰好填满。',
        cells: [1, 2, 3, 8, 9],
        highlight: [2],
      },
      {
        text: '再 push 栈1 值 7：top0+1 === top1 已达栈满，返回 overflow，无法写入。',
        cells: [1, 2, 3, 8, 9],
        highlight: [2, 3],
      },
    ],
  },
  exercise: {
    kind: 'function',
    id: 'ds-shared-stack-01',
    title: '模拟共享栈的入栈、出栈与取栈顶',
    statement:
      '共享栈把两个栈放在同一个大小为 capacity 的数组里：栈0从下标 0 向右增长（栈顶 top0 初值 -1），栈1从下标 capacity-1 向左增长（栈顶 top1 初值 capacity），栈满条件为 top0 + 1 === top1。实现 solve(capacity, ops)，按顺序执行操作并返回每次操作的结果：push 成功返回字符串 "ok"，栈满返回 "overflow"；pop 成功返回被弹出的数值，空栈返回 "underflow"；peek 成功返回栈顶数值，空栈返回 "empty"（操作对象由 op.stack 指明是 0 号还是 1 号栈，取值为 0 或 1）。',
    entry: 'solve',
    starter: STARTER,
    language: 'js',
    tests: [
      {
        name: '两栈填满后溢出',
        args: [
          4,
          [
            { op: 'push', stack: 0, value: 1 },
            { op: 'push', stack: 1, value: 2 },
            { op: 'push', stack: 0, value: 3 },
            { op: 'push', stack: 1, value: 4 },
            { op: 'push', stack: 0, value: 5 },
          ],
        ],
        expected: ['ok', 'ok', 'ok', 'ok', 'overflow'],
      },
      {
        name: '栈0后进先出',
        args: [
          4,
          [
            { op: 'push', stack: 0, value: 10 },
            { op: 'push', stack: 0, value: 20 },
            { op: 'pop', stack: 0 },
            { op: 'peek', stack: 0 },
            { op: 'pop', stack: 0 },
            { op: 'pop', stack: 0 },
          ],
        ],
        expected: ['ok', 'ok', 20, 10, 10, 'underflow'],
      },
      {
        name: '栈1后进先出',
        args: [
          5,
          [
            { op: 'push', stack: 1, value: 1 },
            { op: 'push', stack: 1, value: 2 },
            { op: 'pop', stack: 1 },
            { op: 'pop', stack: 1 },
            { op: 'pop', stack: 1 },
          ],
        ],
        expected: ['ok', 'ok', 2, 1, 'underflow'],
      },
      {
        name: '两栈皆空时的取栈顶',
        args: [
          3,
          [
            { op: 'peek', stack: 0 },
            { op: 'peek', stack: 1 },
          ],
        ],
        expected: ['empty', 'empty'],
      },
      {
        name: '先满再弹再入',
        args: [
          2,
          [
            { op: 'push', stack: 0, value: 1 },
            { op: 'push', stack: 1, value: 2 },
            { op: 'push', stack: 0, value: 3 },
            { op: 'pop', stack: 1 },
            { op: 'push', stack: 0, value: 3 },
          ],
        ],
        expected: ['ok', 'ok', 'overflow', 2, 'ok'],
      },
      {
        name: '容量为1的边界',
        args: [
          1,
          [
            { op: 'push', stack: 0, value: 1 },
            { op: 'push', stack: 1, value: 2 },
            { op: 'pop', stack: 0 },
            { op: 'pop', stack: 1 },
          ],
        ],
        expected: ['ok', 'overflow', 1, 'underflow'],
      },
    ],
    hints: [
      '用 top0 与 top1 两个指针维护两栈栈顶，top0 初值 -1、top1 初值 capacity。',
      '入栈前先判断 top0 + 1 === top1，为真即栈满，返回 "overflow"。',
      '栈0入栈 top0++ 后写 data[top0]，栈1入栈 top1-- 后写 data[top1]；出栈方向相反。',
    ],
  },
  quiz: [
    {
      id: 'ds-shared-stack-q1',
      stem: '共享栈的栈满条件（两栈向中间增长）是？',
      options: ['top0 === top1', 'top0 + 1 === top1', 'top0 === top1 + 1', 'top0 + top1 === n'],
      answer: 1,
      explain:
        '栈0栈顶 top0 从 -1 向右增、栈1栈顶 top1 从 n 向左减，当两栈顶之间只剩一个空槽时 top0 + 1 === top1，此时即为栈满。',
      syllabusId: 'C-DS-03-03',
    },
    {
      id: 'ds-shared-stack-q2',
      stem: '共享栈中栈0与栈1的栈底位置及增长方向通常是？',
      options: [
        '栈0底在下标 0 向右增长，栈1底在下标 n-1 向左增长',
        '栈0底在下标 n-1 向左增长，栈1底在下标 0 向右增长',
        '两栈都从下标 0 向同一方向增长',
        '两栈都从数组中间向两端增长',
      ],
      answer: 0,
      explain:
        '经典共享栈把两栈栈底分设数组两端：栈0从下标 0 向右增长，栈1从下标 n-1 向左增长，两栈向中间靠拢以共享空间。',
      syllabusId: 'C-DS-03-03',
    },
    {
      id: 'ds-shared-stack-q3',
      stem: '与为每个栈各分配一个固定大小数组相比，共享栈的主要优势是？',
      options: [
        '减小单次入栈/出栈的时间复杂度',
        '提高存储空间利用率、降低单栈上溢的概率',
        '使两个栈都能随机访问任意元素',
        '允许两个栈的元素互相覆盖',
      ],
      answer: 1,
      explain:
        '共享栈让两栈共享一段连续空间、随需此消彼长，从而提高空间利用率并降低某一栈单独上溢的可能；但基本操作的时间复杂度仍为 O(1)，并没有变快。',
      syllabusId: 'C-DS-03-03',
    },
  ],
};