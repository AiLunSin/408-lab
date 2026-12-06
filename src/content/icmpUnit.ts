import type { UnitContent } from './types';

const STARTER = `// types：若干 ICMP 类型号（数字）。
// 返回每个类型号所属的报文类别：差错报告 / 询问；无法识别返回“未知”。
function solve(types) {
  // TODO: 补全询问报文（回送、时间戳等）与未知类型
  const err = new Set([3, 4, 5, 11, 12]);
  return types.map((t) => (err.has(t) ? '差错报告' : '其他'));
}
`;

export const icmpUnit: UnitContent = {
  id: 'cn-icmp',
  title: 'ICMP 网际控制报文协议',
  course: '计算机网络',
  chapter: '网络层',
  level: 'advanced',
  summary:
    'ICMP 是网络层协议，用于在主机和路由器之间传递差错报告与询问信息，其报文封装在 IP 数据报中传输。ICMP 报文分为差错报告报文和询问报文两类，是 ping 与 traceroute 的基础。',
  syllabus: [
    {
      syllabusId: 'C-CN-04-13',
      text: 'ICMP 网际控制报文协议',
    },
  ],
  explain: {
    paragraphs: [
      'ICMP（Internet Control Message Protocol，网际控制报文协议）是网络层的重要协议，用于让主机或路由器报告差错情况、提供有关异常情况的信息。ICMP 报文并不直接交给数据链路层，而是先封装在 IP 数据报中再发送，因此 ICMP 属于网络层协议。',
      'ICMP 报文分为两大类：差错报告报文和询问报文。差错报告报文用于向源主机报告传输过程中出现的错误，主要有：终点不可达（类型 3）、源点抑制（类型 4，现已较少使用）、改变路由/重定向（类型 5）、时间超过（类型 11）、参数问题（类型 12）。',
      '询问报文用于主机或路由器向其他设备查询信息，常见的有：回送请求与回送应答（类型 8 与类型 0）、时间戳请求与时间戳应答（类型 13 与类型 14）、地址掩码请求与应答等。ping 命令利用回送请求/应答测试连通性，traceroute（tracert）利用时间超过报文探测路径。',
      '使用 ICMP 差错报告有几条重要规则：对 ICMP 差错报告报文本身不再发送差错报告报文；对分片的数据报，若只对第一个分片发送差错报文；对多播地址的数据报不发送差错报文；对特殊地址（如 127.0.0.1）不发送差错报文。理解这些规则有助于应对选择题。',
    ],
    points: [
      'ICMP 属网络层，报文封装在 IP 数据报中传输。',
      '两类报文：差错报告报文与询问报文。',
      '差错报告：终点不可达 3、源点抑制 4、重定向 5、时间超过 11、参数问题 12。',
      '询问报文：回送请求/应答（8/0）、时间戳请求/应答（13/14）。',
      '差错报告报文本身不再产生差错报告；ping/traceroute 均基于 ICMP。',
    ],
  },
  viz: 'array',
  vizData: {
    cells: [3, 8, 11, 0],
    steps: [
      {
        text: 'ICMP 报文封装在 IP 数据报中传输，属于网络层。',
        cells: [3, 8, 11, 0],
        highlight: [0, 1, 2, 3],
      },
      {
        text: '终点不可达（类型 3）是差错报告报文。',
        cells: [3, 8, 11, 0],
        highlight: [0],
      },
      {
        text: '回送请求（类型 8）是询问报文，ping 使用它。',
        cells: [3, 8, 11, 0],
        highlight: [1],
      },
      {
        text: '时间超过（类型 11）是差错报告报文，traceroute 使用它。',
        cells: [3, 8, 11, 0],
        highlight: [2],
      },
      {
        text: '回送应答（类型 0）是询问报文。',
        cells: [3, 8, 11, 0],
        highlight: [3],
      },
    ],
  },
  exercise: {
    kind: 'function',
    id: 'cn-icmp-01',
    title: '判别 ICMP 报文类别',
    statement:
      '实现 solve(types)。types 是若干 ICMP 类型号（数字）组成的数组，返回与输入等长的新数组，给出每个类型号所属的报文类别：「差错报告」或「询问」；无法识别的返回「未知」。差错报告类型：3、4、5、11、12；询问类型：0、8、13、14。',
    entry: 'solve',
    starter: STARTER,
    language: 'js',
    tests: [
      {
        name: '终点不可达、回送请求、时间超过、回送应答',
        args: [[3, 8, 11, 0]],
        expected: ['差错报告', '询问', '差错报告', '询问'],
      },
      {
        name: '重定向、参数问题、时间戳请求、时间戳应答',
        args: [[5, 12, 13, 14]],
        expected: ['差错报告', '差错报告', '询问', '询问'],
      },
      {
        name: '源点抑制与时间戳应答',
        args: [[4, 14]],
        expected: ['差错报告', '询问'],
      },
      {
        name: '回送请求与回送应答',
        args: [[8, 0]],
        expected: ['询问', '询问'],
      },
      {
        name: '空数组',
        args: [[]],
        expected: [],
      },
      {
        name: '未知类型返回未知',
        args: [[99]],
        expected: ['未知'],
      },
      {
        name: '重复差错类型与一个询问',
        args: [[3, 3, 8]],
        expected: ['差错报告', '差错报告', '询问'],
      },
      {
        name: '参数问题、时间戳请求、重定向',
        args: [[12, 13, 5]],
        expected: ['差错报告', '询问', '差错报告'],
      },
    ],
    hints: [
      '准备两个集合：差错报告 {3,4,5,11,12}、询问 {0,8,13,14}。',
      '先查差错集合再查询问集合，都不在则返回「未知」。',
      '用 map 保持输出与输入等长、顺序一致。',
    ],
  },
  quiz: [
    {
      id: 'cn-icmp-q1',
      stem: 'ICMP 协议属于 TCP/IP 体系结构中的哪一层？',
      options: ['应用层', '传输层', '网络层', '数据链路层'],
      answer: 2,
      explain: 'ICMP 用于报告差错与传递询问信息，其报文封装在 IP 数据报中，属于网络层协议。',
      syllabusId: 'C-CN-04-13',
    },
    {
      id: 'cn-icmp-q2',
      stem: '下列属于 ICMP 差错报告报文的是？',
      options: ['回送请求', '终点不可达', '时间戳请求', '回送应答'],
      answer: 1,
      explain: '终点不可达（类型 3）属于差错报告报文；回送请求/应答、时间戳请求属于询问报文。',
      syllabusId: 'C-CN-04-13',
    },
    {
      id: 'cn-icmp-q3',
      stem: 'ICMP 报文是封装在下列哪种数据单元中传输的？',
      options: ['TCP 报文段', 'UDP 用户数据报', 'IP 数据报', '以太网帧'],
      answer: 2,
      explain: 'ICMP 报文并不直接交给链路层，而是先封装进 IP 数据报，再交由链路层传输。',
      syllabusId: 'C-CN-04-13',
    },
  ],
};