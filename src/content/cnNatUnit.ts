import type { UnitContent } from './types';

const STARTER = `// NAT 地址转换：根据 NAT 表，把内网源地址转换为公网地址。
// 若 (srcIp, srcPort) 已存在映射，返回 natIp:publicPort；否则返回 natIp:nextPort（表示分配新端口）。
function solve(srcIp, srcPort, natIp, table, nextPort) {
  // TODO: 查表匹配私有地址与端口
  return natIp + ':0';
}
`;

export const cnNatUnit: UnitContent = {
  id: 'cn-nat',
  title: 'NAT 网络地址转换：私有地址与公网端口的映射',
  course: '计算机网络',
  chapter: '网络层',
  level: 'advanced',
  summary:
    'NAT 在私有网络与公网交界处修改 IP 首部的源/目的地址，使多个使用私有地址的主机可以共享少量公网 IP。NAPT 进一步转换端口号，用「私有 IP:端口 ↔ 公网 IP:端口」的映射区分不同连接。',
  syllabus: [
    {
      syllabusId: 'C-CN-04-10',
      text: 'NAT 网络地址转换',
    },
  ],
  explain: {
    paragraphs: [
      'NAT（Network Address Translation，网络地址转换）用于解决 IPv4 地址短缺问题。私有网络内部使用 10.0.0.0/8、172.16.0.0/12、192.168.0.0/16 等私有地址，这些地址不能在公网上路由；当内部主机访问 Internet 时，NAT 路由器把 IP 首部中的私有源地址替换为路由器的公网地址。',
      '最基本的 NAT 只转换 IP 地址，但多个内部主机共享一个公网 IP 时无法区分不同连接。因此实际广泛使用 NAPT（Network Address Port Translation，网络地址端口转换，也常直接称为 NAT）：同时转换 IP 地址和端口号，维护一张映射表，把「私有 IP:私有端口」映射为「公网 IP:公网端口」。',
      '以内部主机 192.168.1.2:1234 访问外网为例，NAT 路由器可能把它映射为 202.1.1.1:40001。出方向报文到达路由器时，查表把源地址改为 202.1.1.1:40001；回方向报文的目的地址是 202.1.1.1:40001，路由器再查表还原为 192.168.1.2:1234，并转发给内部主机。',
      'NAT 的优点是节省公网 IP、隐藏内部网络结构、提高一定安全性；缺点是破坏了端到端的透明性，外部主机不能主动发起连接到内部主机（除非配置端口映射/端口转发），某些应用层协议在报文载荷中携带地址信息时还需要 ALG（应用层网关）配合处理。',
      '408 选择题常考：NAT 工作在网络层（NAPT 还涉及传输层端口）、转换的是 IP 首部地址、私有地址范围、NAT 表的作用，以及“NAT 路由器收到外部主动连接通常无法直接转发到内部主机”这一限制。',
    ],
    points: [
      'NAT 在私有网络与公网边界修改 IP 首部中的地址。',
      'NAPT 同时转换 IP 地址和端口，用映射表区分多条连接。',
      '私有地址范围：10.0.0.0/8、172.16.0.0/12、192.168.0.0/16。',
      '出方向改写源地址/端口，回方向依据 NAT 表还原目的地址/端口。',
      'NAT 节省公网 IP、隐藏内部结构；但破坏端到端透明性，外部不能主动访问内部主机。',
    ],
  },
  viz: 'array',
  vizData: {
    cells: [192, 168, 1, 2],
    steps: [
      {
        text: '内部主机使用私有地址 192.168.1.2，源端口 1234。',
        cells: [192, 168, 1, 2],
        highlight: [0, 1, 2, 3],
      },
      {
        text: 'NAT 表中记录：192.168.1.2:1234 ↔ 202.1.1.1:40001。',
        cells: [192, 168, 1, 2],
        highlight: [3],
      },
      {
        text: '出方向：把源地址改为公网 202.1.1.1，源端口改为 40001。',
        cells: [202, 1, 1, 1],
        highlight: [0, 1, 2, 3],
      },
      {
        text: '回方向：目的地址 202.1.1.1:40001 查表还原为 192.168.1.2:1234，再转发给内部主机。',
        cells: [192, 168, 1, 2],
        highlight: [3],
      },
      {
        text: '转换后多个内部连接可共享同一个公网 IP，靠不同公网端口区分。',
        cells: [202, 1, 1, 1],
        highlight: [3],
      },
    ],
  },
  exercise: {
    kind: 'function',
    id: 'cn-nat-01',
    title: '根据 NAT 表转换源地址',
    statement:
      '实现 solve(srcIp, srcPort, natIp, table, nextPort)。table 是 NAT 映射表，元素形如 { privateIp, privatePort, publicPort }。若表中存在 privateIp === srcIp 且 privatePort === srcPort 的映射，返回字符串 `${natIp}:${publicPort}`；否则返回 `${natIp}:${nextPort}`，表示路由器为该连接分配新的公网端口。匹配时 IP 与端口都必须相同。',
    entry: 'solve',
    starter: STARTER,
    language: 'js',
    tests: [
      {
        name: '命中第一条映射',
        args: [
          '192.168.1.2',
          1234,
          '202.1.1.1',
          [{ privateIp: '192.168.1.2', privatePort: 1234, publicPort: 40001 }],
          40002,
        ],
        expected: '202.1.1.1:40001',
      },
      {
        name: '未命中分配新端口',
        args: ['192.168.1.3', 1234, '202.1.1.1', [], 40002],
        expected: '202.1.1.1:40002',
      },
      {
        name: '空表使用 nextPort',
        args: ['10.0.0.1', 80, '10.0.0.1', [], 1024],
        expected: '10.0.0.1:1024',
      },
      {
        name: '命中第二条映射',
        args: [
          '192.168.1.5',
          5000,
          '203.0.113.5',
          [
            { privateIp: '192.168.1.2', privatePort: 1234, publicPort: 40001 },
            { privateIp: '192.168.1.5', privatePort: 5000, publicPort: 40002 },
          ],
          40003,
        ],
        expected: '203.0.113.5:40002',
      },
      {
        name: '同 IP 不同端口不命中',
        args: [
          '192.168.1.2',
          9999,
          '202.1.1.1',
          [{ privateIp: '192.168.1.2', privatePort: 1234, publicPort: 40001 }],
          40005,
        ],
        expected: '202.1.1.1:40005',
      },
      {
        name: '端口 0 的映射',
        args: [
          '172.16.0.8',
          0,
          '198.51.100.7',
          [{ privateIp: '172.16.0.8', privatePort: 0, publicPort: 50000 }],
          50001,
        ],
        expected: '198.51.100.7:50000',
      },
      {
        name: '同 IP 同端口取精确映射',
        args: [
          '10.0.0.9',
          443,
          '203.0.113.9',
          [
            { privateIp: '10.0.0.9', privatePort: 443, publicPort: 51000 },
            { privateIp: '10.0.0.9', privatePort: 80, publicPort: 51001 },
          ],
          51002,
        ],
        expected: '203.0.113.9:51000',
      },
      {
        name: '大端口号',
        args: [
          '192.168.0.100',
          65535,
          '203.0.113.10',
          [{ privateIp: '192.168.0.100', privatePort: 65535, publicPort: 60000 }],
          60001,
        ],
        expected: '203.0.113.10:60000',
      },
    ],
    hints: [
      '遍历 table，查找 privateIp 与 privatePort 同时相等的表项。',
      '命中时返回 natIp + \':\' + 表项的 publicPort。',
      '未命中时返回 natIp + \':\' + nextPort；注意端口要保留数字，不要补零。',
    ],
  },
  quiz: [
    {
      id: 'cn-nat-q1',
      stem: 'NAT 的主要作用是？',
      options: [
        '扩大 IPv4 首部长度',
        '使私有地址主机可以共享公网 IP 访问 Internet',
        '在链路层进行差错控制',
        '把域名解析为 IP 地址',
      ],
      answer: 1,
      explain:
        'NAT 在私有网络与公网边界转换 IP 地址（NAPT 还转换端口），使多个使用私有地址的主机可以共享少量公网 IP。',
      syllabusId: 'C-CN-04-10',
    },
    {
      id: 'cn-nat-q2',
      stem: 'NAPT 与基本 NAT 的关键区别是？',
      options: [
        'NAPT 只转换 MAC 地址',
        'NAPT 同时转换 IP 地址和端口号',
        'NAPT 只能用于 IPv6',
        'NAPT 不维护映射表',
      ],
      answer: 1,
      explain:
        'NAPT（网络地址端口转换）在转换 IP 地址的同时转换端口号，用「私有 IP:端口 ↔ 公网 IP:端口」映射区分多个内部连接。',
      syllabusId: 'C-CN-04-10',
    },
    {
      id: 'cn-nat-q3',
      stem: '下列哪个地址属于私有地址？',
      options: ['8.8.8.8', '202.1.1.1', '192.168.1.10', '114.114.114.114'],
      answer: 2,
      explain:
        '私有地址范围包括 10.0.0.0/8、172.16.0.0/12、192.168.0.0/16；192.168.1.10 属于私有地址，不能在公网上直接路由。',
      syllabusId: 'C-CN-04-10',
    },
  ],
};