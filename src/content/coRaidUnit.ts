import type { UnitContent } from './types';

const STARTER = `// RAID 可用容量：level 为 'RAID0'/'RAID1'/'RAID3'/'RAID5'/'RAID10'，
// diskCount 为磁盘数量，diskSizeTB 为单盘容量（TB）。
// 返回该 RAID 级别下的可用容量（TB）。
function solve(level, diskCount, diskSizeTB) {
  // TODO: 根据 RAID 级别的冗余方式计算可用容量
  return 0;
}
`;

export const coRaidUnit: UnitContent = {
  id: 'co-raid',
  title: '磁盘阵列 RAID：常用级别的容量与容错',
  course: '计算机组成原理',
  chapter: '存储系统',
  level: 'advanced',
  summary:
    'RAID 通过把多块磁盘组合起来提升性能或可靠性：RAID0 条带化无冗余，RAID1 镜像，RAID3/RAID5 用校验盘或分布式校验容错一盘，RAID10 先镜像再条带。',
  syllabus: [
    {
      syllabusId: 'C-CO-03-21',
      text: '磁盘阵列 RAID（0/1/3/5/10）',
    },
  ],
  explain: {
    paragraphs: [
      '磁盘阵列（RAID）把多块独立磁盘按一定方式组织成一个逻辑盘，通过并行读写提高吞吐、通过冗余提高可靠性。不同级别在“容量利用率、读写性能、容错能力”三者之间做不同权衡。',
      'RAID0（条带化）：数据分成块轮流写到所有磁盘，无任何冗余。可用容量 = 全部磁盘容量之和 = n × 单盘容量，性能最高，但任意一块盘损坏都会导致整体数据丢失。',
      'RAID1（镜像）：两块磁盘互为主备，写数据时同时写两份。可用容量只有一半 = (n/2) × 单盘容量，容错能力强，但空间利用率低（50%）。',
      'RAID3 与 RAID5 都用“校验”实现容错，可容忍一块磁盘损坏。区别是 RAID3 使用一块专门的校验盘、按位异或校验；RAID5 把校验信息分散到各盘。二者的可用容量都是 (n − 1) × 单盘容量，即损失一块盘的容量用于校验。',
      'RAID10 是 RAID1 与 RAID0 的结合：先把磁盘两两镜像，再对镜像组做条带。可用容量为一半 = (n/2) × 单盘容量，兼具较好性能与容错（每组镜像中可有盘损坏）。408 常考各级别的容量公式与容错盘数，务必区分 RAID0/1/3/5/10 的冗余方式。',
    ],
    points: [
      'RAID0 条带化，无冗余：可用容量 = n × 单盘容量，无容错。',
      'RAID1 镜像：可用容量 = (n/2) × 单盘容量，空间利用率 50%。',
      'RAID3/RAID5 用校验容错一块盘：可用容量 = (n − 1) × 单盘容量。',
      'RAID10 先镜像后条带：可用容量 = (n/2) × 单盘容量。',
      'RAID3 校验集中在专用盘，RAID5 校验分散到各盘。',
    ],
  },
  viz: 'array',
  vizData: {
    cells: [8, 4, 6, 8, 4],
    steps: [
      {
        text: '4 块 2TB 磁盘组成 RAID0：全部容量可用 = 4 × 2 = 8TB，无冗余。',
        cells: [8, 0, 0, 0, 0],
        highlight: [0],
      },
      {
        text: '同样 4 块盘组成 RAID1（两两镜像）：可用容量 = (4/2) × 2 = 4TB。',
        cells: [8, 4, 0, 0, 0],
        highlight: [1],
      },
      {
        text: 'RAID3（专用校验盘）：可用容量 = (4 − 1) × 2 = 6TB，可容错一块盘。',
        cells: [8, 4, 6, 0, 0],
        highlight: [2],
      },
      {
        text: 'RAID5（分布式校验）：同样 = (4 − 1) × 2 = 6TB；5 块盘时 (5 − 1) × 2 = 8TB。',
        cells: [8, 4, 6, 8, 0],
        highlight: [3],
      },
      {
        text: 'RAID10：可用容量 = (4/2) × 2 = 4TB，兼具镜像容错与条带性能。',
        cells: [8, 4, 6, 8, 4],
        highlight: [4],
      },
    ],
  },
  exercise: {
    kind: 'function',
    id: 'co-raid-01',
    title: '计算不同 RAID 级别的可用容量',
    statement:
      "实现 solve(level, diskCount, diskSizeTB)。level 为字符串 'RAID0' / 'RAID1' / 'RAID3' / 'RAID5' / 'RAID10'；diskCount 为磁盘块数；diskSizeTB 为单块磁盘容量（单位 TB）。返回该 RAID 级别下的可用容量（单位 TB）。RAID1 与 RAID10 的磁盘数为偶数。",
    entry: 'solve',
    starter: STARTER,
    language: 'js',
    tests: [
      { name: 'RAID0 四盘', args: ['RAID0', 4, 2], expected: 8 },
      { name: 'RAID1 四盘', args: ['RAID1', 4, 2], expected: 4 },
      { name: 'RAID5 五盘', args: ['RAID5', 5, 2], expected: 8 },
      { name: 'RAID10 四盘', args: ['RAID10', 4, 2], expected: 4 },
      { name: 'RAID5 四盘', args: ['RAID5', 4, 1], expected: 3 },
      { name: 'RAID0 两盘', args: ['RAID0', 2, 4], expected: 8 },
      { name: 'RAID1 两盘', args: ['RAID1', 2, 1], expected: 1 },
      { name: 'RAID3 四盘', args: ['RAID3', 4, 2], expected: 6 },
    ],
    hints: [
      'RAID0 没有任何冗余，可用容量就是所有磁盘容量之和。',
      'RAID1 和 RAID10 各用一半容量做镜像，可用容量 = 磁盘数 / 2 × 单盘容量。',
      'RAID3 和 RAID5 损失一块盘的容量做校验，可用容量 = (磁盘数 − 1) × 单盘容量。',
    ],
  },
  quiz: [
    {
      id: 'co-raid-q1',
      stem: 'RAID5 使用 n 块磁盘、单盘容量为 C，其可用容量是？',
      options: ['n × C', '(n − 1) × C', '(n/2) × C', 'C'],
      answer: 1,
      explain: 'RAID5 采用分布式校验，相当于用一块盘的容量存放校验信息，故可用容量为 (n − 1) × C。',
      syllabusId: 'C-CO-03-21',
    },
    {
      id: 'co-raid-q2',
      stem: '下列哪种 RAID 级别没有任何冗余、不提供容错能力？',
      options: ['RAID0', 'RAID1', 'RAID5', 'RAID10'],
      answer: 0,
      explain: 'RAID0 只做条带化，没有镜像也没有校验，任意一块盘损坏都会导致数据无法恢复。',
      syllabusId: 'C-CO-03-21',
    },
    {
      id: 'co-raid-q3',
      stem: 'RAID10 的可用容量（n 块磁盘、单盘容量 C）是？',
      options: ['n × C', '(n − 1) × C', '(n/2) × C', '2 × C'],
      answer: 2,
      explain: 'RAID10 先做镜像再做条带，一半容量用于镜像冗余，因此可用容量为 (n/2) × C。',
      syllabusId: 'C-CO-03-21',
    },
  ],
};