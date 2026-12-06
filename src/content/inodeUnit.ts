import type { UnitContent } from './types';

const STARTER = `// 计算采用多级索引分配的 inode 能表示的最大文件。
// 规则：12 个直接块 + 1 个一级间接块 + 1 个二级间接块 + 1 个三级间接块；
// addrPerBlock 为每个索引块能存放的地址项数。
// 总块数 = 12 + N + N^2 + N^3，其中 N = addrPerBlock。
// 最大文件字节数 = 总块数 × blockSize。
// 返回 [totalBlocks, maxBytes]。
function solve(blockSize, addrPerBlock) {
  // TODO: 计算直接、一级、二级、三级间接能索引的总块数与最大字节数
  return [0, 0];
}
`;

export const inodeUnit: UnitContent = {
  id: 'os-inode',
  title: 'FCB、索引结点与多级索引文件大小',
  course: '操作系统',
  chapter: '文件管理',
  level: 'advanced',
  summary:
    'FCB 记录文件的名字、属性、位置等控制信息。UNIX 风格的文件系统把文件名留在目录项，把其余描述信息集中到索引结点 inode 中。inode 通常含 12 个直接块指针和一级、二级、三级间接块指针，最大文件块数为 12 + N + N² + N³（N 为每块地址项数）。',
  syllabus: [
    {
      syllabusId: 'C-OS-04-04',
      text: '文件控制块 FCB 与索引结点（inode）',
    },
  ],
  explain: {
    paragraphs: [
      '文件控制块（FCB）是操作系统为管理文件而设置的数据结构，包含文件名、文件类型、大小、权限、创建时间、物理位置等控制信息。目录本质上就是 FCB 的集合；查找文件时，需要逐个比较目录项中的文件名，目录过大时效率较低。',
      '为了提高目录检索效率，UNIX 等系统把 FCB 拆成两部分：目录项只保留文件名和 inode 号，其余文件描述信息放在索引结点（inode）中。这样目录项变得很小，一个磁盘块能容纳更多目录项，查找时只需比较文件名；同时多个文件名（硬链接）可以指向同一个 inode，共享文件数据与属性。',
      'inode 中最重要的部分是文件数据的物理位置。为兼顾小文件和大文件，通常采用混合索引：若干个直接块指针直接指向文件数据块；一个一级间接块指针指向一个索引块，索引块中存放数据块地址；二级间接块指向“索引块的索引块”；三级间接块再增加一层。',
      '设每个索引块能存放 N 个地址项，直接块有 12 个，则最大文件块数为 12 + N + N² + N³。乘以块大小即最大文件字节数。例如块大小 1 KB、每块 256 个地址项时，最大块数为 12 + 256 + 65,536 + 16,777,216 = 16,843,020 块，最大文件约 17.25 GB。',
      '易错点：把文件名算进 inode（实际在目录项中）；忘记直接块个数；把二级、三级间接的块数算成 N 或 N² 而不是 N²、N³；计算最大字节数时漏乘块大小。理解“目录项只存文件名 + inode 号”是区分 FCB 与 inode 的关键。',
    ],
    points: [
      'FCB 记录文件名、属性、位置等控制信息。',
      'UNIX 风格：目录项 = 文件名 + inode 号，其余信息在 inode 中。',
      'inode 不包含文件名，支持硬链接共享。',
      '最大块数 = 12 + N + N² + N³（12 个直接块）。',
      '最大文件字节数 = 最大块数 × 块大小。',
    ],
  },
  viz: 'array',
  vizData: {
    cells: [12, 256, 65536, 16777216],
    steps: [
      {
        text: '设块大小 1 KB、每块地址项 N = 256，直接块 12 个。',
        cells: [12, 256, 65536, 16777216],
        highlight: [0, 1],
      },
      {
        text: '一级间接可索引 N = 256 个数据块。',
        cells: [12, 256, 65536, 16777216],
        highlight: [1],
      },
      {
        text: '二级间接可索引 N² = 65,536 个数据块。',
        cells: [12, 256, 65536, 16777216],
        highlight: [2],
      },
      {
        text: '三级间接可索引 N³ = 16,777,216 个数据块。',
        cells: [12, 256, 65536, 16777216],
        highlight: [3],
      },
      {
        text: '总块数 = 12 + 256 + 65,536 + 16,777,216 = 16,843,020；最大字节数 = 总块数 × 1024。',
        cells: [12, 256, 65536, 16777216],
        highlight: [0, 1, 2, 3],
      },
    ],
  },
  exercise: {
    kind: 'function',
    id: 'os-inode-01',
    title: '计算多级索引 inode 的最大文件大小',
    statement:
      '实现 solve(blockSize, addrPerBlock)，返回 [totalBlocks, maxBytes]。规则：12 个直接块 + 1 个一级间接块 + 1 个二级间接块 + 1 个三级间接块；N = addrPerBlock 为每个索引块的地址项数；totalBlocks = 12 + N + N² + N³；maxBytes = totalBlocks × blockSize。',
    entry: 'solve',
    starter: STARTER,
    language: 'js',
    tests: [
      { name: '1 KB 块、每块 256 项', args: [1024, 256], expected: [16843020, 17247252480] },
      { name: '512 B 块、每块 128 项', args: [512, 128], expected: [2113676, 1082202112] },
      { name: '1 KB 块、每块 128 项', args: [1024, 128], expected: [2113676, 2164404224] },
      { name: '2 KB 块、每块 512 项', args: [2048, 512], expected: [134480396, 275415851008] },
      {
        name: '4 KB 块、每块 1024 项',
        args: [4096, 1024],
        expected: [1074791436, 4402345721856],
      },
    ],
    hints: [
      '直接块固定为 12 个。',
      '一级、二级、三级间接分别可索引 N、N²、N³ 个数据块。',
      '总块数先相加，再乘以 blockSize 得到字节数。',
      '用 N * N 和 N * N * N 计算平方与立方，避免手算出错。',
    ],
  },
  quiz: [
    {
      id: 'os-inode-q1',
      stem: '在 UNIX 风格的索引结点方案中，文件名通常存放在哪里？',
      options: ['inode 中', '目录项中', '超级块中', '数据块中'],
      answer: 1,
      explain:
        '目录项只保存文件名和 inode 号，文件属性与物理位置等描述信息保存在 inode 中，因此 inode 不包含文件名。',
      syllabusId: 'C-OS-04-04',
    },
    {
      id: 'os-inode-q2',
      stem: '每个索引块有 N 个地址项时，三级间接寻址最多能索引多少个数据块？',
      options: ['N', 'N²', 'N³', 'N⁴'],
      answer: 2,
      explain: '三级间接经过三层索引块，每层有 N 个指针，因此最多索引 N³ 个数据块。',
      syllabusId: 'C-OS-04-04',
    },
    {
      id: 'os-inode-q3',
      stem: '把 FCB 拆分为目录项与索引结点的主要好处是什么？',
      options: [
        '让文件数据直接存放在 inode 中',
        '减小目录项、提高目录检索效率并支持硬链接共享',
        '取消文件权限管理',
        '使文件不再需要物理地址',
      ],
      answer: 1,
      explain:
        '目录项只保留文件名和 inode 号，占用空间小，一个磁盘块能放更多目录项；多个目录项还可指向同一 inode 实现硬链接。',
      syllabusId: 'C-OS-04-04',
    },
  ],
};