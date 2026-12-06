import type { UnitContent } from './types';

const STARTER = `// 时分复用（TDM）线路速率：
// 同步 TDM：每路固定分配时隙，线路速率 = n * r；
// 统计 TDM：按平均占用率动态分配，速率 = n * r * occupancy / 100（四舍五入取整）。
// 参数：n 路数，r 每路数据率（b/s），occupancy 平均占用率（百分比 0~100）。
// 返回 [syncRate, statRate]。
function solve(n, r, occupancy) {
  // TODO: 分别计算同步与统计 TDM 的线路速率
  return [n * r, n * r];
}
`;

export const tdmUnit: UnitContent = {
  id: 'cn-tdm',
  title: '时分复用 TDM 与统计时分复用 STDM',
  course: '计算机网络',
  chapter: '物理层',
  level: 'advanced',
  summary:
    '时分复用把时间划分为等长时隙，各用户轮流占用固定时隙共享同一链路。同步 TDM 为每路固定分配时隙，线路速率 = n×r，即使无数据时隙也空占浪费；统计 TDM 按需动态分配，速率 = n×r×平均占用率，提高利用率但需缓冲与地址信息。',
  syllabus: [
    {
      syllabusId: 'C-CN-02-11',
      text: '时分复用 TDM 与统计时分复用 STDM 的原理与所需速率计算',
    },
  ],
  explain: {
    paragraphs: [
      '复用（multiplexing）是让多个信号共享同一条物理链路的技术。时分复用（TDM）把链路的使用时间划分成一个个等长的时隙，各路信号轮流占用属于自己的时隙，从而在时间上分隔、互不干扰。',
      '同步 TDM 为每一路固定分配时隙，时隙按固定顺序循环。复用线路需要的数据率等于各路数据率之和，即 n×r（n 路、每路 r b/s）。缺点是：当某一路暂时没有数据时，它占用的时隙仍然空着不能给别人用，造成带宽浪费。',
      '统计时分复用（STDM，又称异步 TDM）不预先固定分配时隙，而是按需动态分配：只有有数据的用户才占用时隙，时隙中通常还需携带地址信息以标识数据属于哪一路。这样链路利用率更高，所需速率可降为 n×r×平均占用率（占用率以百分比表示时要除以 100）。',
      '两者对比：同步 TDM 实现简单、时延固定，适合恒定速率业务；统计 TDM 利用率高、更灵活，但需要缓冲区和地址开销，且可能产生排队时延。计算题常给出路数、每路速率与平均占用率，要求分别求两种复用的线路速率。',
      '注意单位与取整：本题中 r 以 b/s 给出，占用率为 0~100 的百分数。统计 TDM 速率按 n×r×occupancy÷100 计算并四舍五入取整；同步 TDM 速率恒为 n×r，与占用率无关。',
    ],
    points: [
      '同步 TDM 线路速率 = n × r（各路速率之和）。',
      '统计 TDM 线路速率 = n × r × 平均占用率。',
      '同步 TDM 空闲时隙不能复用，会浪费带宽。',
      '统计 TDM 按需分配，利用率更高但需缓冲与地址开销。',
      '同步 TDM 时延固定，统计 TDM 可能有排队时延。',
    ],
  },
  viz: 'array',
  vizData: {
    cells: [8, 1000, 50, 8000, 4000],
    steps: [
      {
        text: '8 路信号，每路 1000 b/s，采用同步时分复用。',
        cells: [8, 1000, 0, 0, 0],
        highlight: [0, 1],
      },
      {
        text: '同步 TDM 线路速率 = 8 × 1000 = 8000 b/s。',
        cells: [8, 1000, 0, 8000, 0],
        highlight: [3],
      },
      {
        text: '若平均占用率仅 50%，统计 TDM 只需 8×1000×50% = 4000 b/s。',
        cells: [8, 1000, 50, 8000, 4000],
        highlight: [2, 4],
      },
      {
        text: '统计 TDM 把同步时隙里空闲的带宽省下来，提高了利用率。',
        cells: [8, 1000, 50, 8000, 4000],
        highlight: [4],
      },
    ],
  },
  exercise: {
    kind: 'function',
    id: 'cn-tdm-01',
    title: '计算同步与统计时分复用的线路速率',
    statement:
      '实现 solve(n, r, occupancy)：n 为复用的路数，r 为每路数据率（b/s），occupancy 为统计复用下的平均占用率（百分数 0~100）。返回 [syncRate, statRate]：syncRate = n×r；statRate = n×r×occupancy÷100 并四舍五入取整。',
    entry: 'solve',
    starter: STARTER,
    language: 'js',
    tests: [
      { name: '8 路 ×1000 b/s，占用率 50%', args: [8, 1000, 50], expected: [8000, 4000] },
      { name: '4 路 ×2000 b/s，占用率 25%', args: [4, 2000, 25], expected: [8000, 2000] },
      { name: '10 路 ×100 b/s，占用率 100%', args: [10, 100, 100], expected: [1000, 1000] },
      { name: '6 路 ×500 b/s，占用率 50%', args: [6, 500, 50], expected: [3000, 1500] },
      { name: '3 路 ×1200 b/s，占用率 75%', args: [3, 1200, 75], expected: [3600, 2700] },
      { name: '5 路 ×400 b/s，占用率 60%', args: [5, 400, 60], expected: [2000, 1200] },
    ],
    hints: [
      '同步 TDM 速率与占用率无关，恒为 n × r。',
      '统计 TDM 速率 = n × r × occupancy ÷ 100。',
      '用 Math.round 把统计速率四舍五入到整数。',
      '返回数组 [syncRate, statRate]。',
    ],
  },
  quiz: [
    {
      id: 'cn-tdm-q1',
      stem: '同步 TDM 中，若复用线路有 10 路、每路 2 kb/s，则线路所需数据率为？',
      options: ['2 kb/s', '10 kb/s', '20 kb/s', '200 kb/s'],
      answer: 2,
      explain: '同步 TDM 每路固定占一个时隙，线路速率 = 路数 × 每路速率 = 10 × 2 = 20 kb/s。',
      syllabusId: 'C-CN-02-11',
    },
    {
      id: 'cn-tdm-q2',
      stem: '与同步 TDM 相比，统计 TDM 的主要优点是？',
      options: [
        '完全不需要地址信息',
        '按需分配时隙，提高链路利用率',
        '时延固定不变',
        '不需要任何缓冲',
      ],
      answer: 1,
      explain: '统计 TDM 只为有数据的用户分配时隙，避免空闲时隙浪费，从而提高利用率；代价是需要地址标识与缓冲。',
      syllabusId: 'C-CN-02-11',
    },
    {
      id: 'cn-tdm-q3',
      stem: '8 路信号、每路 1000 b/s，若平均占用率为 50%，统计 TDM 所需线路速率约为？',
      options: ['8000 b/s', '4000 b/s', '500 b/s', '16000 b/s'],
      answer: 1,
      explain: '统计 TDM 速率 = n×r×占用率 = 8×1000×50% = 4000 b/s。',
      syllabusId: 'C-CN-02-11',
    },
  ],
};