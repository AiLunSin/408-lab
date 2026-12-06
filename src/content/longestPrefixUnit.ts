import type { UnitContent } from './types';

const STARTER = `// 最长前缀匹配：在路由表中找到与目标 IP 匹配的最长前缀，返回其下一跳。
// 参数：table 为路由表数组，每项 { prefix: 'a.b.c.d/len', nextHop: 'R1' }；
//       ip 为目标 IPv4 地址字符串。
// 返回：最长前缀对应的 nextHop；若无任何前缀匹配则返回 null。
// 前缀长度相同的情况不会出现；/0 表示默认路由。
function solve(table, ip) {
  // TODO: 把 IP 与前缀转成 32 位无符号整数，按前缀长度比较高位
  return null;
}
`;

export const longestPrefixUnit: UnitContent = {
  id: 'cn-longest-prefix',
  title: '最长前缀匹配与分组转发',
  course: '计算机网络',
  chapter: '网络层',
  level: 'advanced',
  summary:
    '路由器转发分组时采用最长前缀匹配：在所有能匹配目的 IP 的表项中，选择前缀最长（掩码中 1 最多）的一条。默认路由 0.0.0.0/0 匹配所有地址，但优先级最低。',
  syllabus: [
    {
      syllabusId: 'C-CN-04-02',
      text: '路由与转发的区别、路由表与转发表、最长前缀匹配',
    },
  ],
  explain: {
    paragraphs: [
      '路由（routing）是构建路由表的过程，由路由协议根据网络拓扑计算路径；转发（forwarding）是路由器收到分组后，查表把分组从合适端口送出的过程。路由表用于控制平面，转发表是路由表在数据平面的落地形式。',
      'CIDR 用“网络前缀/前缀长度”表示地址块，例如 192.168.1.0/24 表示前 24 位固定。路由器把目的 IP 与表项掩码按位与，结果等于该表项的网络地址时即匹配。一个目的地址可能同时匹配多条表项，此时采用最长前缀匹配。',
      '最长前缀匹配的原因是更长的前缀代表更具体的网络。例如目的地址 192.168.1.200 同时匹配 0.0.0.0/0、192.168.1.0/24 和 192.168.1.128/25，应选择 /25，因为它最具体。默认路由 /0 只在前缀更长的表项都不匹配时才使用。',
      '实现时通常把点分十进制 IP 转换为 32 位无符号整数，再用掩码（前缀长度个 1）做按位与比较。注意 JavaScript 的位运算按 32 位有符号整数处理，比较前应使用 >>>0 转成无符号数，避免最高位为 1 时出现负数。',
      '易错点：按表项顺序而非前缀长度选路；把“前缀长度最长”误认为“字符串最长”；忘记 /0 默认路由；用十进制字符串直接比较而不做掩码运算。',
    ],
    points: [
      '转发=查表送出分组；路由=计算并维护路由表。',
      '匹配条件：(目的 IP & 掩码) == 网络地址。',
      '多条匹配时选前缀最长（最具体）的一条。',
      '默认路由 0.0.0.0/0 的优先级最低。',
    ],
  },
  viz: 'array',
  vizData: {
    cells: [24, 25, 0, 2],
    steps: [
      { text: '目的 IP 192.168.1.200，候选表项前缀长度分别为 /0、/24、/25。', cells: [0, 24, 25, 2], highlight: [0, 1, 2] },
      { text: '与 /0 匹配，与 /24 匹配，与 /25 也匹配，共 3 条候选。', cells: [0, 24, 25, 3], highlight: [0, 1, 2, 3] },
      { text: '选择前缀最长的 /25，对应下一跳 R2。', cells: [0, 24, 25, 2], highlight: [2] },
      { text: '若目的 IP 为 10.0.0.1，只有 /0 匹配，才使用默认路由。', cells: [0, 24, 25, 1], highlight: [0] },
    ],
  },
  exercise: {
    kind: 'function',
    id: 'cn-longest-prefix-01',
    title: '实现最长前缀匹配',
    statement:
      "实现 solve(table, ip)：table 为 [{prefix:'a.b.c.d/len', nextHop:'R1'}, ...]，ip 为目标 IPv4 地址。在所有匹配的表项中返回前缀最长者的 nextHop；无匹配返回 null。",
    entry: 'solve',
    starter: STARTER,
    language: 'js',
    tests: [
      {
        name: '选择更具体的 /25',
        args: [
          [
            { prefix: '0.0.0.0/0', nextHop: 'R0' },
            { prefix: '192.168.1.0/24', nextHop: 'R1' },
            { prefix: '192.168.1.128/25', nextHop: 'R2' },
          ],
          '192.168.1.200',
        ],
        expected: 'R2',
      },
      {
        name: '只命中 /24',
        args: [
          [
            { prefix: '0.0.0.0/0', nextHop: 'R0' },
            { prefix: '192.168.1.0/24', nextHop: 'R1' },
            { prefix: '192.168.1.128/25', nextHop: 'R2' },
          ],
          '192.168.1.10',
        ],
        expected: 'R1',
      },
      {
        name: '使用默认路由',
        args: [
          [
            { prefix: '0.0.0.0/0', nextHop: 'R0' },
            { prefix: '192.168.1.0/24', nextHop: 'R1' },
            { prefix: '192.168.1.128/25', nextHop: 'R2' },
          ],
          '10.0.0.1',
        ],
        expected: 'R0',
      },
      {
        name: '/25 下边界',
        args: [
          [
            { prefix: '192.168.1.0/24', nextHop: 'R1' },
            { prefix: '192.168.1.128/25', nextHop: 'R2' },
          ],
          '192.168.1.128',
        ],
        expected: 'R2',
      },
      {
        name: '/25 之前的地址回落到 /24',
        args: [
          [
            { prefix: '192.168.1.0/24', nextHop: 'R1' },
            { prefix: '192.168.1.128/25', nextHop: 'R2' },
          ],
          '192.168.1.127',
        ],
        expected: 'R1',
      },
      {
        name: '无默认路由且不匹配',
        args: [
          [
            { prefix: '10.0.0.0/8', nextHop: 'RA' },
            { prefix: '10.1.0.0/16', nextHop: 'RB' },
            { prefix: '172.16.0.0/12', nextHop: 'RC' },
          ],
          '8.8.8.8',
        ],
        expected: null,
      },
      {
        name: '/8 与 /16 同时匹配时选 /16',
        args: [
          [
            { prefix: '10.0.0.0/8', nextHop: 'RA' },
            { prefix: '10.1.0.0/16', nextHop: 'RB' },
            { prefix: '172.16.0.0/12', nextHop: 'RC' },
          ],
          '10.1.2.3',
        ],
        expected: 'RB',
      },
      {
        name: '只命中 /8',
        args: [
          [
            { prefix: '10.0.0.0/8', nextHop: 'RA' },
            { prefix: '10.1.0.0/16', nextHop: 'RB' },
          ],
          '10.2.3.4',
        ],
        expected: 'RA',
      },
      {
        name: '/12 地址块匹配',
        args: [
          [
            { prefix: '172.16.0.0/12', nextHop: 'RC' },
          ],
          '172.20.5.5',
        ],
        expected: 'RC',
      },
    ],
    hints: [
      '把点分十进制转换成 32 位无符号整数：((a<<24)>>>0)+(b<<16)+(c<<8)+d。',
      '前缀长度 len 的掩码 = (0xffffffff << (32-len)) >>> 0，len=0 时掩码为 0。',
      '对每条表项判断 ((ipInt & mask) >>> 0) === ((netInt & mask) >>> 0)。',
      '遍历时记录已匹配的最长前缀长度及对应 nextHop，不要按数组顺序直接返回。',
    ],
  },
  quiz: [
    {
      id: 'q1',
      stem: '路由器转发表中若多条表项都能匹配目的地址，应选择？',
      options: ['最先出现的表项', '前缀最长的表项', '前缀最短的表项', '下一跳编号最小的表项'],
      answer: 1,
      explain: '最长前缀匹配原则：前缀越长代表网络越具体，优先级越高。',
      syllabusId: 'C-CN-04-02',
    },
    {
      id: 'q2',
      stem: '目的地址 192.168.1.130 同时匹配 192.168.1.0/24 与 192.168.1.128/25，应选？',
      options: ['192.168.1.0/24', '192.168.1.128/25', '两者等价', '无法判断'],
      answer: 1,
      explain: '/25 比 /24 更长、更具体，因此优先选择 192.168.1.128/25。',
      syllabusId: 'C-CN-04-02',
    },
    {
      id: 'q3',
      stem: '默认路由 0.0.0.0/0 的含义是？',
      options: ['只匹配 0.0.0.0', '匹配所有目的地址但优先级最低', '匹配所有私有地址', '匹配主机所在网段'],
      answer: 1,
      explain: '前缀长度为 0 表示不限制任何高位，因此匹配所有地址；只有更具体前缀都不匹配时才使用。',
      syllabusId: 'C-CN-04-02',
    },
  ],
};