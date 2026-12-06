import type { UnitContent } from './types';

const STARTER = `// DHCP 租期计时点：返回 [T1, T2]（单位秒，向下取整）。
// T1 = 50% 租期（单播续租 Request），T2 = 87.5% 租期（广播重新绑定 Request）。
function solve(leaseSeconds) {
  // TODO: 按 1/2 与 7/8 计算两个计时点
  return [0, 0];
}
`;

export const cnDhcpUnit: UnitContent = {
  id: 'cn-dhcp',
  title: 'DHCP 动态主机配置协议：DORA 流程与租期',
  course: '计算机网络',
  chapter: '网络层',
  level: 'advanced',
  summary:
    'DHCP 基于 UDP（客户端 68、服务器 67），用 Discover → Offer → Request → ACK 四步（DORA）自动分配 IP、子网掩码、默认网关和 DNS 等参数；地址有租期，T1=50% 租期时单播续租，T2=87.5% 租期时广播重新绑定。',
  syllabus: [
    {
      syllabusId: 'C-CN-04-12',
      text: 'DHCP 动态主机配置协议',
    },
  ],
  explain: {
    paragraphs: [
      'DHCP（Dynamic Host Configuration Protocol）用于给主机自动分配 IP 地址及其他网络参数，如子网掩码、默认网关、DNS 服务器地址。它解决了手工配置繁琐、容易冲突的问题，实现“即插即用”。DHCP 是应用层协议，报文封装在 UDP 中：服务器使用 67 号端口，客户端使用 68 号端口。',
      '客户端首次接入网络时还没有 IP 地址，因此以 0.0.0.0 为源地址、255.255.255.255 为目的地址广播 DHCP Discover 报文寻找服务器。一个或多个 DHCP 服务器回复 DHCP Offer，携带可分配的 IP、租期等参数；客户端选择其中一个，再广播 DHCP Request 声明自己接受哪台服务器的分配；被选中的服务器回复 DHCP ACK 确认，分配完成。四步依次为 Discover → Offer → Request → ACK，常简称 DORA。',
      'DHCP 主要采用动态分配：服务器把地址临时租给客户端，租期到后需续租或释放。租期机制设置两个计时点：T1 为租期的 50%，客户端此时单播 DHCP Request 向原服务器续租；T2 为租期的 87.5%，若 T1 续租失败，客户端此时向所有服务器广播 DHCP Request 重新绑定。若最终仍失败，租期到期后客户端必须放弃该地址。',
      '注意 DHCP 与 DNS、ARP 的配合：主机拿到 IP 后访问域名仍需 DNS 解析；在同一局域网内把 IP 映射到 MAC 仍靠 ARP。DHCP 通常部署在服务器或路由器上，可跨网段通过 DHCP 中继代理转发请求，否则广播无法穿过路由器。',
      '408 常考：DORA 四报文的顺序与方向、客户端/服务器端口号、首次交互为何使用广播、T1/T2 的含义与比例、DHCP 能分配哪些参数、与静态分配的对比。记忆要点是“客户 68、服务 67，Discover 先广播，Offer 再应答，Request 声明选择，ACK 最后确认”。',
    ],
    points: [
      'DHCP 基于 UDP：客户端端口 68，服务器端口 67。',
      'DORA：Discover → Offer → Request → ACK。',
      '客户端首次无 IP，以 0.0.0.0 为源、255.255.255.255 为目的广播。',
      'T1 = 50% 租期单播续租，T2 = 87.5% 租期广播重新绑定。',
      'DHCP 自动分配 IP、子网掩码、默认网关、DNS 等参数。',
    ],
  },
  viz: 'array',
  vizData: {
    cells: [3600, 1800, 3150],
    steps: [
      {
        text: '假设服务器分配租期 3600 秒，客户端从收到 ACK 起开始计时。',
        cells: [3600],
        highlight: [0],
      },
      {
        text: 'T1 = 50% × 3600 = 1800 秒，客户端单播 DHCP Request 向原服务器续租。',
        cells: [3600, 1800],
        highlight: [1],
      },
      {
        text: '若 T1 续租成功，租期重置；若失败，继续等待 T2。',
        cells: [3600, 1800],
        highlight: [1],
      },
      {
        text: 'T2 = 87.5% × 3600 = 3150 秒，客户端广播 DHCP Request，向任意服务器重新绑定。',
        cells: [3600, 1800, 3150],
        highlight: [2],
      },
      {
        text: '若到 3600 秒仍未续租成功，租期到期，客户端停止使用该 IP 地址。',
        cells: [3600, 1800, 3150],
        highlight: [0, 1, 2],
      },
    ],
  },
  exercise: {
    kind: 'function',
    id: 'cn-dhcp-01',
    title: '计算 DHCP 租期续租计时点',
    statement:
      '实现 solve(leaseSeconds)。leaseSeconds 是 DHCP 服务器授予的租期长度（正整数，单位秒）。' +
      'DHCP 在租期的 50% 处设置 T1（单播续租），在租期的 87.5% 处设置 T2（广播重新绑定）。' +
      '请返回 [T1, T2]，单位秒，结果向下取整。',
    entry: 'solve',
    starter: STARTER,
    language: 'js',
    tests: [
      { name: '1 小时租期', args: [3600], expected: [1800, 3150] },
      { name: '2 小时租期', args: [7200], expected: [3600, 6300] },
      { name: '1000 秒租期', args: [1000], expected: [500, 875] },
      { name: '24 小时租期', args: [86400], expected: [43200, 75600] },
      { name: '10 分钟租期', args: [600], expected: [300, 525] },
      { name: '20 分钟租期', args: [1200], expected: [600, 1050] },
      { name: '900 秒向下取整', args: [900], expected: [450, 787] },
      { name: '60 秒向下取整', args: [60], expected: [30, 52] },
    ],
    hints: [
      'T1 是租期的一半：Math.floor(leaseSeconds / 2)。',
      'T2 是租期的 7/8：Math.floor(leaseSeconds * 7 / 8)。',
      '结果按秒向下取整，例如 900 秒的 T2 = 787.5 → 787。',
    ],
  },
  quiz: [
    {
      id: 'cn-dhcp-q1',
      stem: 'DHCP 客户端与服务器首次交互的正确报文顺序是？',
      options: [
        'Offer → Discover → ACK → Request',
        'Discover → Offer → Request → ACK',
        'Request → Offer → Discover → ACK',
        'Discover → Request → Offer → ACK',
      ],
      answer: 1,
      explain:
        '客户端先广播 Discover 寻找服务器，服务器回 Offer，客户端再广播 Request 声明选择，最后服务器回 ACK 确认，即 DORA。',
      syllabusId: 'C-CN-04-12',
    },
    {
      id: 'cn-dhcp-q2',
      stem: 'DHCP 客户端首次请求地址时通常使用什么方式发送 Discover？',
      options: ['单播到服务器 67 端口', '广播，因为客户端还没有 IP 地址', '组播到 224.0.0.1', '通过 TCP 三次握手'],
      answer: 1,
      explain:
        '客户端初次接入时没有 IP，只能以 0.0.0.0 为源地址、255.255.255.255 为目的地址广播 Discover；服务器和客户端分别使用 UDP 67 与 68 端口。',
      syllabusId: 'C-CN-04-12',
    },
    {
      id: 'cn-dhcp-q3',
      stem: 'DHCP 租期机制中，T1 通常等于租期的多少，采用什么方式续租？',
      options: [
        '50%，单播 Request 向原服务器续租',
        '87.5%，广播 Request 重新绑定',
        '100%，直接释放地址',
        '25%，向网关续租',
      ],
      answer: 0,
      explain:
        'T1 为租期 50%，客户端单播续租 Request 给原服务器；若失败，在租期 87.5% 的 T2 时刻广播 Request 重新绑定。',
      syllabusId: 'C-CN-04-12',
    },
  ],
};