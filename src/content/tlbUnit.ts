import type { UnitContent } from './types';

const STARTER = `// TLB（快表）组相联结构计算 + 有效访问时间 EAT。
// 参数：
//   pageBits  虚拟页号位数
//   offsetBits 页内偏移位数（本题只用于说明，不参与标记位数计算）
//   entries   TLB 总表项数
//   ways      每组相联度
//   hitRate   TLB 命中率（百分数 0~100）
//   tlbTime   TLB 查询时间
//   memTime   一次内存访问时间
// 组数 = entries / ways；索引位数 = log2(组数)；标记位数 = pageBits - 索引位数。
// 串行查询：命中耗时 tlbTime+memTime，未命中耗时 tlbTime+2*memTime；EAT 四舍五入取整。
// 返回 [indexBits, tagBits, eat]。
function solve(pageBits, offsetBits, entries, ways, hitRate, tlbTime, memTime) {
  // TODO: 计算组索引位数、TLB 标记位数与有效访问时间
  return [0, 0, 0];
}
`;

export const tlbUnit: UnitContent = {
  id: 'co-tlb',
  title: 'TLB 快表：组相联结构与有效访问时间',
  course: '计算机组成原理',
  chapter: '存储系统',
  level: 'advanced',
  summary:
    'TLB 缓存页表项以减少地址转换访存。组相联 TLB 的组数 = 表项数 ÷ 相联度，索引位数 = log2(组数)，标记位数 = 虚拟页号位数 − 索引位数。串行查询下 EAT = h(t_TLB+t_mem) + (1−h)(t_TLB+2t_mem)。',
  syllabus: [
    {
      syllabusId: 'C-CO-03-19',
      text: 'TLB 快表',
    },
  ],
  explain: {
    paragraphs: [
      'TLB（Translation Lookaside Buffer，快表）是位于 MMU 中的高速相联存储器，用来缓存最近使用的页表项。TLB 命中时无需访问内存中的页表，可直接得到物理块号；未命中时才查内存页表。',
      '组相联 TLB 把表项分成若干组，每组 ways 项。组数 = 表项数 ÷ 相联度；组索引位数 = log2(组数)；虚拟页号中除去组索引位，剩余高位就是 TLB 标记。',
      '地址转换时，虚拟页号先按组索引位选出组，再用标记与组内各项并行比较；命中则取出物理块号，未命中则查内存页表并把该页表项调入 TLB（可能替换掉组内某项）。',
      '有效访问时间 EAT 要考虑 TLB 查询与内存访问的先后关系。本题采用串行查询：命中时耗时 tlbTime + memTime（查 TLB 后访问一次内存取数据）；未命中时耗时 tlbTime + 2×memTime（先查内存页表、再取数据）。',
      '若命中率为 h（百分数），EAT = (h/100)(tlbTime+memTime) + (1−h/100)(tlbTime+2memTime)。命中率越高，EAT 越接近一次访存；页表若有多级，未命中的访存次数还要相应增加。',
    ],
    points: [
      'TLB 缓存页表项，命中时省去查内存页表。',
      '组数 = 表项数 ÷ 相联度，索引位数 = log2(组数)。',
      'TLB 标记位数 = 虚拟页号位数 − 索引位数。',
      '串行查询命中 1 次内存访问，未命中 2 次内存访问。',
      'EAT = h(t_TLB+t_mem) + (1−h)(t_TLB+2t_mem)。',
    ],
  },
  viz: 'array',
  vizData: {
    cells: [20, 64, 4, 4, 16, 90, 10, 100, 120],
    steps: [
      {
        text: '虚拟页号 20 位，TLB 共 64 项、4 路组相联。',
        cells: [20, 64, 4, 0, 0, 0, 0, 0, 0],
        highlight: [0, 1, 2],
      },
      {
        text: '组数 = 64 ÷ 4 = 16，组索引位数 = log2(16) = 4。',
        cells: [20, 64, 4, 4, 0, 0, 0, 0, 0],
        highlight: [3],
      },
      {
        text: 'TLB 标记位数 = 20 − 4 = 16。',
        cells: [20, 64, 4, 4, 16, 0, 0, 0, 0],
        highlight: [4],
      },
      {
        text: '命中率 90%、TLB 10、内存 100：命中 110，未命中 210。',
        cells: [20, 64, 4, 4, 16, 90, 10, 100, 0],
        highlight: [5, 6, 7],
      },
      {
        text: 'EAT = 0.9×110 + 0.1×210 = 99 + 21 = 120。',
        cells: [20, 64, 4, 4, 16, 90, 10, 100, 120],
        highlight: [8],
      },
    ],
  },
  exercise: {
    kind: 'function',
    id: 'co-tlb-01',
    title: '计算 TLB 组相联索引/标记位数与 EAT',
    statement:
      '实现 solve(pageBits, offsetBits, entries, ways, hitRate, tlbTime, memTime)：pageBits 为虚拟页号位数，offsetBits 为页内偏移位数；TLB 共 entries 项、ways 路组相联（entries 能被 ways 整除且组数为 2 的幂）；hitRate 为命中率（百分数 0~100）；tlbTime、memTime 分别为 TLB 查询时间和一次内存访问时间。返回 [indexBits, tagBits, eat]：组数 = entries/ways，indexBits = log2(组数)，tagBits = pageBits − indexBits；串行查询下 EAT = (hitRate/100)(tlbTime+memTime) + (1−hitRate/100)(tlbTime+2memTime)，四舍五入取整。',
    entry: 'solve',
    starter: STARTER,
    language: 'js',
    tests: [
      {
        name: '20 位页号、64 项 4 路、命中 90%',
        args: [20, 12, 64, 4, 90, 10, 100],
        expected: [4, 16, 120],
      },
      {
        name: '16 位页号、16 项直接映射、命中 80%',
        args: [16, 12, 16, 1, 80, 5, 50],
        expected: [4, 12, 65],
      },
      {
        name: '24 位页号、32 项 8 路、命中 100%',
        args: [24, 12, 32, 8, 100, 2, 200],
        expected: [2, 22, 202],
      },
      {
        name: '32 位页号、128 项 2 路、命中 50%',
        args: [32, 12, 128, 2, 50, 10, 100],
        expected: [6, 26, 160],
      },
      {
        name: '全相联（仅 1 组）、命中 0%',
        args: [20, 12, 8, 8, 0, 4, 80],
        expected: [0, 20, 164],
      },
      {
        name: '全相联、命中 75%',
        args: [18, 12, 4, 4, 75, 6, 60],
        expected: [0, 18, 81],
      },
    ],
    hints: [
      '先算组数 = entries / ways，再取以 2 为底的对数得到索引位数。',
      '标记位数 = 虚拟页号位数 − 索引位数。',
      '命中耗时 = tlbTime + memTime，未命中耗时 = tlbTime + 2×memTime。',
      '按百分数加权后用 Math.round 四舍五入得到 EAT。',
    ],
  },
  quiz: [
    {
      id: 'co-tlb-q1',
      stem: 'TLB 命中时，完成一次数据访问还需要几次内存访问？',
      options: ['0 次', '1 次', '2 次', '3 次'],
      answer: 1,
      explain: 'TLB 命中直接得到物理块号，仍需访问一次内存取数据，因此共 1 次内存访问。',
      syllabusId: 'C-CO-03-19',
    },
    {
      id: 'co-tlb-q2',
      stem: 'TLB 未命中且所需页表项已在内存中，完成一次数据访问通常需要几次内存访问？',
      options: ['0 次', '1 次', '2 次', '4 次'],
      answer: 2,
      explain: '未命中时先访存查页表得到物理块号，再访存取数据，共 2 次内存访问。',
      syllabusId: 'C-CO-03-19',
    },
    {
      id: 'co-tlb-q3',
      stem: '虚拟页号 20 位，TLB 有 64 项、4 路组相联，则 TLB 索引位数与标记位数分别是？',
      options: ['4 位、16 位', '6 位、14 位', '2 位、18 位', '16 位、4 位'],
      answer: 0,
      explain: '组数 = 64/4 = 16，索引位数 = log2(16) = 4；标记位数 = 20 − 4 = 16。',
      syllabusId: 'C-CO-03-19',
    },
  ],
};