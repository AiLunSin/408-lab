import type { UnitContent } from './types';

const STARTER = `// 固态硬盘寿命估算：
// TBW（Total Bytes Written）表示 SSD 在其寿命内可写入的总数据量（单位 TB）。
// 若每天写入 dailyGB（GB/天），按 1TB = 1000GB 折算，
// 可用天数 = floor(TBW × 1000 / 每天写入量)。
// solve(tbwTB, dailyGB)：返回可用天数（向下取整）。
function solve(tbwTB, dailyGB) {
  // TODO: 将 TBW 折成 GB 后除以每日写入量，并向下取整
  return 0;
}
`;

export const coSsdUnit: UnitContent = {
  id: 'co-ssd',
  title: '固态硬盘 SSD',
  course: '计算机组成原理',
  chapter: '存储系统',
  level: 'basic',
  summary:
    '固态硬盘（SSD）以闪存芯片作为存储介质，没有机械运动部件，具有随机读写快、抗震、低功耗、无噪音等优点；但存在擦写次数有限的寿命问题（以 TBW 衡量）和写放大现象。相比机械硬盘（HDD），SSD 随机访问性能远高，顺序读写也很出色，但单位容量成本更高、寿命受写入量影响。',
  syllabus: [
    {
      syllabusId: 'C-CO-03-22',
      text: '固态硬盘 SSD',
    },
  ],
  explain: {
    paragraphs: [
      '固态硬盘（SSD）是用闪存（Flash）芯片构成的辅助存储器，它没有磁盘、磁头等机械运动部件，因此随机读写速度极快，且抗震、低功耗、无噪音。',
      '与机械硬盘（HDD）相比，SSD 的优势在于随机访问性能：HDD 寻道和旋转等待带来毫秒级延迟，而 SSD 的随机读写可达微秒级。SSD 的顺序读写性能也很好，但相对 HDD 的优势不如随机访问明显。',
      'SSD 的主要不足是寿命与成本。闪存单元的擦写次数有限，SSD 的寿命常以 TBW（Total Bytes Written，总可写入字节数）衡量，表示在其寿命内可以写入的总数据量。日常写入量越大，寿命消耗越快。',
      '此外，SSD 存在写放大现象：由于闪存按块擦除、按页写入，修改一个页往往需要先搬移整块数据，导致实际写入闪存的数据量大于主机请求的数据量，加速寿命消耗。主控通过磨损均衡等技术来延长寿命。',
      '综合来看，SSD 适合追求随机性能、抗震与低功耗的场景；HDD 则在单位容量成本和大容量顺序存储上更有优势。',
    ],
    points: [
      'SSD 以闪存芯片为介质，无机械部件，随机读写快、抗震、低功耗、无噪音。',
      'HDD 有寻道与旋转延迟（毫秒级），SSD 随机访问达微秒级。',
      'SSD 寿命以 TBW（总可写入字节数）衡量，写入越多寿命消耗越快。',
      '写放大：修改需整块搬移，实际写入量大于请求量。',
      '磨损均衡用于延长 SSD 寿命；SSD 单位容量成本高于 HDD。',
    ],
  },
  viz: 'array',
  vizData: {
    cells: [600, 100, 6000],
    steps: [
      {
        text: 'SSD 寿命估算：TBW 折成 GB 后除以每日写入量，得到可用天数。',
        cells: [600, 100, 6000],
        highlight: [0, 1],
      },
      {
        text: 'TBW = 600TB，按 1TB = 1000GB 折合 600000GB。',
        cells: [600, 100, 6000],
        highlight: [0],
      },
      {
        text: '每天写入 100GB。',
        cells: [600, 100, 6000],
        highlight: [1],
      },
      {
        text: '可用天数 = 600000 ÷ 100 = 6000 天。',
        cells: [600, 100, 6000],
        highlight: [2],
      },
    ],
  },
  exercise: {
    kind: 'function',
    id: 'co-ssd-01',
    title: 'SSD 寿命天数估算',
    statement:
      '实现 solve(tbwTB, dailyGB)。tbwTB 为 SSD 的总可写入量（单位 TB），dailyGB 为每天写入量（单位 GB/天）。' +
      '按 1TB = 1000GB 折算，请返回可用天数（向下取整），即 floor(tbwTB × 1000 / dailyGB)。' +
      '例如 solve(600, 100) 返回 6000。',
    entry: 'solve',
    starter: STARTER,
    language: 'js',
    tests: [
      { name: '600TB 每天100GB', args: [600, 100], expected: 6000 },
      { name: '300TB 每天50GB', args: [300, 50], expected: 6000 },
      { name: '150TB 每天30GB', args: [150, 30], expected: 5000 },
      { name: '1200TB 每天200GB', args: [1200, 200], expected: 6000 },
      { name: '240TB 每天20GB', args: [240, 20], expected: 12000 },
      { name: '500TB 每天40GB', args: [500, 40], expected: 12500 },
      { name: '100TB 每天10GB', args: [100, 10], expected: 10000 },
      { name: '2000TB 每天500GB', args: [2000, 500], expected: 4000 },
      { name: '300TB 每天80GB', args: [300, 80], expected: 3750 },
    ],
    hints: [
      '先把 TBW（TB）乘以 1000 折成 GB。',
      '再除以每天写入量 dailyGB。',
      '结果向下取整，用 Math.floor 保证返回整数天数。',
    ],
  },
  quiz: [
    {
      id: 'co-ssd-q1',
      stem: '衡量 SSD 寿命的常见指标是？',
      options: ['RPM（转速）', 'TBW（总可写入字节数）', '平均寻道时间', '缓存容量'],
      answer: 1,
      explain: 'SSD 采用闪存，寿命由可写入总量决定，常用 TBW（Total Bytes Written，总可写入字节数）衡量。',
      syllabusId: 'C-CO-03-22',
    },
    {
      id: 'co-ssd-q2',
      stem: '与机械硬盘 HDD 相比，SSD 最突出的优势是？',
      options: [
        '单位容量成本更低',
        '随机读写速度快、抗震、无噪音',
        '存储容量更大',
        '寿命无限',
      ],
      answer: 1,
      explain: 'SSD 无机械部件，随机读写达微秒级，且抗震、低功耗、无噪音；其单位容量成本高于 HDD，寿命受写入量限制。',
      syllabusId: 'C-CO-03-22',
    },
    {
      id: 'co-ssd-q3',
      stem: 'SSD 中的“写放大”是指？',
      options: [
        '实际写入闪存的数据量大于主机请求写入的数据量',
        '硬盘容量随使用时间不断增大',
        '写入速度随时间越来越快',
        '缓存数据被重复读取',
      ],
      answer: 0,
      explain: '由于闪存按块擦除、按页写入，修改数据常需整块搬移，导致实际写入闪存的数据量大于主机请求量，即写放大，会加速寿命消耗。',
      syllabusId: 'C-CO-03-22',
    },
  ],
};