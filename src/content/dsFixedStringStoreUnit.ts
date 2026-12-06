import type { UnitContent } from './types';

const STARTER = `// 定长顺序存储的串：底层是一块容量为 cap 的定长数组。
// 在位置 pos（0-based，越界时夹到 [0, s.length]）插入子串 t，
// 若插入后长度超过 cap，只能截断保留前 cap 个字符（定长存储不能动态扩容）。
// 返回插入并截断后的字符串。
function solve(s, cap, pos, t) {
  // TODO: 先夹紧插入位置，再拼接，最后按 cap 截断
  return '';
}
`;

export const dsFixedStringStoreUnit: UnitContent = {
  id: 'ds-fixed-string-store',
  title: '串的存储结构：定长顺序存储',
  course: '数据结构',
  chapter: '串',
  level: 'basic',
  summary:
    '串的定长顺序存储用一组地址连续的定长存储单元依次存放串的字符，通常把串长单独保存或用结束符标记。它的容量在定义时就固定，插入导致超长时只能截断，不能像堆分配存储那样动态扩容。',
  syllabus: [
    {
      syllabusId: 'C-DS-04-02',
      text: '串的存储结构：定长顺序存储、堆分配存储、块链存储',
    },
  ],
  explain: {
    paragraphs: [
      '串是零个或多个字符组成的有限序列。定长顺序存储把串的字符连续存放在一个定长数组里，数组容量在定义时确定，例如 C 语言的 char s[MAXLEN]。为了知道串在哪里结束，可以额外保存串长，也可以在末尾放一个不会出现的结束符。',
      '定长顺序存储的优点是结构简单、随机访问第 i 个字符的时间为 O(1)，存储密度高；缺点是容量固定。当插入、连接等操作使串长超过容量时，超出部分只能被截断，否则就会越界写内存。因此实现插入时必须先判断剩余空间。',
      '堆分配存储同样使用连续空间，但串的存储空间是在运行时按需 malloc/new 出来的，容量可以随串长调整；块链存储则把串分成若干块，用链表连接，插入删除灵活但失去随机访问。三者对比是 408 的常考点。',
      '定长顺序串插入的典型过程是：检查 pos 是否合法并夹紧到 [0, 串长]；把 pos 之后的字符整体后移，为子串腾出位置；写入子串；若新长度超过容量，则只保留前 cap 个字符。移动元素的数量与插入位置有关。',
      '本题把“容量固定、超长截断”这一核心约束做成可运行的练习：你需要正确处理插入位置越界、空串、空子串以及插入后溢出截断等情况。',
    ],
    points: [
      '定长顺序存储用连续定长数组存字符，容量在定义时固定。',
      '串长可单独保存，也可用结束符标记。',
      '随机访问第 i 个字符为 O(1)，存储密度高。',
      '插入超长时只能截断，不能动态扩容。',
      '堆分配存储可动态调整容量；块链存储插入灵活但无随机访问。',
    ],
  },
  viz: 'array',
  vizData: {
    cells: [97, 98, 99, 0, 0],
    steps: [
      {
        text: '定长数组容量 5，串 "abc" 占前 3 格，后 2 格空闲。',
        cells: [97, 98, 99, 0, 0],
        highlight: [0, 1, 2],
      },
      {
        text: '在 pos=1 插入 "XY"：先把 b、c 后移，腾出位置。',
        cells: [97, 0, 98, 99, 0],
        highlight: [1, 2, 3],
      },
      {
        text: '写入 X、Y 后长度为 5，恰好放得下，结果 "aXYbc"。',
        cells: [97, 88, 89, 98, 99],
        highlight: [1, 2],
      },
      {
        text: '若容量只有 4，则插入后必须截断，末尾的 c 被丢弃。',
        cells: [97, 88, 89, 98, 0],
        highlight: [0, 1, 2, 3],
      },
      {
        text: '定长存储不能扩容，超长部分只能截断，这是与堆分配存储的关键区别。',
        cells: [97, 88, 89, 98, 0],
        highlight: [4],
      },
    ],
  },
  exercise: {
    kind: 'function',
    id: 'ds-fixed-string-store-01',
    title: '定长顺序串的插入与截断',
    statement:
      '实现 solve(s, cap, pos, t)，模拟容量为 cap 的定长顺序串在位置 pos 插入子串 t。' +
      'pos 为 0-based，若 pos < 0 视为 0，若 pos > s.length 视为 s.length。' +
      '插入后若总长度超过 cap，只能截断保留前 cap 个字符；cap 小于等于 0 时返回空串。' +
      '返回最终得到的字符串。例如 solve("abc", 5, 1, "XY") 返回 "aXYbc"；solve("abc", 4, 1, "XY") 返回 "aXYb"。',
    entry: 'solve',
    starter: STARTER,
    language: 'js',
    tests: [
      { name: '容量充足时正常插入', args: ['abc', 5, 1, 'XY'], expected: 'aXYbc' },
      { name: '插入后超长需要截断', args: ['abc', 4, 1, 'XY'], expected: 'aXYb' },
      { name: '在末尾插入也受容量限制', args: ['abc', 3, 3, 'Z'], expected: 'abc' },
      { name: '在头部插入', args: ['abc', 6, 0, 'XY'], expected: 'XYabc' },
      { name: '空串插入后正好填满', args: ['', 4, 0, 'abcd'], expected: 'abcd' },
      { name: '空串插入后溢出截断', args: ['', 3, 0, 'abcd'], expected: 'abc' },
      { name: '位置为负时夹到 0', args: ['abc', 5, -5, 'Z'], expected: 'Zabc' },
      { name: '位置过大时夹到串尾', args: ['abc', 5, 99, 'Z'], expected: 'abcZ' },
      { name: '插入空子串保持不变', args: ['abc', 5, 1, ''], expected: 'abc' },
    ],
    hints: [
      '先用 Math.max(0, Math.min(pos, s.length)) 夹紧插入位置。',
      '拼接：s.slice(0, p) + t + s.slice(p)。',
      '若 cap <= 0 返回空串，否则用 slice(0, cap) 截断。',
      '定长存储的关键约束是“只能截断、不能扩容”。',
    ],
  },
  quiz: [
    {
      id: 'ds-fixed-string-store-q1',
      stem: '串的定长顺序存储的主要缺点是？',
      options: ['不能随机访问', '存储密度低', '容量固定，插入超长时只能截断', '必须使用链表'],
      answer: 2,
      explain: '定长顺序存储容量在定义时固定，串变长超过容量时只能截断；随机访问恰恰是它的优点。',
      syllabusId: 'C-DS-04-02',
    },
    {
      id: 'ds-fixed-string-store-q2',
      stem: '容量为 4 的定长串 "abc" 在位置 1 插入 "XY"，正确结果是？',
      options: ['aXYbc', 'aXYb', 'XYabc', 'abcXY'],
      answer: 1,
      explain: '插入后为 "aXYbc"（长度 5），超过容量 4，只能保留前 4 个字符 "aXYb"。',
      syllabusId: 'C-DS-04-02',
    },
    {
      id: 'ds-fixed-string-store-q3',
      stem: '与定长顺序存储相比，堆分配存储的特点是？',
      options: [
        '容量固定，不能改变',
        '运行时按需分配，容量可随串长调整',
        '只能存储空串',
        '必须用块链连接',
      ],
      answer: 1,
      explain: '堆分配存储仍在运行时申请连续空间，但容量可按串长动态调整，因此不像定长存储那样只能截断。',
      syllabusId: 'C-DS-04-02',
    },
  ],
};