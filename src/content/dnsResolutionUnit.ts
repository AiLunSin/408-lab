import type { UnitContent } from './types';

const STARTER = `// 模拟 DNS 迭代解析需要依次查询的区名序列。
// domain：不带末尾点的域名，如 'www.example.com'；
// cachedZones：本地域名服务器已缓存 NS 记录的区名数组。
// 返回需要依次查询的区名数组，根用固定字符串 '根'。
// 规则：
//   1) domain 只有 1 个标签时视为本地解析，返回 []；
//   2) cachedZones 含完整 domain 时已有记录，返回 []；
//   3) 否则从最高未缓存的区开始，逐级向下查询：
//      www.example.com -> ['根', 'com', 'example.com']；
//      cachedZones 含 'com' -> ['com', 'example.com']；
//      cachedZones 含 'example.com' -> ['example.com']。
function solve(domain, cachedZones) {
  // TODO: 按标签层级与缓存状态生成查询区序列
  return [];
}
`;

export const dnsResolutionUnit: UnitContent = {
  id: 'cn-dns-resolution',
  title: 'DNS 解析过程：递归查询、迭代查询与缓存',
  course: '计算机网络',
  chapter: '应用层',
  level: 'advanced',
  summary:
    'DNS 把域名解析为 IP 地址。主机通常向本地域名服务器发起递归查询，' +
    '本地服务器若没有缓存，则从根域名服务器开始逐级迭代查询：' +
    '根返回顶级域名服务器地址，顶级返回权限域名服务器地址，权限服务器返回最终 IP。' +
    '缓存可跳过已解析的层级，减少查询次数和时延。',
  syllabus: [
    {
      syllabusId: 'C-CN-06-04',
      text: 'DNS 解析过程（递归与迭代）与缓存',
    },
  ],
  explain: {
    paragraphs: [
'DNS（域名系统）是应用层协议，负责把便于记忆的域名解析成 IP 地址。' +
        '域名采用层次命名结构，从右向左依次为顶级域名、二级域名、三级域名等，' +
        '最左边通常是主机名。例如 www.example.com 中，com 是顶级域名，' +
        'example.com 是二级域名，www 是主机名。',
      'DNS 查询分为递归查询和迭代查询。递归查询中，客户端要求服务器“替我查到最终结果”，' +
        '服务器若不知道答案，会代替客户端继续向其他服务器查询，直到返回 IP 或报错。' +
        '主机向本地域名服务器的查询通常采用递归方式。',
      '以解析 www.example.com 为例：本地域名服务器先检查缓存；未命中则询问根域名服务器，' +
        '根返回 com 顶级域名服务器的地址；本地服务器再询问 com 顶级服务器，' +
        '得到 example.com 权限服务器的地址；最后询问 example.com 权限服务器，' +
        '得到 www.example.com 的 IP 地址。',
      'DNS 缓存是提高解析效率的关键。本地域名服务器和主机都会缓存已解析的记录，' +
        '并设置生存时间 TTL。若缓存中已有完整域名的记录，可直接返回；' +
        '若缓存了某个上级区的 NS 记录，则可以从该区开始查询，跳过根和更上层的查询，' +
        '从而减少查询次数、降低时延和网络负载。',
      '做题时要区分“递归”和“迭代”：递归是服务器代为完成后续查询并返回最终结果；' +
        '迭代是服务器只返回下一步服务器的地址。还要注意缓存命中位置决定了查询链的起点。',
    ],
    points: [
      'DNS 采用层次命名，从右向左为顶级、二级域名，最左通常为主机名。',
      '主机到本地域名服务器通常是递归查询。',
      '本地域名服务器到根/顶级/权限服务器通常是迭代查询。',
      '迭代解析：根 → 顶级 → 权限，逐级获得下一跳服务器地址。',
      '缓存命中可跳过已解析层级，减少查询次数与时延，受 TTL 约束。',
    ],
  },
  viz: 'array',
  vizData: {
    cells: [0, 1, 2],
    steps: [
      {
        text: '解析 www.example.com：标签为 www、example、com。',
        cells: [0, 1, 2],
        highlight: [],
      },
      {
        text: '本地域名服务器无缓存，先查询根域名服务器。',
        cells: [0, 1, 2],
        highlight: [0],
      },
      {
        text: '根返回 com 顶级域名服务器地址，本地服务器继续查询 com。',
        cells: [0, 1, 2],
        highlight: [1],
      },
      {
        text: 'com 返回 example.com 权限服务器地址，继续查询权限服务器。',
        cells: [0, 1, 2],
        highlight: [2],
      },
      {
        text: '权限服务器返回 www.example.com 的 IP，解析完成。',
        cells: [0, 1, 2],
        highlight: [0, 1, 2],
      },
    ],
  },
  exercise: {
    kind: 'function',
    id: 'cn-dns-resolution-01',
    title: '生成 DNS 迭代解析的查询区序列',
    statement:
      '实现 solve(domain, cachedZones)，返回迭代解析需要依次查询的区名数组，' +
        '根用固定字符串 "根" 表示。规则：(1) domain 只有 1 个标签时视为本地解析，返回 []；' +
        '(2) cachedZones 含完整 domain 时说明已有记录，返回 []；' +
        '(3) 否则查询链为根加上 domain 的各上级区（从顶级到权限），' +
        '例如 www.example.com 对应 ["根", "com", "example.com"]；' +
        '(4) 若 cachedZones 含某个上级区，则从该区开始查询，跳过它之上的所有区，' +
        '例如含 "com" 返回 ["com", "example.com"]，含 "example.com" 返回 ["example.com"]。' +
        'domain 为不带末尾点的小写域名，cachedZones 中元素均为合法区名。',
    entry: 'solve',
    starter: STARTER,
    language: 'js',
    tests: [
      {
        name: '无缓存时从根开始逐级查询',
        args: ['www.example.com', []],
        expected: ['根', 'com', 'example.com'],
      },
      {
        name: '缓存顶级区 com，跳过根',
        args: ['www.example.com', ['com']],
        expected: ['com', 'example.com'],
      },
      {
        name: '缓存权限区 example.com',
        args: ['www.example.com', ['example.com']],
        expected: ['example.com'],
      },
      {
        name: '缓存完整域名直接命中',
        args: ['www.example.com', ['www.example.com']],
        expected: [],
      },
      {
        name: '四级域名逐级查询',
        args: ['mail.cs.example.com', []],
        expected: ['根', 'com', 'example.com', 'cs.example.com'],
      },
      {
        name: '四级域名缓存 example.com 后从该区开始',
        args: ['mail.cs.example.com', ['example.com']],
        expected: ['example.com', 'cs.example.com'],
      },
      {
        name: '单标签域名视为本地解析',
        args: ['localhost', []],
        expected: [],
      },
      {
        name: '两级域名只需根与顶级区',
        args: ['a.b', []],
        expected: ['根', 'b'],
      },
      {
        name: '缓存区不在查询链中时不影响结果',
        args: ['www.example.com', ['org']],
        expected: ['根', 'com', 'example.com'],
      },
    ],
    hints: [
      '先处理只有 1 个标签和完整域名命中两种直接返回的情况。',
      '用 split(".") 得到标签数组，各上级区是最后 k 个标签用点连接（k 从 1 到标签数减 1）。',
      '从最上层的区开始，找到第一个出现在 cachedZones 中的区，从它开始截取查询链。',
      '若缓存区都不在查询链中，完整链为 "根" 加所有上级区。',
    ],
  },
  quiz: [
    {
      id: 'cn-dns-resolution-q1',
      stem: '主机向本地域名服务器发起查询时，通常采用哪种方式？',
      options: ['迭代查询', '递归查询', '广播查询', '反向查询'],
      answer: 1,
      explain: '主机通常希望本地域名服务器直接返回最终结果，因此使用递归查询；本地服务器再向外使用迭代查询。',
      syllabusId: 'C-CN-06-04',
    },
    {
      id: 'cn-dns-resolution-q2',
      stem: '在迭代查询中，根域名服务器通常返回什么？',
      options: ['目标主机的 IP 地址', '顶级域名服务器的地址', '本地域名服务器的地址', '目标主机的 MAC 地址'],
      answer: 1,
      explain: '迭代查询中根服务器不返回最终 IP，而是告诉本地服务器下一步应查询的顶级域名服务器地址。',
      syllabusId: 'C-CN-06-04',
    },
    {
      id: 'cn-dns-resolution-q3',
      stem: 'DNS 缓存的主要作用是？',
      options: ['加密查询内容', '减少查询次数和解析时延', '提高域名长度上限', '替代根域名服务器'],
      answer: 1,
      explain: '缓存已解析的记录或上级区信息，可跳过部分查询层级，降低时延和网络负载；记录受 TTL 限制会过期。',
      syllabusId: 'C-CN-06-04',
    },
    {
      id: 'cn-dns-resolution-q4',
      stem: '解析 www.example.com 时，com 属于？',
      options: ['主机名', '顶级域名', '二级域名', '权限域名服务器'],
      answer: 1,
      explain: '域名从右向左分层，com 是顶级域名，example.com 是二级域名，www 是主机名。',
      syllabusId: 'C-CN-06-04',
    },
  ],
};