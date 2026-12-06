import type { UnitContent } from './types';

const STARTER = `// 磁盘管理环节分类：
//   0 = 分区（partitioning）
//   1 = 低级格式化（物理格式化）
//   2 = 逻辑格式化（高级格式化，建立文件系统）
//   3 = 引导块（boot block / 引导扇区）
//   4 = 坏块处理（bad block handling）
// solve(items)：items 是磁盘管理动作标识数组，返回同长度的环节编号数组。
// 题目只会给出下面列出的标识。
function solve(items) {
  // TODO: 返回每个动作所属的磁盘管理环节编号
  return items.map(() => -1);
}
`;

export const osDiskMgmtUnit: UnitContent = {
  id: 'os-disk-mgmt',
  title: '磁盘管理：格式化、分区、引导块与坏块处理',
  course: '操作系统',
  chapter: '输入输出管理',
  level: 'advanced',
  summary:
    '磁盘投入使用前通常经过低级格式化（物理格式化，划分磁道扇区并标记坏块）、分区（划分逻辑区域、写入分区表）和逻辑格式化（建立文件系统、初始化根目录与空闲空间管理结构、写入引导块）。引导块存放引导加载程序，开机时负责装入操作系统；坏块处理通过标记、预留备用扇区或运行时重映射，对上层透明。',
  syllabus: [
    {
      syllabusId: 'C-OS-05-11',
      text: '磁盘管理（格式化、分区、引导块、坏块处理）',
    },
  ],
  explain: {
    paragraphs: [
      '一块新磁盘要被操作系统使用，通常要经历低级格式化、分区和逻辑格式化三个步骤，并涉及引导块与坏块处理。理解每个步骤“写了什么结构”，是区分它们的关键。',
      '低级格式化又称物理格式化，作用是在磁盘表面划分磁道和扇区，写入每个扇区的头、标识和校验信息，使磁盘具备按扇区读写的基本能力。低级格式化还会检测并标记坏扇区，并预留备用扇区。现代磁盘的低级格式化一般在出厂时完成，用户通常不再执行。',
      '分区是把磁盘的存储空间划分为若干相互独立的逻辑区域（分区/卷），并在磁盘起始位置写入分区表（如 MBR 分区表或 GPT）。分区表记录各分区的起止位置、大小、类型以及哪个分区可引导。分区本身不建立文件系统。',
      '逻辑格式化又称高级格式化，是在某个分区上建立文件系统：初始化根目录，建立空闲空间管理结构（如 FAT 表、inode 位图、空闲块链表），写入文件系统元数据，并把引导块写入该分区的引导扇区。只有完成逻辑格式化，分区才能被文件系统挂载和使用。',
      '引导块（boot block/引导扇区）存放引导加载程序。开机时 BIOS/UEFI 先读取主引导记录（MBR）或 EFI 分区，再由引导程序加载活动分区的引导块，最终把操作系统内核装入内存并移交控制权。引导块与文件系统元数据通常在逻辑格式化阶段一并写入。',
      '坏块处理的目标是让上层不感知物理损坏。低级格式化时标记坏扇区并预留备用扇区；运行时可采用扇区重映射、备用扇区替换等机制，把对坏块的访问透明地转到备用块。这样文件系统仍按逻辑块号访问，坏块由磁盘控制器或磁盘管理程序处理。',
    ],
    points: [
      '低级格式化（物理格式化）：划分磁道扇区、写扇区头与校验信息、标记坏块。',
      '分区：把磁盘划分为多个逻辑区域，并写入分区表（MBR/GPT）。',
      '逻辑格式化（高级格式化）：在分区上建立文件系统，初始化根目录与空闲空间管理结构。',
      '引导块存放引导加载程序，开机时负责装入操作系统。',
      '坏块处理：标记坏块、预留/替换备用扇区、运行时重映射，对上层透明。',
      '常见顺序：低级格式化 → 分区 → 逻辑格式化（并写入引导块）。',
    ],
  },
  viz: 'array',
  vizData: {
    cells: [1, 0, 2, 3, 4],
    steps: [
      {
        text: '磁盘管理包含低级格式化、分区、逻辑格式化、引导块与坏块处理五个环节。',
        cells: [],
        highlight: [],
      },
      {
        text: '先做低级格式化：划分磁道扇区并标记坏块，记 1。',
        cells: [1],
        highlight: [0],
      },
      {
        text: '再分区：划分逻辑区域并写入分区表，记 0。',
        cells: [1, 0],
        highlight: [1],
      },
      {
        text: '然后逻辑格式化：建立文件系统、初始化根目录与空闲空间结构，记 2。',
        cells: [1, 0, 2],
        highlight: [2],
      },
      {
        text: '逻辑格式化阶段写入引导块，开机时装入操作系统，记 3。',
        cells: [1, 0, 2, 3],
        highlight: [3],
      },
      {
        text: '坏块通过标记、备用扇区与重映射处理，对上层透明，记 4。',
        cells: [1, 0, 2, 3, 4],
        highlight: [4],
      },
      {
        text: '整体顺序 [1,0,2,3,4]：物理格式化 → 分区 → 逻辑格式化 → 引导块 → 坏块处理。',
        cells: [1, 0, 2, 3, 4],
        highlight: [0, 1, 2, 3, 4],
      },
    ],
  },
  exercise: {
    kind: 'function',
    id: 'os-disk-mgmt-01',
    title: '判断动作属于磁盘管理的哪个环节',
    statement:
      '实现 solve(items)。items 是磁盘管理动作标识数组，请返回同长度的环节编号数组：' +
      '0 = 分区，1 = 低级格式化（物理格式化），2 = 逻辑格式化（建立文件系统），3 = 引导块，4 = 坏块处理。' +
      '分区标识：divide_into_regions（划分逻辑区域）、write_partition_table（写入分区表）、create_volume（创建卷）。' +
      '低级格式化标识：sector_format（划分扇区并写入扇区头）、physical_format（物理格式化）、write_track_sector_headers（写磁道扇区头）。' +
      '逻辑格式化标识：build_file_system（建立文件系统）、init_root_dir（初始化根目录）、init_free_space_map（初始化空闲空间管理结构）、create_fat_or_inode（建立 FAT 或 inode 结构）。' +
      '引导块标识：mbr_boot_loader（MBR 引导加载程序）、load_os_at_boot（开机装入操作系统）、boot_sector（引导扇区）。' +
      '坏块处理标识：mark_bad_sectors（标记坏扇区）、sector_sparing（备用扇区替换）、bad_block_remap（坏块重映射）。' +
      "例如 solve(['divide_into_regions','sector_format']) 返回 [0,1]。",
    entry: 'solve',
    starter: STARTER,
    language: 'js',
    tests: [
      { name: '分区与低级格式化', args: [['divide_into_regions', 'sector_format']], expected: [0, 1] },
      {
        name: '四个环节依次出现',
        args: [['physical_format', 'build_file_system', 'mbr_boot_loader', 'mark_bad_sectors']],
        expected: [1, 2, 3, 4],
      },
      { name: '划分扇区', args: [['sector_format']], expected: [1] },
      { name: '初始化根目录与空闲空间', args: [['init_root_dir', 'init_free_space_map']], expected: [2, 2] },
      { name: '写入分区表', args: [['write_partition_table']], expected: [0] },
      { name: '坏块重映射与备用扇区', args: [['bad_block_remap', 'sector_sparing']], expected: [4, 4] },
      { name: '引导扇区、FAT 结构与创建卷', args: [['boot_sector', 'create_fat_or_inode', 'create_volume']], expected: [3, 2, 0] },
      { name: '写磁道扇区头', args: [['write_track_sector_headers']], expected: [1] },
      {
        name: '三动作交叉',
        args: [['load_os_at_boot', 'divide_into_regions', 'physical_format']],
        expected: [3, 0, 1],
      },
    ],
    hints: [
      '问自己：这一步是“划分物理扇区”“划分逻辑区域”“建立文件系统”“负责启动”还是“处理坏块”？',
      '分区表属于分区；FAT/inode 与根目录属于逻辑格式化；MBR/引导扇区属于引导块。',
      '用五个 Set 分别存放各环节标识，遍历 items 查表。',
    ],
  },
  quiz: [
    {
      id: 'os-disk-mgmt-q1',
      stem: '建立文件系统、初始化根目录和空闲空间管理结构属于？',
      options: ['低级格式化', '分区', '逻辑格式化', '坏块重映射'],
      answer: 2,
      explain: '逻辑格式化（高级格式化）在分区上建立文件系统，初始化根目录与空闲空间管理结构。',
      syllabusId: 'C-OS-05-11',
    },
    {
      id: 'os-disk-mgmt-q2',
      stem: '写入分区表、划分多个逻辑区域属于磁盘管理的哪个环节？',
      options: ['分区', '低级格式化', '逻辑格式化', '引导块装入'],
      answer: 0,
      explain: '分区把磁盘划分为若干逻辑区域，并在磁盘起始处写入分区表（MBR/GPT）。',
      syllabusId: 'C-OS-05-11',
    },
    {
      id: 'os-disk-mgmt-q3',
      stem: '坏块处理要让文件系统不感知物理损坏，常见做法是？',
      options: ['删除整个分区', '标记坏块并使用备用扇区或重映射', '降低 CPU 主频', '把磁盘改为只读文件系统'],
      answer: 1,
      explain: '坏块可通过标记、预留备用扇区以及运行时扇区重映射处理，使上层仍按逻辑块号访问。',
      syllabusId: 'C-OS-05-11',
    },
  ],
};