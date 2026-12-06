import type { UnitContent } from './types';

const STARTER = `// 比较中断方式与 DMA 方式的 CPU 开销（单位：纳秒）。
// 中断方式：每个字节都中断一次；DMA：每块只中断一次。
// 参数：bytes 总字节数、cpuPerByteNs 每字节中断开销、blockBytes 每块字节数、cpuPerBlockNs 每块 DMA 开销。
function solve(bytes, cpuPerByteNs, blockBytes, cpuPerBlockNs) {
  const interruptNs = 0; // TODO: bytes * cpuPerByteNs
  const blocks = 0; // TODO: Math.ceil(bytes / blockBytes)
  const dmaNs = 0; // TODO: blocks * cpuPerBlockNs
  return [0, 0]; // TODO: 返回 [interruptNs, dmaNs]
}
`;

export const dmaUnit: UnitContent = {
  id: 'os-dma',
  title: 'DMA 控制方式',
  course: '操作系统',
  chapter: '输入输出管理',
  level: 'basic',
  summary:
    'DMA（直接内存访问）由 DMA 控制器在外设与内存之间直接成块传送数据，CPU 只在传送开始和结束时介入，因此比中断方式大幅减少中断次数。',
  syllabus: [{ syllabusId: 'C-OS-05-04', text: 'I/O 控制方式：DMA' }],
  explain: {
    paragraphs: [
      'DMA 是直接内存访问（Direct Memory Access）的缩写。它引入专门的 DMA 控制器，让外设与内存之间直接成块传送数据，数据不再经过 CPU 逐字节搬运。',
      '传送开始前，CPU 向 DMA 控制器设置内存起始地址、传送字节数和传送方向；传送过程中由 DMA 控制器接管总线并完成成块搬运；一整块传送结束后，DMA 控制器才向 CPU 发一次中断。',
      '与中断驱动方式对比：中断方式每传送一个字节或字都要打断 CPU 一次，开销随数据量线性增长；DMA 每块只中断一次，因而特别适合磁盘等高速、成块的数据传送。',
    ],
    points: [
      'DMA 由 DMA 控制器直接在外设与内存间成块传送，不逐字节经过 CPU。',
      'CPU 只在开始前设置参数、结束后处理一次中断。',
      '中断方式每个字节/字中断一次；DMA 每块中断一次，中断次数少。',
      'DMA 适合高速成块设备（磁盘、网卡等），CPU 开销显著降低。',
    ],
  },
  viz: 'array',
  vizData: {
    cells: [10240, 200],
    steps: [
      { text: '总量 1024 字节，中断方式每字节开销 10 ns：CPU 开销 10240 ns。', cells: [10240, 200], highlight: [0] },
      { text: 'DMA 每块 512 字节，共 2 块。', cells: [10240, 200], highlight: [0, 1] },
      { text: '每块 DMA 开销 100 ns：DMA 方式 CPU 开销 2×100 = 200 ns。', cells: [10240, 200], highlight: [1] },
      { text: '对比可见 DMA 把 CPU 的 I/O 开销从 10240 ns 降到 200 ns。', cells: [10240, 200], highlight: [0, 1] },
    ],
  },
  exercise: {
    kind: 'function',
    id: 'os-dma-01',
    title: '比较中断方式与 DMA 的 CPU 开销',
    statement:
      '实现 solve(bytes, cpuPerByteNs, blockBytes, cpuPerBlockNs)：中断方式 CPU 开销 = bytes × cpuPerByteNs；DMA 方式按块计费，块数 = ⌈bytes / blockBytes⌉（向上取整），总开销 = 块数 × cpuPerBlockNs。返回数组 [中断方式开销, DMA 方式开销]（单位 ns）。',
    entry: 'solve',
    starter: STARTER,
    language: 'js',
    tests: [
      { name: '两块数据', args: [1024, 10, 512, 100], expected: [10240, 200] },
      { name: '一块数据', args: [1000, 5, 1000, 50], expected: [5000, 50] },
      { name: '不足一块', args: [1, 3, 8, 7], expected: [3, 7] },
      { name: '零字节', args: [0, 10, 512, 100], expected: [0, 0] },
      { name: '四块数据', args: [2048, 2, 1024, 30], expected: [4096, 60] },
    ],
    hints: [
      '中断方式开销 = bytes * cpuPerByteNs。',
      '块数用 Math.ceil(bytes / blockBytes)，不足一块也按一块计。',
      '返回 [interruptNs, dmaNs]，顺序不要颠倒。',
    ],
  },
  quiz: [
    {
      id: 'q1',
      stem: 'DMA 方式下，外设与内存之间的数据传送主要由谁完成？',
      options: ['CPU 逐字节搬运', 'DMA 控制器直接在两者之间传送', '操作系统内核逐块拷贝', '中断服务程序'],
      answer: 1,
      explain: 'DMA 控制器接管总线，直接完成外设与内存之间的成块传送。',
      syllabusId: 'C-OS-05-04',
    },
    {
      id: 'q2',
      stem: '与中断驱动方式相比，DMA 方式的中断次数如何？',
      options: ['明显更多', '完全相同', '明显更少（每块一次）', '为零'],
      answer: 2,
      explain: '中断方式每个字节/字中断一次，DMA 每传完一块才中断一次。',
      syllabusId: 'C-OS-05-04',
    },
    {
      id: 'q3',
      stem: 'DMA 方式最适合下列哪种场景？',
      options: ['键盘逐字符输入', '高速磁盘的成块数据传送', '鼠标事件处理', '打印单个字符'],
      answer: 1,
      explain: 'DMA 适合数据量大、成块传送的高速设备，如磁盘。',
      syllabusId: 'C-OS-05-04',
    },
  ],
};