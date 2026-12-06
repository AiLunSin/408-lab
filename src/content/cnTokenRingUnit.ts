import type { UnitContent } from './types';

const STARTER = `// 令牌环访问控制：
// n 个站点 0..n-1 环状连接，令牌当前在站点 start 手中。
// 从 start 开始沿 0,1,...,n-1,0 的顺序传递令牌，只有持有令牌且 wants[i]
// 为 true 的站点才发送数据。返回第一个获得发送机会的站点编号；
// 绕环一圈无人发送时返回 -1。
function solve(n, start, wants) {
  // TODO: 从 start 出发按环序检查 wants
  return -2;
}
`;

export const cnTokenRingUnit: UnitContent = {
  id: 'cn-token-ring',
  title: '令牌传递访问（令牌环/令牌总线）',
  course: '计算机网络',
  chapter: '数据链路层',
  level: 'advanced',
  summary:
    '令牌环网中，一个称为令牌（token）的特殊帧沿环依次传递，只有持有令牌且有待发数据的站点才能发送；发送完把令牌交给下一站。由于同一时刻只有一个令牌，令牌环不会发生冲突，重载时效率高、时延确定，但轻载时站点要等待令牌空转、时延较大，且令牌丢失或重复需要监控站处理。令牌总线把环的逻辑顺序叠加在总线物理拓扑上，兼具令牌访问与总线结构。',
  syllabus: [
    {
      syllabusId: 'C-CN-03-15',
      text: '令牌传递访问（令牌环、令牌总线）',
    },
  ],
  explain: {
    paragraphs: [
      '令牌环（Token Ring）是一种确定性的介质访问控制方法。环上的站点首尾相连构成一个闭合环路，一个特殊的 3 字节令牌帧（或令牌/数据帧中的令牌位）沿环单向逐站传递。只有拿到令牌的站点才有权发送数据，发送时把令牌置为“忙”并附上数据帧，数据绕环一周由目的站复制，回到源站后由源站移除。',
      '令牌环不会发生冲突：因为环上任何时刻最多只有一个令牌，也就最多只有一个站点在发送。这使它在高负载下仍能保持稳定吞吐量和确定的访问时延，适合对实时性有要求的场景。站点的发送机会按令牌绕环的顺序轮转，各站地位平等（可配合优先级位实现优先级）。',
      '令牌环的缺点是：轻负载时站点必须等待令牌绕环到达，平均等待时间较长，带宽利用率不高；令牌可能因站点故障或干扰而丢失，也可能出现重复令牌，需要设置监控站（monitor）检测并重新生成令牌；环上任一处断线都可能影响整个环，通常用星型布线加多站访问单元 MAU 提供容错。',
      '令牌总线（Token Bus）把令牌传递的逻辑环叠加在物理总线上：各站按地址排成一个逻辑环，令牌按逻辑顺序在站间传递，拿到令牌的站可在总线上发送。它兼具令牌访问无冲突、时延确定的优点和总线拓扑布线简单、易于扩展的优点，但逻辑环的建立、插入与删除站点较复杂。',
      '与 CSMA/CD 对比：CSMA/CD 采用竞争方式，轻载时延小、重载时冲突多、效率下降；令牌传递采用轮转方式，轻载要等令牌、重载无冲突。408 常考令牌环的令牌格式、令牌环与令牌总线的区别、令牌环的优缺点，以及和 CSMA/CD 的适用场景比较。',
    ],
    points: [
      '令牌环中令牌沿环逐站传递，只有持有令牌的站点才能发送。',
      '同一时刻只有一个令牌，故不会冲突，重载效率高、时延确定。',
      '轻载时需等待令牌空转，时延较大、带宽利用率较低。',
      '令牌可能丢失或重复，需要监控站检测并恢复。',
      '令牌总线 = 物理总线 + 逻辑环；与 CSMA/CD 相比无冲突但轻载时延大。',
    ],
  },
  viz: 'array',
  vizData: {
    cells: [0, 1, 2, 3],
    steps: [
      {
        text: '4 个站点 0~3 组成令牌环，令牌当前在站点 0 手中。',
        cells: [0, 1, 2, 3],
        highlight: [0],
      },
      {
        text: '站点 0 无数据要发，把令牌交给站点 1。',
        cells: [0, 1, 2, 3],
        highlight: [1],
      },
      {
        text: '站点 1 无数据要发，把令牌交给站点 2。',
        cells: [0, 1, 2, 3],
        highlight: [2],
      },
      {
        text: '站点 2 有待发数据，持有令牌并开始发送，令牌被置忙。',
        cells: [0, 1, 2, 3],
        highlight: [2],
      },
      {
        text: '站点 2 发送完毕释放令牌，令牌继续传给站点 3；本次获得发送机会的是站点 2。',
        cells: [0, 1, 2, 3],
        highlight: [3],
      },
    ],
  },
  exercise: {
    kind: 'function',
    id: 'cn-token-ring-01',
    title: '模拟令牌环的发送机会',
    statement:
      '实现 solve(n, start, wants)。环上有 n 个站点，编号 0..n-1 按环序连接（n-1 的下一个是 0）。令牌当前在站点 start 手中，wants 是长度为 n 的布尔数组，wants[i] 为 true 表示站点 i 有待发数据。令牌从 start 开始沿环序逐站传递，持有令牌且 wants[i] 为 true 的站点立即获得发送机会。' +
      '请返回第一个获得发送机会的站点编号；若令牌绕环一圈都没有站点要发送，返回 -1。' +
      '例如 n=4、start=2、wants=[true,false,false,false] 时，令牌从 2 经 3 传到 0，返回 0。',
    entry: 'solve',
    starter: STARTER,
    language: 'js',
    tests: [
      { name: '起点自己就要发送', args: [4, 0, [true, false, false, false]], expected: 0 },
      { name: '向前找到站点 2', args: [4, 1, [false, false, true, false]], expected: 2 },
      { name: '绕环回到站点 0', args: [4, 2, [true, false, false, false]], expected: 0 },
      { name: '无人发送', args: [3, 0, [false, false, false]], expected: -1 },
      { name: '起点为末端且自身发送', args: [3, 2, [false, false, true]], expected: 2 },
      { name: '五站点起点 4 自身发送', args: [5, 4, [false, false, false, false, true]], expected: 4 },
      { name: '单站点且发送', args: [1, 0, [true]], expected: 0 },
      { name: '单站点且不发送', args: [1, 0, [false]], expected: -1 },
      { name: '多个请求取环序第一个', args: [4, 0, [false, true, true, false]], expected: 1 },
    ],
    hints: [
      '从 k = 0 到 n-1 遍历，当前站点下标为 (start + k) % n。',
      '遇到第一个 wants[i] === true 的站点就返回 i。',
      '一圈都没有请求时返回 -1。',
    ],
  },
  quiz: [
    {
      id: 'cn-token-ring-q1',
      stem: '令牌环网不会发生冲突的根本原因是？',
      options: [
        '所有站点同时发送',
        '环上同一时刻最多只有一个令牌，只有持有令牌的站点才能发送',
        '采用随机退避算法',
        '站点按 IP 地址排序发送',
      ],
      answer: 1,
      explain:
        '令牌环中令牌沿环唯一传递，持有令牌者才可发送，因此同一时刻至多一个站点发送，不会出现 CSMA/CD 那样的冲突。',
      syllabusId: 'C-CN-03-15',
    },
    {
      id: 'cn-token-ring-q2',
      stem: '与 CSMA/CD 相比，令牌环在轻负载下的主要不足是？',
      options: [
        '冲突概率更高',
        '站点必须等待令牌绕环到达，平均时延较大',
        '无法支持优先级',
        '不能用于局域网',
      ],
      answer: 1,
      explain:
        '轻负载时令牌仍在环上逐站空转，想要发送的站点必须等令牌到达，因此时延较大、带宽利用率不如竞争方式。',
      syllabusId: 'C-CN-03-15',
    },
    {
      id: 'cn-token-ring-q3',
      stem: '令牌总线（Token Bus）的特点是？',
      options: [
        '物理上是环、逻辑上是总线',
        '物理上是总线、逻辑上按地址构成环，令牌在逻辑环中传递',
        '完全不需要令牌',
        '只适用于无线网络',
      ],
      answer: 1,
      explain:
        '令牌总线在物理总线上按站地址建立一个逻辑环，令牌按逻辑环顺序传递，兼具总线布线与令牌访问无冲突的特点。',
      syllabusId: 'C-CN-03-15',
    },
  ],
};