import type { UnitContent } from './types';

const STARTER = `// 操作系统功能分类：
//   0 = 处理机管理
//   1 = 存储器管理
//   2 = 设备管理
//   3 = 文件管理
//   4 = 用户接口
// solve(items)：items 是功能标识数组，返回同长度的类别编号数组。
// 题目只会给出下面列出的标识。
function solve(items) {
  // TODO: 返回每个标识所属的类别编号
  return items.map(() => -1);
}
`;

export const osFunctionUnit: UnitContent = {
  id: 'os-function',
  title: '操作系统的功能与资源管理',
  course: '操作系统',
  chapter: '操作系统概述',
  level: 'basic',
  summary:
    '从资源管理角度看，操作系统具有处理机管理、存储器管理、设备管理、文件管理四大功能，另提供用户接口。处理机管理负责进程调度与控制；存储器管理负责内存分配、地址转换与保护；设备管理负责设备驱动、I/O 调度与缓冲；文件管理负责文件目录、打开与磁盘空间；用户接口包括命令接口、程序接口（系统调用）和图形界面。',
  syllabus: [
    {
      syllabusId: 'C-OS-01-03',
      text: '操作系统的功能（处理机、存储器、设备、文件、用户接口管理）',
    },
  ],
  explain: {
    paragraphs: [
      '操作系统是管理计算机硬件与软件资源的系统软件。从资源管理的角度看，它的功能可分为处理机管理、存储器管理、设备管理和文件管理四大类，此外还向用户提供接口。',
      '处理机管理负责进程的创建、调度、控制与终止，决定哪个进程、何时、占用多长时间的处理机，目标是提高 CPU 利用率并保证公平。',
      '存储器管理负责内存的分配与回收、地址转换（逻辑地址到物理地址）、内存保护与扩充（如虚拟存储），使多道程序能安全共享内存。',
      '设备管理负责设备的分配、设备驱动、I/O 调度与缓冲管理，屏蔽各类设备的差异，提高设备利用率。文件管理负责文件的组织、目录管理、文件的打开与关闭、存取控制与磁盘空间管理。',
      '用户接口是操作系统面向用户的界面，包括命令接口（如命令行）、程序接口（系统调用）和图形用户界面。用户通过接口请求操作系统服务。',
    ],
    points: [
      '资源管理四大功能：处理机、存储器、设备、文件管理。',
      '处理机管理：进程调度、控制、终止。',
      '存储器管理：内存分配回收、地址转换、保护与扩充。',
      '设备管理：设备驱动、I/O 调度、缓冲管理。',
      '文件管理：目录、打开关闭、存取控制、磁盘空间。',
      '用户接口：命令接口、程序接口（系统调用）、图形界面。',
    ],
  },
  viz: 'array',
  vizData: {
    cells: [0, 1, 2, 3, 4],
    steps: [
      {
        text: '操作系统五大功能：处理机 0、存储器 1、设备 2、文件 3、用户接口 4。',
        cells: [],
        highlight: [],
      },
      {
        text: '进程调度、进程控制、CPU 分配属于处理机管理，记 0。',
        cells: [0],
        highlight: [0],
      },
      {
        text: '内存分配、分页、地址转换属于存储器管理，记 1。',
        cells: [0, 1],
        highlight: [1],
      },
      {
        text: '设备驱动、I/O 调度、缓冲管理属于设备管理，记 2。',
        cells: [0, 1, 2],
        highlight: [2],
      },
      {
        text: '文件目录、文件打开、磁盘空间管理属于文件管理，记 3。',
        cells: [0, 1, 2, 3],
        highlight: [3],
      },
      {
        text: '系统调用、命令接口、图形界面属于用户接口，记 4。',
        cells: [0, 1, 2, 3, 4],
        highlight: [4],
      },
    ],
  },
  exercise: {
    kind: 'function',
    id: 'os-function-01',
    title: '操作系统功能归类',
    statement:
      '实现 solve(items)。items 是操作系统功能标识数组，请返回同长度的类别编号数组：' +
      '0 = 处理机管理，1 = 存储器管理，2 = 设备管理，3 = 文件管理，4 = 用户接口。' +
      '处理机管理标识：process_scheduling（进程调度）、process_control（进程控制）、cpu_allocation（CPU 分配）。' +
      '存储器管理标识：memory_allocation（内存分配）、paging（分页管理）、address_translation（地址转换）。' +
      '设备管理标识：device_driver（设备驱动）、io_scheduling（I/O 调度）、buffer_management（缓冲管理）。' +
      '文件管理标识：file_directory（文件目录）、file_open（文件打开）、disk_space_management（磁盘空间管理）。' +
      '用户接口标识：system_call（系统调用）、command_interface（命令接口）、gui_interface（图形界面）。' +
      "例如 solve(['process_scheduling','system_call']) 返回 [0,4]。",
    entry: 'solve',
    starter: STARTER,
    language: 'js',
    tests: [
      { name: '进程调度与系统调用', args: [['process_scheduling', 'system_call']], expected: [0, 4] },
      { name: '进程控制与 CPU 分配', args: [['process_control', 'cpu_allocation']], expected: [0, 0] },
      { name: '内存分配与分页', args: [['memory_allocation', 'paging']], expected: [1, 1] },
      { name: '设备驱动与 I/O 调度', args: [['device_driver', 'io_scheduling']], expected: [2, 2] },
      { name: '文件目录与磁盘空间管理', args: [['file_directory', 'disk_space_management']], expected: [3, 3] },
      { name: '命令接口与图形界面', args: [['command_interface', 'gui_interface']], expected: [4, 4] },
      { name: '地址转换、缓冲管理与文件打开', args: [['address_translation', 'buffer_management', 'file_open']], expected: [1, 2, 3] },
      { name: '五项混合', args: [['cpu_allocation', 'paging', 'device_driver', 'file_open', 'system_call']], expected: [0, 1, 2, 3, 4] },
      { name: '分页与图形界面', args: [['paging', 'gui_interface']], expected: [1, 4] },
    ],
    hints: [
      '围绕进程与 CPU 的调度、控制归处理机管理 0。',
      '内存分配、地址转换、分页归存储器管理 1。',
      '设备驱动、I/O 调度、缓冲归设备管理 2。',
      '文件目录、打开、磁盘空间归文件管理 3。',
      '系统调用、命令/图形接口归用户接口 4。',
    ],
  },
  quiz: [
    {
      id: 'os-function-q1',
      stem: '从资源管理角度看，操作系统的四大管理功能是？',
      options: [
        '处理机管理、存储器管理、设备管理、文件管理',
        '输入管理、输出管理、运算管理、存储管理',
        '编译管理、链接管理、运行管理、调试管理',
        '进程管理、线程管理、作业管理、任务管理',
      ],
      answer: 0,
      explain: '资源管理角度通常指处理机管理、存储器管理、设备管理、文件管理四大功能，另加用户接口共五大功能。',
      syllabusId: 'C-OS-01-03',
    },
    {
      id: 'os-function-q2',
      stem: '下列哪项属于存储器管理的功能？',
      options: ['进程调度', '内存分配与地址转换', '设备驱动', '文件目录管理'],
      answer: 1,
      explain: '存储器管理负责内存的分配回收、地址转换（逻辑到物理）、保护与扩充。',
      syllabusId: 'C-OS-01-03',
    },
    {
      id: 'os-function-q3',
      stem: '系统调用、命令接口和图形界面统称为什么？',
      options: ['文件管理', '设备管理', '用户接口', '处理机管理'],
      answer: 2,
      explain: '系统调用（程序接口）、命令接口和图形用户界面都是操作系统提供给用户的接口。',
      syllabusId: 'C-OS-01-03',
    },
  ],
};