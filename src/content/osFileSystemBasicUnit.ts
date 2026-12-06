import type { UnitContent } from './types';

const STARTER = `// 文件系统基本概念归类：
//   0 = 文件（概念与属性）
//   1 = 目录（文件目录/文件控制块/路径）
//   2 = 文件系统（管理与保护功能）
// solve(items)：items 是概念标识数组，返回同长度的类别编号数组。
function solve(items) {
  // TODO: 区分文件、目录、文件系统三个层次
  return items.map(() => -1);
}
`;

export const osFileSystemBasicUnit: UnitContent = {
  id: 'os-file-system-basics',
  title: '文件、目录与文件系统的基本概念',
  course: '操作系统',
  chapter: '文件管理',
  level: 'basic',
  summary:
    '文件是具有名字的信息集合，是用户眼中的逻辑存储单位；目录是文件控制块（FCB）的集合，负责按名检索与组织文件；文件系统是操作系统管理文件的软件与数据结构总称，负责文件的存储、组织、存取、保护与共享。三者是“基本对象—组织方式—管理体系”的关系。',
  syllabus: [
    {
      syllabusId: 'C-OS-04-01',
      text: '文件与文件系统的基本概念',
    },
  ],
  explain: {
    paragraphs: [
      '文件是具有名字的一组相关信息的集合，是用户使用外存时看到的逻辑单位。用户不必关心文件在磁盘上如何分布，只需按文件名和存取方式操作。文件通常具有名称、标识符、类型、位置、大小、保护信息、创建/修改时间等属性。',
      '文件控制块（FCB）是操作系统为管理文件而设置的数据结构，保存文件名、物理位置、大小、访问权限等信息。FCB 是文件存在的标志，文件目录本质上就是 FCB 的有序集合；目录项与 FCB 常常对应。',
      '目录用于组织文件并支持按名检索。通过目录，用户可以用路径名定位文件，操作系统也可以检查重名、控制访问。目录通常采用树形结构，包含根目录、子目录与文件项。',
      '文件系统是操作系统中负责文件管理的部分，包括文件的逻辑结构、物理结构、目录管理、存储空间分配与回收、文件保护与共享等。它向用户提供创建、打开、读、写、关闭、删除等接口，把用户对文件的逻辑操作转换为对外存的物理操作。',
      '三者的关系可以概括为：文件是基本管理对象，目录是文件的组织方式，文件系统是管理文件与目录的完整体系。文件是逻辑概念，其物理载体是外存上的块；文件系统负责建立逻辑文件与物理块之间的映射。',
    ],
    points: [
      '文件是具名的相关信息集合，是用户眼中的逻辑单位。',
      '文件属性包括名称、标识符、类型、位置、大小、保护与时间等。',
      'FCB 保存文件管理信息，是文件存在的标志。',
      '目录是 FCB 的有序集合，支持按名检索与路径定位。',
      '文件系统负责存储、组织、存取、分配回收、保护与共享。',
      '文件是逻辑概念，物理载体是外存块，文件系统完成映射。',
    ],
  },
  viz: 'array',
  vizData: {
    cells: [0, 1, 2],
    steps: [
      {
        text: '三个层次：文件 0、目录 1、文件系统 2。',
        cells: [0, 1, 2],
        highlight: [0, 1, 2],
      },
      {
        text: '文件是具名的信息集合，具有大小、类型等属性，记 0。',
        cells: [0],
        highlight: [0],
      },
      {
        text: '目录由文件控制块组成，支持按名与路径检索，记 1。',
        cells: [1],
        highlight: [1],
      },
      {
        text: '文件系统负责分配回收、保护与共享，是完整管理体系，记 2。',
        cells: [2],
        highlight: [2],
      },
      {
        text: '关系：文件是对象，目录是组织方式，文件系统是管理体系。',
        cells: [0, 1, 2],
        highlight: [0, 1, 2],
      },
    ],
  },
  exercise: {
    kind: 'function',
    id: 'os-file-system-basics-01',
    title: '文件、目录与文件系统概念归类',
    statement:
      '实现 solve(items)。items 是文件管理概念标识数组，请返回同长度的类别编号数组：' +
      '0 = 文件（概念与属性），1 = 目录（文件目录/FCB/路径），2 = 文件系统（管理与保护功能）。' +
      '文件标识：named_collection（具名信息集合）、logical_unit（用户眼中的逻辑单位）、file_attributes（文件属性）、access_method（存取方式）。' +
      '目录标识：catalog（文件目录）、fcb（文件控制块）、path_name（路径名）、directory_entry（目录项）。' +
      '文件系统标识：user_interface（用户文件接口）、storage_management（存储空间管理）、file_protection（文件保护与共享）、allocation_reclaim（分配与回收）。' +
      "例如 solve(['named_collection','fcb','storage_management']) 返回 [0,1,2]。",
    entry: 'solve',
    starter: STARTER,
    language: 'js',
    tests: [
      { name: '具名集合与文件属性', args: [['named_collection', 'file_attributes']], expected: [0, 0] },
      { name: 'FCB 与路径名', args: [['fcb', 'path_name']], expected: [1, 1] },
      { name: '存储管理与文件保护', args: [['storage_management', 'file_protection']], expected: [2, 2] },
      { name: '逻辑单位与目录项', args: [['logical_unit', 'directory_entry']], expected: [0, 1] },
      { name: '用户接口与分配回收', args: [['user_interface', 'allocation_reclaim']], expected: [2, 2] },
      { name: '三项混合', args: [['named_collection', 'catalog', 'user_interface']], expected: [0, 1, 2] },
      { name: '存取方式与文件目录', args: [['access_method', 'catalog']], expected: [0, 1] },
      { name: '文件属性与 FCB', args: [['file_attributes', 'fcb']], expected: [0, 1] },
      { name: '路径名与存储管理', args: [['path_name', 'storage_management']], expected: [1, 2] },
    ],
    hints: [
      '描述“文件本身是什么、有哪些属性、怎么存取”的归文件 0。',
      '文件目录、FCB、目录项、路径名都是组织与检索手段，归目录 1。',
      '用户接口、存储管理、保护共享、分配回收属于整体管理，归文件系统 2。',
    ],
  },
  quiz: [
    {
      id: 'os-file-system-basics-q1',
      stem: '文件控制块（FCB）的主要作用是？',
      options: [
        '存放文件的具体数据内容',
        '保存文件名、位置、大小、权限等管理信息',
        '替代磁盘上的所有物理块',
        '只在打印文件时使用',
      ],
      answer: 1,
      explain: 'FCB 是操作系统为管理文件设置的数据结构，保存文件名、物理位置、大小、访问权限等信息，是文件存在的标志；文件数据本身存放在外存块中。',
      syllabusId: 'C-OS-04-01',
    },
    {
      id: 'os-file-system-basics-q2',
      stem: '文件、目录与文件系统的关系，下列描述最准确的是？',
      options: [
        '文件系统是基本对象，目录是文件，文件是管理体系',
        '文件是基本管理对象，目录是文件的组织方式，文件系统是管理体系',
        '目录是基本对象，文件系统是目录，文件是管理程序',
        '三者完全等价，只是名称不同',
      ],
      answer: 1,
      explain: '文件是基本管理对象，目录通过 FCB 组织与检索文件，文件系统则是负责存储、分配、保护与共享的完整管理体系。',
      syllabusId: 'C-OS-04-01',
    },
    {
      id: 'os-file-system-basics-q3',
      stem: '下列哪项属于文件系统负责的工作？',
      options: [
        '文件存储空间分配与回收、文件保护与共享',
        '只负责显示文件内容',
        '只负责为文件起名字',
        '只负责编译源程序',
      ],
      answer: 0,
      explain: '文件系统负责文件的逻辑/物理结构、目录管理、存储空间分配与回收、文件保护与共享，并向用户提供文件操作接口。',
      syllabusId: 'C-OS-04-01',
    },
  ],
};