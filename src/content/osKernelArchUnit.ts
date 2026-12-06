import type { UnitContent } from './types';

const STARTER = `// 操作系统体系结构特征分类：
//   0 = 大内核（宏内核，monolithic kernel）
//   1 = 微内核（microkernel）
// solve(items)：items 是结构特征标识数组，返回同长度的类别编号数组。
// 题目只会给出下面列出的标识。
function solve(items) {
  // TODO: 返回每个特征所属的体系结构编号
  return items.map(() => -1);
}
`;

export const osKernelArchUnit: UnitContent = {
  id: 'os-kernel-arch',
  title: '操作系统体系结构：大内核与微内核',
  course: '操作系统',
  chapter: '操作系统概述',
  level: 'advanced',
  summary:
    '大内核（宏内核）把进程管理、内存管理、文件系统、设备驱动等大量功能集中在内核态同一地址空间，性能高但内核庞大、耦合强、可靠性低。微内核只保留进程间通信、基本调度与中断处理等最核心功能，其余服务作为用户态服务器进程运行并通过消息传递通信，内核小、可扩展、故障隔离好，但消息传递带来额外开销。',
  syllabus: [
    {
      syllabusId: 'C-OS-01-08',
      text: '体系结构：大内核（宏内核）与微内核',
    },
  ],
  explain: {
    paragraphs: [
      '操作系统内核是运行在内核态、承担核心管理功能的那部分程序。内核的体系结构决定了哪些功能进入内核、这些功能如何组织与通信，常见划分就是大内核（宏内核）与微内核。',
      '大内核（宏内核，monolithic kernel）把进程管理、存储器管理、文件系统、设备驱动、网络协议等大量功能都放在内核态、同一个地址空间中实现。各功能模块之间通常直接进行函数调用，不需要跨越内核/用户态边界，因此系统调用开销小、性能高、实现直观。',
      '大内核的代价是内核代码庞大、模块耦合度高：任何一处驱动或子系统出错都可能破坏整个内核，可靠性与安全性相对较低；增加或替换功能往往需要重新编译、重启内核，灵活性较差。Linux 是典型的大内核，但通过可加载内核模块（LKM）在运行时装载驱动，兼具部分模块化优点。',
      '微内核（microkernel）只把最基本、最必须的功能留在内核态，例如进程间通信（IPC）、低级进程调度、基本内存管理、中断与陷入处理；文件系统、设备驱动、网络协议等则作为用户态的服务进程（服务器）运行。各服务之间、服务与用户进程之间都通过消息传递通信。',
      '微内核的优点是内核极小、结构清晰、可靠性和可扩展性好：单个服务崩溃一般不会拖垮整个系统，服务可以动态增删、单独重启，也便于移植到新硬件。缺点是服务交互需要反复跨态复制消息，消息传递与上下文切换开销较大，整体性能通常低于大内核。',
      '实际系统常采用混合结构，兼顾性能与可靠性。判断一个系统偏向哪一侧，可抓住线索：核心服务是运行在内核态还是用户态、模块间是直接函数调用还是消息传递、单点故障是否会影响全局。',
    ],
    points: [
      '大内核：大量功能集中在内核态同一地址空间，模块间直接函数调用。',
      '大内核优点：系统调用开销小、性能高；缺点：内核庞大、耦合强、可靠性较低。',
      '微内核：内核只保留 IPC、基本调度、中断处理等最核心功能。',
      '微内核其余服务运行在用户态，通过消息传递通信，故障隔离好、可扩展。',
      '微内核缺点：消息传递与跨态切换带来额外开销，性能通常低于大内核。',
      'Linux 是大内核并支持可加载模块；不要把“宏内核 + 模块”误判为微内核。',
    ],
  },
  viz: 'array',
  vizData: {
    cells: [0, 1],
    steps: [
      {
        text: '给定特征：功能集中在内核态、服务运行在用户态，判断它们属于哪种内核结构。',
        cells: [],
        highlight: [],
      },
      {
        text: '“所有核心功能集中在内核态同一地址空间”是大内核特征，记 0。',
        cells: [0],
        highlight: [0],
      },
      {
        text: '“文件系统、驱动作为用户态服务器运行”是微内核特征，记 1。',
        cells: [0, 1],
        highlight: [1],
      },
      {
        text: '“模块间直接函数调用、系统调用开销小”归大内核，记 0。',
        cells: [0, 1, 0],
        highlight: [2],
      },
      {
        text: '“服务间通过消息传递通信、单服务崩溃不影响全局”归微内核，记 1。',
        cells: [0, 1, 0, 1],
        highlight: [3],
      },
      {
        text: '结果 [0,1,0,1]：先看功能是否都在内核态，再看交互是否为消息传递。',
        cells: [0, 1, 0, 1],
        highlight: [0, 1, 2, 3],
      },
    ],
  },
  exercise: {
    kind: 'function',
    id: 'os-kernel-arch-01',
    title: '判断特征属于大内核还是微内核',
    statement:
      '实现 solve(items)。items 是操作系统体系结构特征标识数组，请返回同长度的编号数组：' +
      '0 = 大内核（宏内核），1 = 微内核。' +
      '大内核标识：monolithic_kernel（宏内核）、kernel_mode_services（核心服务运行在内核态）、small_syscall_overhead（系统调用开销小）、large_kernel_code（内核代码庞大）、single_address_space（内核功能共享同一地址空间）。' +
      '微内核标识：user_space_servers（服务作为用户态进程运行）、ipc_message_passing（服务间消息传递）、fault_isolation（单服务故障隔离）、ipc_overhead（消息传递开销较大）、service_hot_swap（服务可动态增删）、minimal_kernel_core（内核只保留最核心功能）。' +
      "例如 solve(['monolithic_kernel','user_space_servers']) 返回 [0,1]。",
    entry: 'solve',
    starter: STARTER,
    language: 'js',
    tests: [
      { name: '宏内核与用户态服务', args: [['monolithic_kernel', 'user_space_servers']], expected: [0, 1] },
      { name: '系统调用开销小', args: [['small_syscall_overhead']], expected: [0] },
      { name: '消息传递与故障隔离', args: [['ipc_message_passing', 'fault_isolation']], expected: [1, 1] },
      { name: '内核代码庞大', args: [['large_kernel_code']], expected: [0] },
      { name: '服务可动态增删', args: [['service_hot_swap']], expected: [1] },
      { name: '内核态服务与消息开销', args: [['kernel_mode_services', 'ipc_overhead']], expected: [0, 1] },
      {
        name: '三种特征交叉',
        args: [['user_space_servers', 'monolithic_kernel', 'ipc_message_passing']],
        expected: [1, 0, 1],
      },
      { name: '共享地址空间与最小内核', args: [['single_address_space', 'minimal_kernel_core']], expected: [0, 1] },
      {
        name: '四特征混合',
        args: [['fault_isolation', 'small_syscall_overhead', 'service_hot_swap', 'large_kernel_code']],
        expected: [1, 0, 1, 0],
      },
    ],
    hints: [
      '先问：这个功能是运行在内核态还是用户态？',
      '直接函数调用、开销小、内核庞大 → 大内核；消息传递、可动态增删、故障隔离 → 微内核。',
      '用两个 Set 分别存放大内核与微内核标识，遍历 items 查表。',
    ],
  },
  quiz: [
    {
      id: 'os-kernel-arch-q1',
      stem: '微内核通常把下列哪组功能保留在内核态？',
      options: ['文件系统与设备驱动', '进程间通信、基本调度与中断处理', '用户界面与应用程序', '编译器和数据库'],
      answer: 1,
      explain: '微内核只保留进程间通信、低级调度、基本内存管理和中断处理等最核心功能，其余作为用户态服务。',
      syllabusId: 'C-OS-01-08',
    },
    {
      id: 'os-kernel-arch-q2',
      stem: '与大内核相比，微内核的主要性能代价来自？',
      options: ['系统调用次数一定更多', '服务间消息传递与跨态切换开销', '无法使用硬件中断', '不能支持多道程序'],
      answer: 1,
      explain: '微内核的服务运行在用户态，服务交互需要消息传递和上下文切换，因此开销较大、性能通常低于大内核。',
      syllabusId: 'C-OS-01-08',
    },
    {
      id: 'os-kernel-arch-q3',
      stem: 'Linux 内核在体系结构上属于？',
      options: ['纯微内核', '大内核（宏内核），并支持可加载模块', '外核', '没有内核'],
      answer: 1,
      explain: 'Linux 把大量子系统放在内核态，属于大内核，同时通过可加载内核模块在运行时装载驱动等模块。',
      syllabusId: 'C-OS-01-08',
    },
  ],
};