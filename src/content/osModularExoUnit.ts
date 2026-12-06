import type { UnitContent } from './types';

const STARTER = `// 操作系统体系结构特征分类：
//   0 = 模块化（modular）结构
//   1 = 外核（exokernel）结构
// solve(items)：items 是结构特征标识数组，返回同长度的类别编号数组。
// 题目只会给出下面列出的标识。
function solve(items) {
  // TODO: 返回每个特征所属的体系结构编号
  return items.map(() => -1);
}
`;

export const osModularExoUnit: UnitContent = {
  id: 'os-modular-exo',
  title: '操作系统体系结构：模块化与外核',
  course: '操作系统',
  chapter: '操作系统概述',
  level: 'advanced',
  summary:
    '模块化结构在核心内核之上把驱动、文件系统等功能做成可动态加载/卸载的模块，模块运行在内核态并通过接口与核心通信，灵活但模块错误仍可能破坏内核。外核只负责物理资源的保护与安全复用，把资源管理策略交给用户态的库操作系统（library OS），应用可精细控制硬件、减少抽象开销，但编程复杂、库 OS 需自行实现大量功能。',
  syllabus: [
    {
      syllabusId: 'C-OS-01-09',
      text: '体系结构：模块化与外核（exokernel）',
    },
  ],
  explain: {
    paragraphs: [
      '模块化结构是在核心内核（core kernel）基础上，把设备驱动、文件系统、网络协议等功能实现为内核模块。模块可以在运行时动态加载和卸载，通过统一的接口与核心内核及其他模块通信，因此系统无需重新编译或重启即可扩展功能。',
      '模块化结构中模块仍运行在内核态，模块之间的调用本质上是直接函数调用，开销小、性能接近大内核。它的灵活性优于纯大内核，但模块代码仍与内核共享同一地址空间，一个有缺陷的模块仍可能破坏整个系统。典型代表是 Linux 的可加载内核模块（LKM）与 Solaris 的模块机制。',
      '要注意模块化与微内核的区别：模块化结构的模块运行在内核态、直接调用；微内核的服务运行在用户态、通过消息传递。两者都可能“可动态加载”，但所处态与通信方式不同。',
      '外核（exokernel）走另一条路线：内核被压缩到极小，只负责物理资源（CPU、内存、磁盘块、网络）的保护与安全复用，包括资源的分配、回收和隔离，而不负责资源的抽象管理策略。',
      '外核把资源管理策略下放给用户态的库操作系统（library OS）。应用链接不同的库 OS，就能按自身需求精细控制硬件，省去传统内核抽象层带来的开销，适合高性能计算、专用服务器等场景。',
      '外核的代价是编程复杂：应用或库 OS 必须自行实现传统内核替它完成的资源管理工作；不同库 OS 之间的兼容与安全隔离也需要精心设计。分层结构则是另一种组织方式：每层只依赖下一层，便于调试和移植，但层间调用会带来开销并限制灵活性。',
    ],
    points: [
      '模块化：核心内核 + 可动态加载/卸载的功能模块。',
      '模块运行在内核态，模块间直接调用，开销小但故障可能波及内核。',
      '模块化与微内核关键区别：模块在内核态直接调用，微内核服务在用户态消息传递。',
      '外核：内核极小，只负责物理资源的保护与安全复用。',
      '外核把资源管理策略交给用户态库操作系统（library OS）。',
      '外核优点是开销小、可精细控制硬件；缺点是应用编程复杂、需自行实现资源管理。',
    ],
  },
  viz: 'array',
  vizData: {
    cells: [0, 1],
    steps: [
      {
        text: '给定特征：可动态加载模块、库操作系统，判断它们属于哪种体系结构。',
        cells: [],
        highlight: [],
      },
      {
        text: '“核心内核 + 可动态加载模块”是模块化结构特征，记 0。',
        cells: [0],
        highlight: [0],
      },
      {
        text: '“内核只负责资源保护与复用、应用自行管理资源”是外核特征，记 1。',
        cells: [0, 1],
        highlight: [1],
      },
      {
        text: '“模块运行在内核态、通过接口直接调用”归模块化，记 0。',
        cells: [0, 1, 0],
        highlight: [2],
      },
      {
        text: '“用户态库操作系统按需显式申请物理资源”归外核，记 1。',
        cells: [0, 1, 0, 1],
        highlight: [3],
      },
      {
        text: '结果 [0,1,0,1]：模块化看内核态模块，外核看库 OS 与资源保护。',
        cells: [0, 1, 0, 1],
        highlight: [0, 1, 2, 3],
      },
    ],
  },
  exercise: {
    kind: 'function',
    id: 'os-modular-exo-01',
    title: '判断特征属于模块化还是外核',
    statement:
      '实现 solve(items)。items 是操作系统体系结构特征标识数组，请返回同长度的编号数组：' +
      '0 = 模块化结构，1 = 外核结构。' +
      '模块化标识：core_kernel_plus_modules（核心内核加可加载模块）、dynamic_module_load（运行时动态加载模块）、module_interface（模块通过接口与核心通信）、driver_as_module（驱动以模块形式加载）、single_kernel_address_space（模块与核心共享内核地址空间）。' +
      '外核标识：library_os（用户态库操作系统）、protection_only_kernel（内核只负责资源保护与复用）、app_manages_resources（应用自行管理硬件资源）、explicit_resource_alloc（显式申请物理资源）、minimal_kernel_core（内核极度精简）。' +
      "例如 solve(['core_kernel_plus_modules','library_os']) 返回 [0,1]。",
    entry: 'solve',
    starter: STARTER,
    language: 'js',
    tests: [
      { name: '核心加模块与库操作系统', args: [['core_kernel_plus_modules', 'library_os']], expected: [0, 1] },
      { name: '运行时动态加载模块', args: [['dynamic_module_load']], expected: [0] },
      { name: '资源保护内核与应用自管理', args: [['protection_only_kernel', 'app_manages_resources']], expected: [1, 1] },
      { name: '模块接口与驱动模块化', args: [['module_interface', 'driver_as_module']], expected: [0, 0] },
      { name: '显式申请物理资源', args: [['explicit_resource_alloc']], expected: [1] },
      {
        name: '库 OS 与动态模块交叉',
        args: [['library_os', 'dynamic_module_load', 'minimal_kernel_core']],
        expected: [1, 0, 1],
      },
      { name: '模块共享内核地址空间', args: [['single_kernel_address_space']], expected: [0] },
      {
        name: '四特征混合',
        args: [['core_kernel_plus_modules', 'protection_only_kernel', 'module_interface', 'explicit_resource_alloc']],
        expected: [0, 1, 0, 1],
      },
      {
        name: '应用管理资源与驱动模块',
        args: [['app_manages_resources', 'driver_as_module', 'library_os']],
        expected: [1, 0, 1],
      },
    ],
    hints: [
      '模块化：模块与核心共享内核态、通过接口直接调用。',
      '外核：内核只保护资源，管理策略交给用户态库操作系统。',
      '用两个 Set 分别存放模块化与外核标识，遍历 items 查表。',
    ],
  },
  quiz: [
    {
      id: 'os-modular-exo-q1',
      stem: '模块化操作系统结构中，动态加载的模块通常运行在？',
      options: ['用户态，通过消息传递通信', '内核态，与核心共享地址空间', '磁盘上，不进入内存', '只能运行在虚拟机中'],
      answer: 1,
      explain: '模块化结构的模块仍运行在内核态，与核心内核共享地址空间并通过接口直接调用。',
      syllabusId: 'C-OS-01-09',
    },
    {
      id: 'os-modular-exo-q2',
      stem: '外核（exokernel）的核心职责是？',
      options: ['实现完整的文件系统与网络协议', '只负责物理资源的保护与安全复用', '提供图形用户界面', '代替编译器生成机器码'],
      answer: 1,
      explain: '外核内核极小，只负责物理资源的分配、回收、隔离与保护，资源管理策略交给用户态库操作系统。',
      syllabusId: 'C-OS-01-09',
    },
    {
      id: 'os-modular-exo-q3',
      stem: '外核把资源管理策略主要交给谁？',
      options: ['硬件厂商的固件', '用户态库操作系统（library OS）', '中断控制器', '磁盘控制器'],
      answer: 1,
      explain: '外核让应用链接库操作系统，由库 OS 按应用需求管理资源，从而减少内核抽象层的开销。',
      syllabusId: 'C-OS-01-09',
    },
  ],
};