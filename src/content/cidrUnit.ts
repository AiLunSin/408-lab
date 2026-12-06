import type { UnitContent } from './types';

const STARTER = `// CIDR 最长前缀匹配：在路由表中查找与目标 IP 最匹配（前缀最长）的路由。
// 参数：ip 为四段数组（如 [192,168,1,130]），routes 为 [{ net: [a,b,c,d], len: n }]。
// 返回最长匹配路由的前缀长度；没有匹配返回 -1（len 为 0 的默认路由总能匹配）。
// TODO: 把 IP 与前缀长度转成 32 位掩码比较，保留最长的匹配。
function solve(ip, routes) {
  return -1;
}
`;

export const cidrUnit: UnitContent = {
  id: 'cn-cidr-lpm',
  title: 'CIDR 与最长前缀匹配',
  course: '计算机网络',
  chapter: '网络层',
  level: 'advanced',
  summary:
    'CIDR 用“网络前缀/前缀长度”表示地址块；转发表采用最长前缀匹配，从所有匹配的路由中选择前缀最长（最具体）的一条，/0 为默认路由。',
  syllabus: [
    { syllabusId: 'C-CN-04-09', text: 'CIDR 无分类编址与路由聚合' },
  ],
  explain: {
    paragraphs: [
      'CIDR（无分类域间路由）取消了传统 A/B/C 类地址的固定边界，用“网络前缀 / 前缀长度”表示一个地址块。例如 192.168.1.0/24 表示前 24 位为网络前缀。',
      '前缀长度 n 对应一个 32 位掩码：前 n 位为 1，其余为 0。判断某个 IP 是否属于该地址块，只需比较 IP 与网络地址的前 n 位是否相同。',
      '当多条路由都能匹配同一个目的 IP 时，路由器采用“最长前缀匹配”：选择前缀长度最大的那一条。前缀越长，地址块越小、越具体。/0 的默认路由匹配所有地址，但优先级最低。',
    ],
    points: [
      'CIDR 用“网络前缀/前缀长度”表示地址块。',
      '前缀长度 n 决定掩码：前 n 位为 1。',
      '最长前缀匹配：匹配路由中取前缀最长者。',
      '/0 默认路由匹配任意 IP，优先级最低。',
    ],
  },
  viz: 'array',
  vizData: {
    cells: [24, 16, 8, 0],
    steps: [
      { text: '目的 IP 192.168.1.130，路由表中有 /24、/16、/8、/0 四条候选。', cells: [24, 16, 8, 0], highlight: [0, 1, 2, 3] },
      { text: '四条路由都能匹配（192.168 开头的地址属于各自的地址块）。', cells: [24, 16, 8, 0], highlight: [0, 1, 2, 3] },
      { text: '按最长前缀匹配，/24 最长、最具体，因此选中 192.168.1.0/24。', cells: [24, 16, 8, 0], highlight: [0] },
    ],
  },
  exercise: {
    kind: 'function',
    id: 'cn-cidr-lpm-01',
    title: '实现最长前缀匹配',
    statement:
      '实现 solve(ip, routes)：ip 为 IPv4 四段数组；routes 为路由数组，每项形如 { net: [a,b,c,d], len: n }。返回与该 IP 匹配且前缀最长的路由前缀长度；无匹配返回 -1。前缀 0 的默认路由匹配任意 IP。',
    entry: 'solve',
    starter: STARTER,
    language: 'js',
    tests: [
      {
        name: '取 /24 而非 /16',
        args: [[192, 168, 1, 130], [{ net: [192, 168, 1, 0], len: 24 }, { net: [192, 168, 0, 0], len: 16 }]],
        expected: 24,
      },
      {
        name: '取更具体的 /16',
        args: [[10, 1, 2, 3], [{ net: [10, 0, 0, 0], len: 8 }, { net: [10, 1, 0, 0], len: 16 }, { net: [11, 0, 0, 0], len: 8 }]],
        expected: 16,
      },
      { name: '无匹配', args: [[172, 16, 5, 5], [{ net: [192, 168, 0, 0], len: 16 }]], expected: -1 },
      { name: '默认路由 /0', args: [[0, 0, 0, 0], [{ net: [0, 0, 0, 0], len: 0 }]], expected: 0 },
      {
        name: '/23 比 /22 更具体',
        args: [[203, 0, 113, 7], [{ net: [203, 0, 112, 0], len: 22 }, { net: [203, 0, 112, 0], len: 23 }]],
        expected: 23,
      },
    ],
    hints: [
      '把四段 IP 合成 32 位无符号整数：((a<<24)|(b<<16)|(c<<8)|d) >>> 0。',
      '前缀长度为 n 的掩码 = n===32 ? 0xffffffff : (0xffffffff << (32-n)) >>> 0；注意 len=0 时任何 IP 都匹配。',
      '匹配后若 n 大于当前最优值则更新，最后返回最优前缀长度。',
    ],
  },
  quiz: [
    {
      id: 'q1',
      stem: '多条路由都匹配目的 IP 时，最长前缀匹配选择？',
      options: ['前缀最短的路由', '前缀最长的路由', '跳数最少的路由', '度量值最小的路由'],
      answer: 1,
      explain: '前缀越长地址块越小、越具体，因此优先选择最长前缀。',
      syllabusId: 'C-CN-04-09',
    },
    {
      id: 'q2',
      stem: '前缀 /0 的默认路由能匹配？',
      options: ['仅 0.0.0.0', '任意 IP 地址', '仅私有地址', '仅公网地址'],
      answer: 1,
      explain: '/0 掩码全 0，任何 IP 与其按位与都得 0，因此匹配所有地址。',
      syllabusId: 'C-CN-04-09',
    },
    {
      id: 'q3',
      stem: '路由聚合通常需要什么前提？',
      options: ['任意地址都能聚合', '地址块连续且按边界对齐', '只能聚合 /24 前缀', '聚合后前缀变短且地址范围变小'],
      answer: 1,
      explain: '只有连续且对齐网络边界的地址块才能聚合成一个更短前缀的 CIDR 块，聚合后覆盖范围不变或更大。',
      syllabusId: 'C-CN-04-09',
    },
  ],
};