import type { UnitContent } from './types';

const STARTER = `// I/O 软件层次归类：
//   0 = 用户层 I/O 软件
//   1 = 设备独立性软件
//   2 = 设备驱动程序
//   3 = 中断处理程序
// solve(items)：items 是 I/O 软件功能标识数组，返回同长度的类别编号数组。
function solve(items) {
  // TODO: 将每个功能标识归入对应层次
  return items.map(() => -1);
}
`;

export const osIoSoftwareUnit: UnitContent = {
  id: 'os-io-software-layers',
  title: 'I/O 软件层次结构（用户层/设备独立性/设备驱动/中断处理）',
  course: '操作系统',
  chapter: '输入输出管理',
  level: 'basic',
  summary:
    'I/O 软件通常分为四层：用户层 I/O 软件直接面向应用程序；设备独立性软件提供统一接口并完成逻辑设备到物理设备的映射、缓冲与分配；设备驱动程序把抽象命令转换为设备控制器能执行的命令；中断处理程序负责响应设备中断并唤醒上层。',
  syllabus: [
    {
      syllabusId: 'C-OS-05-06',
      text: 'I/O 软件层次结构（用户层/设备独立性/设备驱动/中断处理）',
    },
  ],
  explain: {
    paragraphs: [
      'I/O 软件层次结构把复杂的输入输出功能分层实现，使上层不必关心具体硬件细节。自顶向下通常分为用户层 I/O 软件、设备独立性软件、设备驱动程序和中断处理程序四层，硬件位于最底层。',
      '用户层 I/O 软件运行在用户态，直接为应用程序提供 I/O 调用，如库函数、SPOOLing 系统、用户级缓冲等。它把用户的读写请求转换成系统调用，交给下层处理。',
      '设备独立性软件又称设备无关软件，位于用户层与设备驱动之间。它提供统一的抽象接口，完成逻辑设备名到物理设备名的映射、缓冲管理、Cache 管理、设备分配与回收、错误处理等，使上层程序与具体设备无关。',
      '设备驱动程序直接与设备控制器打交道，负责把上层传来的抽象命令转换成设备控制器能够识别的具体命令，启动设备、检查设备状态，并处理设备完成后的后续动作。不同设备通常需要不同的驱动程序。',
      '中断处理程序位于最底层，负责响应设备发出的中断信号，保存现场、判断中断原因、完成必要的处理，并唤醒等待该 I/O 完成的进程。I/O 操作常以“启动—中断—唤醒”的方式与上层协作。',
    ],
    points: [
      '用户层：库函数、SPOOLing、用户级缓冲，直接服务应用程序。',
      '设备独立性软件：统一接口、逻辑到物理映射、缓冲、分配、错误处理。',
      '设备驱动程序：把抽象命令转换为设备控制器命令，启动并检查设备。',
      '中断处理程序：响应中断、保存现场、唤醒等待进程。',
      '层次自顶向下：用户层 → 设备独立性 → 设备驱动 → 中断处理 → 硬件。',
    ],
  },
  viz: 'array',
  vizData: {
    cells: [0, 1, 2, 3],
    steps: [
      {
        text: 'I/O 软件四层：用户层 0、设备独立性 1、设备驱动 2、中断处理 3。',
        cells: [0, 1, 2, 3],
        highlight: [0, 1, 2, 3],
      },
      {
        text: '库函数、SPOOLing 面向用户，属于用户层，记 0。',
        cells: [0],
        highlight: [0],
      },
      {
        text: '统一接口、缓冲、设备分配属于设备独立性软件，记 1。',
        cells: [1],
        highlight: [1],
      },
      {
        text: '把抽象命令翻译为控制器命令属于设备驱动程序，记 2。',
        cells: [2],
        highlight: [2],
      },
      {
        text: '响应中断、唤醒等待进程属于中断处理程序，记 3。',
        cells: [3],
        highlight: [3],
      },
    ],
  },
  exercise: {
    kind: 'function',
    id: 'os-io-software-01',
    title: 'I/O 软件层次功能归类',
    statement:
      '实现 solve(items)。items 是 I/O 软件功能标识数组，请返回同长度的类别编号数组：' +
      '0 = 用户层 I/O 软件，1 = 设备独立性软件，2 = 设备驱动程序，3 = 中断处理程序。' +
      '用户层标识：user_io_call（用户 I/O 调用）、spooling（SPOOLing 系统）、io_library（I/O 库函数）。' +
      '设备独立性标识：buffer_cache（缓冲与 Cache 管理）、device_allocation（设备分配与回收）、uniform_interface（统一抽象接口）、logical_to_physical（逻辑设备到物理设备映射）。' +
      '设备驱动标识：device_driver（设备驱动程序）、send_command_to_controller（向控制器发送命令）、check_device_status（检查设备状态）。' +
      '中断处理标识：interrupt_handler（中断处理程序）、isr（中断服务例程）、wakeup_driver（唤醒等待的驱动或进程）。' +
      "例如 solve(['io_library','interrupt_handler']) 返回 [0,3]。",
    entry: 'solve',
    starter: STARTER,
    language: 'js',
    tests: [
      { name: '库函数与设备驱动', args: [['io_library', 'device_driver']], expected: [0, 2] },
      { name: '缓冲与设备分配', args: [['buffer_cache', 'device_allocation']], expected: [1, 1] },
      { name: '中断处理与 SPOOLing', args: [['interrupt_handler', 'spooling']], expected: [3, 0] },
      { name: '向控制器发送命令与统一接口', args: [['send_command_to_controller', 'uniform_interface']], expected: [2, 1] },
      { name: '逻辑到物理映射与 ISR', args: [['logical_to_physical', 'isr']], expected: [1, 3] },
      { name: '检查设备状态与用户 I/O 调用', args: [['check_device_status', 'user_io_call']], expected: [2, 0] },
      { name: '三项混合', args: [['spooling', 'device_driver', 'interrupt_handler']], expected: [0, 2, 3] },
      { name: '唤醒等待进程与缓冲管理', args: [['wakeup_driver', 'buffer_cache']], expected: [3, 1] },
      { name: '统一接口与向控制器发送命令', args: [['uniform_interface', 'send_command_to_controller']], expected: [1, 2] },
    ],
    hints: [
      '面向用户调用、库函数、SPOOLing 归用户层 0。',
      '统一接口、缓冲、设备分配、逻辑到物理映射归设备独立性 1。',
      '翻译并发送控制器命令、检查设备状态归设备驱动 2。',
      '中断服务例程、响应中断并唤醒进程归中断处理 3。',
    ],
  },
  quiz: [
    {
      id: 'os-io-software-q1',
      stem: '负责把逻辑设备名映射为物理设备名、并提供统一接口的是哪一层？',
      options: ['用户层 I/O 软件', '设备独立性软件', '设备驱动程序', '中断处理程序'],
      answer: 1,
      explain: '设备独立性软件提供统一抽象接口，完成逻辑设备到物理设备的映射、缓冲、设备分配和错误处理。',
      syllabusId: 'C-OS-05-06',
    },
    {
      id: 'os-io-software-q2',
      stem: '设备驱动程序的主要职责是？',
      options: [
        '直接为用户程序提供库函数',
        '把抽象 I/O 命令转换为设备控制器可执行的命令并启动设备',
        '管理文件的目录结构',
        '完成进程调度',
      ],
      answer: 1,
      explain: '设备驱动程序直接与设备控制器交互，把上层抽象命令转换为具体设备命令，启动设备并检查状态。',
      syllabusId: 'C-OS-05-06',
    },
    {
      id: 'os-io-software-q3',
      stem: 'I/O 软件四层自顶向下的正确顺序是？',
      options: [
        '中断处理 → 设备驱动 → 设备独立性 → 用户层',
        '用户层 → 设备独立性 → 设备驱动 → 中断处理',
        '设备驱动 → 用户层 → 中断处理 → 设备独立性',
        '设备独立性 → 用户层 → 中断处理 → 设备驱动',
      ],
      answer: 1,
      explain: 'I/O 软件自顶向下依次为用户层 I/O 软件、设备独立性软件、设备驱动程序、中断处理程序，最底层是硬件。',
      syllabusId: 'C-OS-05-06',
    },
  ],
};