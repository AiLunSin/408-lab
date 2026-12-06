import type { UnitContent } from './types';

const STARTER = `// IPv4 地址分类：根据点分十进制地址的首个八位组判断类别。
// 参数：ip 为点分十进制字符串，如 "192.168.1.1"。
// 返回：'A' | 'B' | 'C' | 'D' | 'E' | 'reserved' | 'invalid'。
// 规则：首字节 1~126 → A；128~191 → B；192~223 → C；
//       224~239 → D；240~255 → E；0 或 127 → reserved。
// 不是合法的四段 0~255 地址 → invalid。
function solve(ip) {
  // TODO: 校验地址格式，再按首字节范围分类
  return 'A';
}
`;

export const ipClassUnit: UnitContent = {
  id: 'cn-ip-class',
  title: 'IPv4 地址分类',
  course: '计算机网络',
  chapter: '网络层',
  level: 'advanced',
  summary:
    'IPv4 分类地址由第一个八位组决定：A 类 1~126、B 类 128~191、C 类 192~223、D 类 224~239（组播）、E 类 240~255；0 与 127 为保留地址。',
  syllabus: [{ syllabusId: 'C-CN-04-07', text: 'IPv4 地址分类（A/B/C/D/E 类）' }],
  explain: {
    paragraphs: [
      'IPv4 地址共 32 位，分成 4 个八位组，用点分十进制表示。分类地址（classful addressing）根据第一个八位组的取值把地址划为 A、B、C、D、E 五类。',
      'A 类首字节范围 1~126，首位固定为 0，默认网络前缀 8 位；B 类 128~191，前两位固定 10，前缀 16 位；C 类 192~223，前三位固定 110，前缀 24 位；D 类 224~239，前四位 1110，用于组播；E 类 240~255，前四位 1111，保留实验。',
      '第一个八位组为 0 表示“本网络”，127 保留给环回测试（如 127.0.0.1），因此这两段不参与常规分类。分类地址中，A、B、C 类分别有 1、2、3 个字节作为网络号，其余为 host-id。',
      '私有地址不属于某一类独有，而是从 A、B、C 类中各划出一段：10.0.0.0/8、172.16.0.0/12、192.168.0.0/16，它们只能在内部网络使用，不能直接路由到公网。',
      '现代互联网已普遍使用 CIDR（无分类域间路由），用“地址/前缀长度”代替固定分类。但 408 仍要求掌握分类地址的边界与特殊地址，因为路由表匹配、默认掩码等题目常以此为基础。',
    ],
    points: [
      '分类只看第一个八位组。',
      'A: 1~126；B: 128~191；C: 192~223。',
      'D: 224~239 组播；E: 240~255 保留。',
      '0 与 127 为保留地址。',
    ],
  },
  viz: 'array',
  vizData: {
    cells: [192, 168, 1, 1],
    steps: [
      { text: '地址 192.168.1.1 的四个八位组为 [192,168,1,1]。', cells: [192, 168, 1, 1], highlight: [0] },
      { text: '分类只看第一个八位组 192。', cells: [192, 168, 1, 1], highlight: [0] },
      { text: '192 落在 192~223 区间，因此属于 C 类地址。', cells: [192, 168, 1, 1], highlight: [0] },
      { text: 'C 类默认网络前缀 24 位，网络号 192.168.1，主机号 1。', cells: [192, 168, 1, 1], highlight: [0, 1, 2, 3] },
    ],
  },
  exercise: {
    kind: 'function',
    id: 'cn-ip-class-01',
    title: '判断 IPv4 地址类别',
    statement:
      '实现 solve(ip)：ip 为点分十进制字符串。返回 "A"/"B"/"C"/"D"/"E"，或 "reserved"（首字节为 0 或 127）、"invalid"（不是合法的四段 0~255 地址）。分类只依据第一个八位组。',
    entry: 'solve',
    starter: STARTER,
    language: 'js',
    tests: [
      { name: '10.0.0.1 为 A 类', args: ['10.0.0.1'], expected: 'A' },
      { name: '172.16.5.4 为 B 类', args: ['172.16.5.4'], expected: 'B' },
      { name: '192.168.1.1 为 C 类', args: ['192.168.1.1'], expected: 'C' },
      { name: '224.0.0.5 为 D 类', args: ['224.0.0.5'], expected: 'D' },
      { name: '240.1.1.1 为 E 类', args: ['240.1.1.1'], expected: 'E' },
      { name: '127.0.0.1 保留', args: ['127.0.0.1'], expected: 'reserved' },
      { name: '0.0.0.0 保留', args: ['0.0.0.0'], expected: 'reserved' },
      { name: '非法地址', args: ['256.1.1.1'], expected: 'invalid' },
      { name: '段数不足', args: ['192.168.1'], expected: 'invalid' },
    ],
    hints: [
      '先按 "." 分割，必须恰好 4 段。',
      '每段转成数字后检查是否为 0~255 的整数，否则返回 "invalid"。',
      '取出第一段，按 0/127、1~126、128~191、192~223、224~239、240~255 分类。',
      '注意 127 不是 A 类，而是环回保留地址。',
    ],
  },
  quiz: [
    {
      id: 'q1',
      stem: 'D 类 IPv4 地址的主要用途是？',
      options: ['单播', '组播', '环回测试', '保留实验'],
      answer: 1,
      explain: 'D 类地址范围 224~239，前四位为 1110，用于组播（multicast）；E 类为保留实验地址。',
      syllabusId: 'C-CN-04-07',
    },
    {
      id: 'q2',
      stem: '地址 192.168.1.1 属于哪一类？',
      options: ['A 类', 'B 类', 'C 类', 'D 类'],
      answer: 2,
      explain: '首字节 192 落在 192~223，属于 C 类地址，默认网络前缀 24 位。',
      syllabusId: 'C-CN-04-07',
    },
    {
      id: 'q3',
      stem: '按分类地址约定，首个八位组为 127 的地址通常用于？',
      options: ['组播', '私有网络', '环回测试', '广播'],
      answer: 2,
      explain: '127.0.0.0/8 保留用于环回测试（如 127.0.0.1），因此本题将其归为 reserved 而不是 A 类。',
      syllabusId: 'C-CN-04-07',
    },
  ],
};