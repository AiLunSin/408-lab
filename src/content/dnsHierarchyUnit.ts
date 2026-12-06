import type { UnitContent } from './types';

const STARTER = `// 返回域名从顶级域到主机的标签数组（统一小写，忽略末尾的点和空标签）。
// 例如 solve('www.example.com') 应返回 ['com', 'example', 'www']。
function solve(domain) {
  // TODO: 按 '.' 切分后反转顺序
  return domain.split('.');
}
`;

export const dnsHierarchyUnit: UnitContent = {
  id: 'cn-dns-hierarchy',
  title: 'DNS 域名系统：层次命名与域名服务器',
  course: '计算机网络',
  chapter: '应用层',
  level: 'advanced',
  summary:
    'DNS 把域名解析为 IP 地址，是采用层次命名的分布式数据库。域名从右到左层次升高，如 www.example.com 的顶级域是 com。域名服务器分为根、顶级、权限和本地服务器；根服务器不直接返回最终 IP，只指引下一级服务器。',
  syllabus: [
    {
      syllabusId: 'C-CN-06-03',
      text: 'DNS 域名系统（层次命名、域名服务器）',
    },
  ],
  explain: {
    paragraphs: [
      'DNS（Domain Name System，域名系统）负责把便于记忆的域名解析成 IP 地址，是互联网的重要基础设施。它是一个分布式数据库，而不是集中在一台服务器上的数据库，采用层次命名和层次授权管理，能承受全球规模的查询。',
      '域名的结构是层次的：最右边是顶级域（如 com、cn、org），往左依次是二级域、三级域，最左边通常为主机名。例如 www.example.com 中，com 是顶级域，example 是二级域，www 是主机名。域名从右到左层次逐渐降低，根用点“.”表示，完整域名末尾的点常被省略。',
      '域名服务器按层次划分：根域名服务器知道所有顶级域服务器的地址；顶级域名服务器知道其下各权限域名服务器的地址；权限域名服务器保存某个区内的域名与 IP 映射；本地域名服务器通常由 ISP 或组织提供，代理主机发起查询。',
      '解析过程有两种查询方式：递归查询是主机向本地域名服务器查询，本地服务器负责把最终结果返回；迭代查询是本地服务器依次向根、顶级、权限服务器查询，每一级只返回下一级服务器的地址，由本地服务器继续追问。根服务器不直接给出最终 IP，只告诉本地服务器该去问哪个顶级服务器。',
      '本题要求把域名拆成层次标签，并按从顶级域到主机的顺序返回，统一转为小写，忽略末尾的点以及连续点产生的空标签。例如 www.example.com 返回 ["com", "example", "www"]，这正体现了域名从右到左层次升高的结构。',
    ],
    points: [
      'DNS 把域名解析为 IP，是层次命名的分布式数据库。',
      '域名从右到左层次升高：顶级域、二级域、主机名。',
      '服务器层次：根、顶级、权限、本地域名服务器。',
      '根服务器不直接返回最终 IP，只指引下一级服务器。',
      '递归查询 vs 迭代查询：由谁负责继续追问。',
    ],
  },
  viz: 'array',
  vizData: {
    cells: [3, 2, 1],
    steps: [
      {
        text: '域名 www.example.com 由三个标签组成，最右边 com 是顶级域。',
        cells: [3, 2, 1],
        highlight: [0],
      },
      {
        text: '从右向左看：com 为第 1 层（顶级域）。',
        cells: [3, 2, 1],
        highlight: [2],
      },
      {
        text: 'example 为第 2 层（二级域）。',
        cells: [3, 2, 1],
        highlight: [1],
      },
      {
        text: 'www 为第 3 层（主机名），层次最低。',
        cells: [3, 2, 1],
        highlight: [0],
      },
      {
        text: '按从顶级到主机的顺序返回标签：["com", "example", "www"]。',
        cells: [3, 2, 1],
        highlight: [0, 1, 2],
      },
    ],
  },
  exercise: {
    kind: 'function',
    id: 'cn-dns-hierarchy-01',
    title: '按层级拆分 DNS 域名',
    statement:
      '实现 solve(domain)。domain 是一个域名字符串，请把它按点号拆分成标签，按“从顶级域到主机”的顺序返回标签数组，并把所有标签统一转为小写。忽略末尾的点和连续点产生的空标签。例如 solve("www.example.com") 返回 ["com","example","www"]；空字符串返回 []。',
    entry: 'solve',
    starter: STARTER,
    language: 'js',
    tests: [
      { name: '标准三段域名', args: ['www.example.com'], expected: ['com', 'example', 'www'] },
      { name: '三段短域名', args: ['a.b.cn'], expected: ['cn', 'b', 'a'] },
      { name: '单标签主机名', args: ['localhost'], expected: ['localhost'] },
      { name: '含数字标签', args: ['cs.408.cn'], expected: ['cn', '408', 'cs'] },
      { name: '空字符串', args: [''], expected: [] },
      { name: '末尾带根点', args: ['www.example.com.'], expected: ['com', 'example', 'www'] },
      { name: '含大写字母', args: ['MAIL.Example.COM'], expected: ['com', 'example', 'mail'] },
      { name: '含连续的点', args: ['a..b.com'], expected: ['com', 'b', 'a'] },
    ],
    hints: [
      '先用 toLowerCase() 统一小写。',
      '用 split(".") 切分，再 filter 掉空字符串。',
      '最后 reverse()，得到从顶级域到主机的顺序。',
    ],
  },
  quiz: [
    {
      id: 'cn-dns-hierarchy-q1',
      stem: '域名 www.example.com 的顶级域是？',
      options: ['www', 'example', 'com', 'www.example'],
      answer: 2,
      explain: '域名从右到左层次升高，最右边的 com 是顶级域，example 是二级域，www 是主机名。',
      syllabusId: 'C-CN-06-03',
    },
    {
      id: 'cn-dns-hierarchy-q2',
      stem: '关于根域名服务器，下列说法正确的是？',
      options: [
        '根服务器直接保存所有域名的最终 IP 地址',
        '根服务器通常只返回下一级（顶级）域名服务器的地址',
        '根服务器只负责邮件发送',
        '根服务器不参与 DNS 解析',
      ],
      answer: 1,
      explain: '根服务器知道顶级域名服务器的地址，迭代查询时只指引本地服务器去问顶级服务器，并不直接返回最终 IP。',
      syllabusId: 'C-CN-06-03',
    },
    {
      id: 'cn-dns-hierarchy-q3',
      stem: '主机向本地域名服务器查询，由本地服务器负责把最终结果返回，这种方式称为？',
      options: ['迭代查询', '递归查询', '反向查询', '广播查询'],
      answer: 1,
      explain: '递归查询中，本地域名服务器代替主机继续追问，直到拿到最终结果再返回给主机；迭代查询则由查询者自己逐级追问。',
      syllabusId: 'C-CN-06-03',
    },
  ],
};