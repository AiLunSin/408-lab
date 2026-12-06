import type { UnitContent } from './types';

const STARTER = `// 文件硬链接 / 软链接模拟：
// 初始文件有 1 个硬链接（目录项）。ops 元素含义：
//   'link'       创建硬链接，链接计数 +1
//   'unlink'     删除一个硬链接，链接计数 -1（不低于 0）
//   'softlink'   创建软链接，不影响链接计数
//   'unlinksoft' 删除软链接，不影响链接计数
// 返回 [最终硬链接计数, 文件数据是否仍存在（计数 > 0）]。
function solve(ops) {
  // TODO: 维护链接计数，区分硬链接与软链接操作
  return [-1, false];
}
`;

export const osFileShareUnit: UnitContent = {
  id: 'os-file-share',
  title: '文件共享与保护（硬链接/软链接）',
  course: '操作系统',
  chapter: '文件管理',
  level: 'advanced',
  summary:
    '硬链接让多个目录项共享同一个索引结点，删除一个目录项只把 inode 的链接计数减一，计数减到 0 才真正删除文件数据；硬链接不能跨文件系统、一般不能指向目录。软链接（符号链接）是一个独立文件，内容只是目标路径字符串，删除软链接不影响目标文件，但目标被删除后软链接成为悬空链接。文件保护常用访问控制表 ACL、访问权限矩阵与口令/加密。',
  syllabus: [
    {
      syllabusId: 'C-OS-04-10',
      text: '文件共享与保护（硬/软链接、访问控制表、权限矩阵）',
    },
  ],
  explain: {
    paragraphs: [
      '文件共享让多个用户或目录项访问同一份文件数据。基于索引结点的文件系统中，目录项通常只记录文件名和 inode 号；索引结点中有一个链接计数（link count），表示当前有多少个目录项指向它。多个目录项指向同一个 inode 就形成硬链接。',
      '创建硬链接时，只是在另一个目录中增加一个目录项并让它指向同一个 inode，同时把 inode 的链接计数加一；并不复制文件数据。删除一个硬链接（unlink）只是删除该目录项并把链接计数减一；只要链接计数仍大于 0，文件数据就继续存在，其他链接仍可访问。只有当链接计数减到 0、且没有进程打开该文件时，系统才回收 inode 与数据块。',
      '硬链接有两个限制：不能跨文件系统（inode 号只在单个文件系统内唯一），通常也不允许指向目录（避免形成环）。此外，硬链接与原文件地位平等，删除原文件名不会影响其他硬链接。',
      '软链接（符号链接）是另一类共享方式：它本身是一个独立文件，inode 与数据块都属于软链接自己，文件内容只是目标文件的路径字符串。访问软链接时系统按路径再次解析，找到目标文件。删除软链接只是删除这个独立文件，不影响目标文件；反过来，若目标文件先被删除，软链接仍存在但指向不存在的路径，成为悬空链接（dangling link）。软链接可以跨文件系统、可以指向目录。',
      '文件保护用于限制谁能以何种方式访问文件。常见机制包括：访问控制表 ACL（为每个文件列出用户/组及其允许的操作）、访问权限矩阵（行是用户、列是文件、元素是权限）、口令与加密。Linux 的 rwx 权限位本质上是简化版的访问控制，把用户分为所有者、组和其他人三类，分别检查读/写/执行权限。',
    ],
    points: [
      '硬链接 = 多个目录项指向同一 inode，inode 的链接计数记录目录项数量。',
      'unlink 只减链接计数，计数为 0 且无进程打开时才真正删除数据。',
      '硬链接不能跨文件系统，通常不能指向目录。',
      '软链接是独立文件，内容是目标路径；删除软链接不影响目标文件。',
      '目标被删除后软链接成为悬空链接；保护机制有 ACL、权限矩阵、口令/加密。',
    ],
  },
  viz: 'array',
  vizData: {
    cells: [1, 0, 0, 0],
    steps: [
      {
        text: '文件 A 初始有 1 个目录项，inode 链接计数 = 1，数据存在。',
        cells: [1, 0, 0, 0],
        highlight: [0],
      },
      {
        text: '创建硬链接 B：目录项 B 指向同一 inode，链接计数变为 2。',
        cells: [1, 2, 0, 0],
        highlight: [1],
      },
      {
        text: '删除目录项 A（unlink）：链接计数减为 1，文件数据仍然存在，可通过 B 访问。',
        cells: [1, 2, 1, 0],
        highlight: [2],
      },
      {
        text: '再删除目录项 B：链接计数减为 0，且无进程打开，inode 与数据被回收。',
        cells: [1, 2, 1, 0],
        highlight: [0, 1, 2],
      },
      {
        text: '若此前创建的是软链接：删除软链接不影响目标文件的链接计数，目标被删后软链接悬空。',
        cells: [1, 2, 1, 0],
        highlight: [3],
      },
    ],
  },
  exercise: {
    kind: 'function',
    id: 'os-file-share-01',
    title: '模拟硬链接计数与文件存亡',
    statement:
      '实现 solve(ops)。初始文件有 1 个硬链接（即链接计数为 1，文件数据存在）。ops 是字符串数组，元素含义：' +
      '"link" 创建硬链接，链接计数加一；"unlink" 删除一个硬链接，链接计数减一（已经为 0 时不再减少）；"softlink" 创建软链接，不改变链接计数；"unlinksoft" 删除软链接，不改变链接计数。' +
      '请返回数组 [最终硬链接计数, 文件数据是否仍存在]，其中第二项为布尔值，当且仅当链接计数大于 0 时为 true。例如 ops = ["link","unlink"] 返回 [1,true]；ops = ["unlink"] 返回 [0,false]。',
    entry: 'solve',
    starter: STARTER,
    language: 'js',
    tests: [
      { name: '未做任何操作', args: [[]], expected: [1, true] },
      { name: '创建一个硬链接', args: [['link']], expected: [2, true] },
      { name: '连续创建两个硬链接', args: [['link', 'link']], expected: [3, true] },
      { name: '创建后删除一个硬链接', args: [['link', 'unlink']], expected: [1, true] },
      { name: '删除唯一硬链接', args: [['unlink']], expected: [0, false] },
      { name: '重复删除不会变成负数', args: [['unlink', 'unlink']], expected: [0, false] },
      { name: '两加两减仍存在', args: [['link', 'link', 'unlink', 'unlink']], expected: [1, true] },
      { name: '软链接不改变硬链接计数', args: [['softlink', 'link', 'unlinksoft']], expected: [2, true] },
      { name: '创建后全部删除', args: [['link', 'unlink', 'unlink']], expected: [0, false] },
    ],
    hints: [
      '用 linkCount 记录硬链接数，初值为 1。',
      '只有 "link" 让计数加一，"unlink" 在计数大于 0 时让计数减一；软链接操作完全不影响计数。',
      '返回 [linkCount, linkCount > 0]。',
    ],
  },
  quiz: [
    {
      id: 'os-file-share-q1',
      stem: '删除一个文件的某个硬链接后，文件数据通常在什么条件下才真正被删除？',
      options: [
        '删除任意一个硬链接就立即删除',
        '链接计数减为 0 且没有进程打开该文件时',
        '软链接也被删除时',
        '重启系统时',
      ],
      answer: 1,
      explain:
        '硬链接共享同一 inode，unlink 只减少链接计数；只有计数为 0 且无进程打开时，系统才回收 inode 和数据块。',
      syllabusId: 'C-OS-04-10',
    },
    {
      id: 'os-file-share-q2',
      stem: '关于软链接（符号链接），下列说法正确的是？',
      options: [
        '软链接与目标文件共享同一个 inode',
        '软链接是一个独立文件，内容是目标路径',
        '删除软链接会同时删除目标文件',
        '软链接不能跨文件系统',
      ],
      answer: 1,
      explain:
        '软链接本身是独立文件，只保存目标路径；删除软链接不影响目标文件，且软链接可以跨文件系统、可指向目录。',
      syllabusId: 'C-OS-04-10',
    },
    {
      id: 'os-file-share-q3',
      stem: '下列哪种机制常用于按用户/组精确规定文件访问权限？',
      options: ['访问控制表 ACL', '页面置换算法', '总线仲裁', '路由表'],
      answer: 0,
      explain:
        '访问控制表为每个文件列出用户或组及其允许的操作，属于文件保护机制；其余选项与文件权限无关。',
      syllabusId: 'C-OS-04-10',
    },
  ],
};