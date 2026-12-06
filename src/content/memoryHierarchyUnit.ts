import type { UnitContent } from './types';

const STARTER = `// 计算 Cache-主存层次的平均访问时间（单位与 cacheTime / memoryTime 一致）。
// hitRate 为命中率（0~1），cacheTime 为 Cache 访问时间，memoryTime 为主存访问时间。
// 未命中时先访问 Cache 未果，再访问主存，总时间 = cacheTime + memoryTime。
// 平均访问时间 = hitRate * cacheTime + (1 - hitRate) * (cacheTime + memoryTime)。
function solve(hitRate, cacheTime, memoryTime) {
  // TODO: 按公式计算并返回平均访问时间
  return 0;
}
`;

export const memoryHierarchyUnit: UnitContent = {
  id: 'co-memory-hierarchy',
  title: '存储层次结构',
  course: '计算机组成原理',
  chapter: '存储系统',
  level: 'basic',
  summary:
    '计算机存储系统按寄存器—Cache—主存—辅存构成金字塔：越靠近 CPU 速度越快、容量越小、成本越高。Cache-主存层由硬件实现、对程序员透明；主存-辅存层由操作系统与硬件共同实现，是虚拟存储的基础。',
  syllabus: [
    {
      syllabusId: 'C-CO-03-01',
      text: '存储层次结构',
    },
  ],
  explain: {
    paragraphs: [
      '计算机需要同时满足“速度快、容量大、成本低”三个相互矛盾的目标，单一种存储器无法兼顾，于是采用多层次结构：寄存器、Cache、主存、辅存（磁盘等）自上而下排列，形成一个金字塔。',
      '越靠近 CPU 的层次速度越快、容量越小、每比特成本越高；越往下速度越慢、容量越大、成本越低。寄存器在 CPU 内部，速度最快但数量极少；Cache 用 SRAM 实现，速度接近 CPU；主存用 DRAM 实现，容量较大；辅存容量最大、非易失，但访问慢几个数量级。',
      '整个层次依靠程序访问的局部性原理发挥作用：时间局部性指刚访问过的数据很可能再次被访问；空间局部性指刚访问位置附近的数据很可能被访问。因此把最近常用的数据放到上层，就能用较小容量的高速存储器获得接近高速存储的访问体验。',
      '两个层次的管理方式不同：Cache-主存层完全由硬件实现地址映射、替换和写策略，对程序员透明，程序员感觉不到 Cache 的存在；主存-辅存层由操作系统和硬件共同实现，通过虚拟存储把主存当作辅存的缓存，对应用程序提供大容量地址空间。',
      '衡量 Cache-主存层性能常用平均访问时间 AMAT。设命中率为 h、Cache 访问时间为 tc、主存访问时间为 tm，未命中时先访问 Cache 再访问主存，则 AMAT = h×tc + (1-h)×(tc+tm)。命中率越高，平均访问时间越接近 Cache 访问时间。',
    ],
    points: [
      '存储层次自上而下：寄存器—Cache—主存—辅存，速度递减、容量递增、成本递减。',
      'Cache-主存层由硬件实现，对程序员透明。',
      '主存-辅存层由操作系统与硬件共同实现，是虚拟存储的基础。',
      '层次结构能奏效的根本原因是程序具有时间局部性与空间局部性。',
      'AMAT = h×tc + (1-h)×(tc+tm)，命中率越高平均访问时间越短。',
    ],
  },
  viz: 'array',
  vizData: {
    cells: [1, 2, 3, 4],
    steps: [
      {
        text: '存储金字塔：1 寄存器、2 Cache、3 主存、4 辅存，越往上越快越小越贵。',
        cells: [1, 2, 3, 4],
        highlight: [],
      },
      {
        text: '寄存器在 CPU 内部，速度最快，但数量只有几十个，程序员可见。',
        cells: [1, 2, 3, 4],
        highlight: [0],
      },
      {
        text: 'Cache 用 SRAM，速度接近 CPU，由硬件自动管理，对程序员透明。',
        cells: [1, 2, 3, 4],
        highlight: [1],
      },
      {
        text: '主存用 DRAM，容量较大、需要刷新；主存-辅存层由 OS 与硬件共同管理。',
        cells: [1, 2, 3, 4],
        highlight: [2],
      },
      {
        text: '辅存（磁盘）容量最大、非易失，但速度最慢，用来存放暂时不用的程序和数据。',
        cells: [1, 2, 3, 4],
        highlight: [3],
      },
    ],
  },
  exercise: {
    kind: 'function',
    id: 'co-memory-hierarchy-01',
    title: '计算 Cache-主存平均访问时间',
    statement:
      '实现 solve(hitRate, cacheTime, memoryTime)。hitRate 为 Cache 命中率（0~1），cacheTime 为 Cache 访问时间，memoryTime 为主存访问时间。未命中时需要先访问 Cache 再访问主存，总时间为 cacheTime + memoryTime。返回平均访问时间，公式为 hitRate × cacheTime + (1 - hitRate) × (cacheTime + memoryTime)，结果为一个数字。',
    entry: 'solve',
    starter: STARTER,
    language: 'js',
    tests: [
      { name: '命中率 100% 时只需访问 Cache', args: [1, 2, 100], expected: 2 },
      { name: '命中率 0% 时每次都要访问主存', args: [0, 2, 100], expected: 102 },
      { name: '命中率 50%、Cache 2、主存 10', args: [0.5, 2, 10], expected: 7 },
      { name: '命中率 25%、Cache 4、主存 12', args: [0.25, 4, 12], expected: 13 },
      { name: '命中率 75%、Cache 8、主存 8', args: [0.75, 8, 8], expected: 10 },
      { name: 'Cache 1、主存 99、命中率 50%', args: [0.5, 1, 99], expected: 50.5 },
      { name: '命中率 100% 且 Cache 很快', args: [1, 0.5, 20], expected: 0.5 },
    ],
    hints: [
      '未命中的时间 = cacheTime + memoryTime，不要漏掉先访问 Cache 的时间。',
      '命中部分时间 = hitRate × cacheTime。',
      '未命中部分时间 = (1 - hitRate) × (cacheTime + memoryTime)。',
      '两部分相加即为平均访问时间。',
    ],
  },
  quiz: [
    {
      id: 'co-memory-hierarchy-q1',
      stem: '在存储层次结构中，越靠近 CPU 的存储器通常具有什么特点？',
      options: [
        '速度更快、容量更小、每比特成本更高',
        '速度更慢、容量更大、每比特成本更低',
        '速度更快、容量更大、成本更低',
        '速度与容量都居中，成本最低',
      ],
      answer: 0,
      explain: '金字塔越往上越靠近 CPU，速度越快、容量越小、每比特成本越高；越往下则相反。',
      syllabusId: 'C-CO-03-01',
    },
    {
      id: 'co-memory-hierarchy-q2',
      stem: 'Cache-主存层次与主存-辅存层次的管理方式，下列说法正确的是？',
      options: [
        '两层都由操作系统统一管理',
        'Cache-主存层由硬件实现、对程序员透明；主存-辅存层由 OS 与硬件共同实现',
        '两层都对程序员完全透明',
        '主存-辅存层只由硬件实现，与操作系统无关',
      ],
      answer: 1,
      explain: 'Cache-主存层由硬件自动完成映射、替换与写策略，对程序员透明；主存-辅存层通过虚拟存储由操作系统和硬件共同管理。',
      syllabusId: 'C-CO-03-01',
    },
    {
      id: 'co-memory-hierarchy-q3',
      stem: '设 Cache 访问时间 2ns、主存访问时间 10ns、命中率 50%，未命中时先访问 Cache 再访问主存，平均访问时间约为？',
      options: ['5ns', '6ns', '7ns', '12ns'],
      answer: 2,
      explain: 'AMAT = 0.5×2 + 0.5×(2+10) = 1 + 6 = 7ns。',
      syllabusId: 'C-CO-03-01',
    },
  ],
};