import type { UnitContent } from './types';

const STARTER = `// 计算磁盘一次访问的平均时间（毫秒），保留两位小数。
// 参数：seekMs 平均寻道时间、rpm 转速（转/分）、sectors 传输扇区数、sectorsPerSec 每秒传输扇区数。
function solve(seekMs, rpm, sectors, sectorsPerSec) {
  const rotateMs = 0; // TODO: 平均旋转延迟 = 半圈时间，30000 / rpm
  const transferMs = 0; // TODO: 传输时间 = sectors / sectorsPerSec 秒，换算成毫秒
  return 0; // TODO: 三者相加并保留两位小数
}
`;

export const diskAccessUnit: UnitContent = {
  id: 'co-disk-access',
  title: '磁盘结构与平均访问时间',
  course: '计算机组成原理',
  chapter: '存储系统',
  level: 'advanced',
  summary:
    '磁盘访问时间由平均寻道时间、平均旋转延迟和传输时间三部分组成。本单元用公式计算并比较各组成部分的影响。',
  syllabus: [
    { syllabusId: 'C-CO-03-20', text: '外存储器：磁盘结构与访问时间' },
  ],
  explain: {
    paragraphs: [
      '磁盘是机械式外存储器，数据分布在盘片的同心磁道上，读写靠磁头移动到目标磁道、等待目标扇区转到磁头下方后完成。',
      '一次磁盘访问时间 = 平均寻道时间 + 平均旋转延迟 + 传输时间。寻道时间是磁头移动到目标磁道所需时间；旋转延迟是等待目标扇区转到磁头下方的时间，平均为旋转半圈；传输时间等于要传送的数据量除以数据传输率。',
      '若磁盘转速为每分钟 r 转，转一圈用时 60/r 秒，平均旋转延迟为半圈即 30/r 秒，换算成毫秒为 30000/r ms。转速越高，平均旋转延迟越小，但寻道时间不随转速降低。',
    ],
    points: [
      '访问时间 = 寻道时间 + 旋转延迟 + 传输时间。',
      '平均旋转延迟 = 半圈时间 = 30000 / rpm（毫秒）。',
      '传输时间 = 数据量 / 传输率，注意单位换算。',
      '提高转速主要减少旋转延迟，不能减少寻道时间。',
    ],
  },
  viz: 'array',
  vizData: {
    cells: [10, 4.17, 80],
    steps: [
      { text: '平均寻道时间：给定 10 ms。', cells: [10, 4.17, 80], highlight: [0] },
      { text: '转速 7200 转/分：平均旋转延迟 = 30000 / 7200 ≈ 4.17 ms。', cells: [10, 4.17, 80], highlight: [1] },
      { text: '传输 64 个扇区，每秒 800 扇区：传输时间 = 64 / 800 × 1000 = 80 ms。', cells: [10, 4.17, 80], highlight: [2] },
      { text: '平均访问时间 = 10 + 4.17 + 80 = 94.17 ms。', cells: [10, 4.17, 80], highlight: [0, 1, 2] },
    ],
  },
  exercise: {
    kind: 'function',
    id: 'co-disk-access-01',
    title: '计算磁盘平均访问时间',
    statement:
      '实现 solve(seekMs, rpm, sectors, sectorsPerSec)：计算一次磁盘访问的平均时间（毫秒）。公式：平均寻道时间 seekMs + 平均旋转延迟 30000/rpm + 传输时间 sectors/sectorsPerSec×1000。结果四舍五入保留两位小数。',
    entry: 'solve',
    starter: STARTER,
    language: 'js',
    tests: [
      { name: '常规参数', args: [10, 7200, 64, 800], expected: 94.17 },
      { name: '无寻道', args: [0, 6000, 100, 1000], expected: 105 },
      { name: '低速磁盘', args: [5, 3600, 10, 100], expected: 113.33 },
      { name: '高速磁盘', args: [2, 12000, 8, 400], expected: 24.5 },
      { name: '零传输', args: [8, 7200, 0, 800], expected: 12.17 },
    ],
    hints: [
      '平均旋转延迟（毫秒）= 30000 / rpm。',
      '传输时间（毫秒）= sectors / sectorsPerSec * 1000。',
      '最后 return Math.round(total * 100) / 100 完成保留两位小数。',
    ],
  },
  quiz: [
    {
      id: 'q1',
      stem: '磁盘访问时间由哪三部分组成？',
      options: ['寻道时间 + 旋转延迟 + 传输时间', '寻道时间 + 传输时间', '旋转延迟 + 传输时间', '仅传输时间'],
      answer: 0,
      explain: '一次磁盘访问需要寻道、等待扇区旋转到位、再传输数据。',
      syllabusId: 'C-CO-03-20',
    },
    {
      id: 'q2',
      stem: '若磁盘转速为每分钟 r 转，则平均旋转延迟为？',
      options: ['60000/r 毫秒', '30000/r 毫秒', '1000/r 毫秒', '600/r 毫秒'],
      answer: 1,
      explain: '转一圈 60/r 秒，平均等待半圈 30/r 秒，即 30000/r 毫秒。',
      syllabusId: 'C-CO-03-20',
    },
    {
      id: 'q3',
      stem: '提高磁盘转速主要能减少以下哪一项时间？',
      options: ['寻道时间', '旋转延迟', '传输时间', '排队时间'],
      answer: 1,
      explain: '转速决定旋转周期，转速越高平均旋转延迟越小；寻道由磁头移动决定。',
      syllabusId: 'C-CO-03-20',
    },
  ],
};