import type { UnitContent } from './types';

const STARTER = `// 链栈模拟：栈顶在表头，push 用头插法，pop 删除表头结点。
// ops 是操作数组：['push', x] 入栈、['pop'] 出栈、['top'] 取栈顶、['size'] 取元素个数。
// 返回所有 top / size 查询的结果（按出现顺序）；空栈的 top 返回 -1，空栈 pop 忽略。
function solve(ops) {
  // TODO: 用数组末尾模拟链栈表头，依次执行各操作并收集查询结果
  return [];
}
`;

export const dsLinkedStackUnit: UnitContent = {
  id: 'ds-linked-stack',
  title: '链栈：以单链表实现的后进先出结构',
  course: '数据结构',
  chapter: '栈和队列',
  level: 'basic',
  summary:
    '链栈用单链表实现栈，通常让栈顶位于表头：入栈即头插法插入新结点，出栈即删除表头结点，两者都在 O(1) 内完成。链栈一般不存在栈满问题（除非内存耗尽），但每个结点需要额外指针域，且不能随机访问，只能从栈顶逐层访问。',
  syllabus: [
    {
      syllabusId: 'C-DS-03-04',
      text: '链栈：用单链表实现栈，头插法入栈，栈顶在表头',
    },
  ],
  explain: {
    paragraphs: [
      '栈是只允许在一端（栈顶）进行插入和删除的线性表，遵循后进先出（LIFO）原则。顺序栈用一段连续空间加一个栈顶指针实现；链栈则用单链表实现，不需要预先分配固定容量，结点在需要时才申请。',
      '链栈的常见组织方式是“栈顶在表头”：头指针 top 指向第一个结点，该结点就是栈顶元素。入栈（push）执行头插法：新建结点，让其 next 指向原栈顶，再让 top 指向新结点。出栈（pop）删除表头结点：保存栈顶元素，令 top 指向 next，释放原结点。两种操作都只改动常数个指针，时间复杂度为 O(1)。',
      '因为链栈按需申请结点，通常不存在“栈满”问题，只有内存耗尽时才会失败；这是它相对顺序栈的优势。代价是每个结点都要存一个 next 指针，空间开销比顺序栈大，且无法像数组那样随机访问第 i 个元素，只能从栈顶沿链逐层访问，所以按位置访问是 O(n)。',
      '链栈也有不带表头结点和带表头结点两种写法。带表头结点时，头结点的 next 指向栈顶元素，入栈、出栈逻辑更统一，空栈判断为 head.next === null；不带表头结点时，空栈判断为 top === null。408 选择题常考“栈顶指针位置”“入栈出栈指针变化”“是否栈满”等细节。',
      '与顺序栈对比：顺序栈实现简单、可随机访问、但要预分配容量并处理上溢；链栈容量灵活、无栈满（除内存耗尽）、但指针开销大且不能随机访问。二者逻辑结构相同，都是受限的线性表，只是存储结构不同。',
    ],
    points: [
      '链栈用单链表实现，栈顶通常位于表头，头指针即栈顶指针。',
      '入栈采用头插法，出栈删除表头结点，时间复杂度均为 O(1)。',
      '链栈一般无栈满问题（内存耗尽除外），但每个结点有指针开销。',
      '链栈不能随机访问，按位置访问需要从栈顶逐层走，O(n)。',
      '带表头结点时，空栈判据为 head.next === null。',
    ],
  },
  viz: 'array',
  vizData: {
    cells: [3, 2, 1],
    steps: [
      {
        text: '空链栈：top 指向 null，栈中没有任何元素。',
        cells: [],
        highlight: [],
      },
      {
        text: "push 1：头插法新建结点 1，栈变为 [1]（左侧为栈顶）。",
        cells: [1],
        highlight: [0],
      },
      {
        text: 'push 2：新结点指向原栈顶，栈变为 [2, 1]。',
        cells: [2, 1],
        highlight: [0],
      },
      {
        text: 'push 3：栈变为 [3, 2, 1]，栈顶元素是 3。',
        cells: [3, 2, 1],
        highlight: [0],
      },
      {
        text: 'pop：删除表头结点 3，栈回到 [2, 1]，新的栈顶是 2。',
        cells: [2, 1],
        highlight: [0],
      },
    ],
  },
  exercise: {
    kind: 'function',
    id: 'ds-linked-stack-01',
    title: '模拟链栈的入栈、出栈与查询',
    statement:
      "实现 solve(ops)。ops 是操作数组，每个操作为：['push', x] 表示把整数 x 入栈；['pop'] 表示出栈；['top'] 表示读取栈顶元素但不出栈；['size'] 表示读取当前元素个数。" +
      '请按顺序执行所有操作，返回所有 top 与 size 查询的结果数组（按出现顺序）。约定：空栈执行 top 返回 -1，空栈执行 pop 直接忽略（不报错、不影响后续）。' +
      "例如 [['push',1],['push',2],['top'],['pop'],['size']] 返回 [2, 1]。",
    entry: 'solve',
    starter: STARTER,
    language: 'js',
    tests: [
      { name: '没有查询操作返回空数组', args: [[['push', 1]]], expected: [] },
      { name: '连续入栈后取栈顶', args: [[['push', 1], ['push', 2], ['top']]], expected: [2] },
      { name: '出栈后栈顶回退', args: [[['push', 1], ['push', 2], ['pop'], ['top']]], expected: [1] },
      { name: '空栈 size 为 0', args: [[['size']]], expected: [0] },
      { name: '空栈 top 返回 -1', args: [[['top']]], expected: [-1] },
      { name: '空栈 pop 被忽略', args: [[['pop'], ['pop'], ['size']]], expected: [0] },
      { name: '入栈出栈混合统计', args: [[['push', 5], ['push', 6], ['push', 7], ['pop'], ['size'], ['top']]], expected: [2, 6] },
      {
        name: '先出栈再入栈并多次查询',
        args: [[['push', 9], ['push', 8], ['pop'], ['pop'], ['top'], ['push', 4], ['size'], ['top']]],
        expected: [-1, 1, 4],
      },
    ],
    hints: [
      '用一个普通数组模拟单链表头插：栈顶放在数组末尾，push 即 arr.push，pop 即 arr.pop。',
      'top 查询用 arr[arr.length - 1]，空栈时返回 -1。',
      'pop 空栈时先判断长度，长度大于 0 才弹出，绝不抛异常。',
    ],
  },
  quiz: [
    {
      id: 'ds-linked-stack-q1',
      stem: '链栈采用头插法入栈时，栈顶指针指向？',
      options: ['链表尾结点', '链表的第一个结点（表头）', '头结点的前驱', '随插入位置随机变化'],
      answer: 1,
      explain: '链栈通常让栈顶位于表头，头指针就是栈顶指针；头插法让新结点成为第一个结点，所以栈顶始终在表头。',
      syllabusId: 'C-DS-03-04',
    },
    {
      id: 'ds-linked-stack-q2',
      stem: '与顺序栈相比，链栈的主要特点是什么？',
      options: [
        '存在固定的上溢问题',
        '一般没有栈满问题，但有指针空间开销且不能随机访问',
        '可以 O(1) 随机访问第 i 个元素',
        '必须预分配固定大小的存储空间',
      ],
      answer: 1,
      explain: '链栈按需申请结点，一般无栈满问题（内存耗尽除外），但每个结点要存指针，且只能从栈顶沿链访问，不能随机存取。',
      syllabusId: 'C-DS-03-04',
    },
    {
      id: 'ds-linked-stack-q3',
      stem: '链栈出栈（删除栈顶）操作的时间复杂度是？',
      options: ['O(1)', 'O(log n)', 'O(n)', 'O(n²)'],
      answer: 0,
      explain: '栈顶在表头，出栈只需让栈顶指针指向下一个结点并释放原表头结点，是常数时间操作。',
      syllabusId: 'C-DS-03-04',
    },
  ],
};