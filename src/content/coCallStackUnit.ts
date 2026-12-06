import type { UnitContent } from './types';

const STARTER = `// 过程调用与栈帧模拟：
// 栈向低地址增长，初始 esp = 4096（0x1000）。
// 每次调用依次执行：call 压入 4 字节返回地址；被调用者 push ebp（4 字节）；
// ebp = esp；再 sub esp, frameSize 为局部变量分配空间。
// frameSizes[k] 是调用链第 k 层函数的局部变量字节数（从最外层被调函数开始）。
// 返回最深层函数执行完 push ebp 后的 ebp，以及分配完局部变量后的 esp：[ebp, esp]。
function solve(frameSizes) {
  // TODO: 逐层模拟 call、push ebp、mov ebp,esp、sub esp,frameSize
  return [0, 0];
}
`;

export const coCallStackUnit: UnitContent = {
  id: 'co-call-stack',
  title: '过程调用与栈帧',
  course: '计算机组成原理',
  chapter: '指令系统',
  level: 'advanced',
  summary:
    '过程调用依靠栈保存现场与传递控制：call 指令把返回地址压栈并转入被调过程，被调过程通常先 push 旧 ebp、再让 ebp 指向当前帧基址，然后 sub esp 为局部变量分配空间。栈向低地址增长，因此每次压栈 esp 减小；ebp 固定住当前帧，便于用 [ebp+偏移] 访问参数、返回地址和局部变量；ret 时恢复 esp/ebp 并取回返回地址。',
  syllabus: [
    {
      syllabusId: 'C-CO-04-09',
      text: '过程调用与栈帧',
    },
  ],
  explain: {
    paragraphs: [
      '过程（函数）调用需要解决三个问题：控制转移、返回地址保存和现场/局部数据保存。x86 上 call 指令先把下一条指令的地址（返回地址）压入栈，再跳转到被调过程；被调过程执行完后用 ret 从栈顶弹出返回地址并返回。栈向低地址方向增长，所以每次压栈都是 esp 减 4（32 位）。',
      '进入被调过程后，典型的栈帧建立过程是：push ebp 保存调用者的帧基址；mov ebp, esp 让 ebp 指向当前栈顶，作为本帧的基址；sub esp, frameSize 在栈上为局部变量预留空间。这样当前帧中，[ebp+8] 起是实参，[ebp+4] 是返回地址，[ebp] 是调用者的旧 ebp，[ebp-4] 起是局部变量。',
      '使用 ebp 的好处是帧内偏移固定：即使函数执行过程中 esp 因临时压栈而变化，仍可用 ebp 稳定访问参数和局部变量。帧大小 frameSize 取决于局部变量、编译器对齐和临时空间，由编译器在编译期确定。',
      '函数返回时执行 leave（等价于 mov esp, ebp; pop ebp）恢复调用者的栈顶和帧基址，再执行 ret 弹出返回地址。若调用约定要求由被调者清理参数，还会在 ret 后调整 esp；cdecl 则由调用者清理。理解这些步骤才能正确计算调用链中 ebp/esp 的变化。',
      '408 常以“给出调用链与每层局部变量大小，求某层 ebp/esp 的值”或“判断栈帧中各偏移处存放什么”的形式考查。计算时抓住两点：每进入一层，先减 8 字节（返回地址 4 + 旧 ebp 4）得到新 ebp，再减去该层 frameSize 得到新 esp；所有层都这样累加。',
    ],
    points: [
      'call 压入 4 字节返回地址，ret 弹出返回地址并返回。',
      '被调过程：push ebp → mov ebp,esp → sub esp,frameSize 建立栈帧。',
      '栈向低地址增长：压栈使 esp 减小；ebp 固定当前帧基址。',
      '帧内布局：[ebp+8] 起实参、[ebp+4] 返回地址、[ebp] 旧 ebp、[ebp-4] 起局部变量。',
      '每层消耗 8 字节（返回地址 + 旧 ebp）再加该层 frameSize。',
    ],
  },
  viz: 'array',
  vizData: {
    cells: [4096, 4092, 4088, 4080, 4072, 4056],
    steps: [
      {
        text: '初始 esp = 4096，调用者准备调用过程。',
        cells: [4096, 4092, 4088, 4080, 4072, 4056],
        highlight: [0],
      },
      {
        text: 'call 压入 4 字节返回地址，esp = 4092。',
        cells: [4096, 4092, 4088, 4080, 4072, 4056],
        highlight: [1],
      },
      {
        text: '被调者 push ebp，esp = 4088；mov ebp,esp，故 ebp = 4088。',
        cells: [4096, 4092, 4088, 4080, 4072, 4056],
        highlight: [2],
      },
      {
        text: '第一层 frameSize = 8，sub esp,8 后 esp = 4080，第一层栈帧建立完成。',
        cells: [4096, 4092, 4088, 4080, 4072, 4056],
        highlight: [3],
      },
      {
        text: '再调用第二层：call 压返回地址 esp=4076，push ebp 后 esp=4072，ebp=4072。',
        cells: [4096, 4092, 4088, 4080, 4072, 4056],
        highlight: [4],
      },
      {
        text: '第二层 frameSize = 16，sub esp,16 后 esp = 4056，得到 [ebp,esp] = [4072,4056]。',
        cells: [4096, 4092, 4088, 4080, 4072, 4056],
        highlight: [4, 5],
      },
    ],
  },
  exercise: {
    kind: 'function',
    id: 'co-call-stack-01',
    title: '模拟多层过程调用的 ebp 与 esp',
    statement:
      '实现 solve(frameSizes)。约定栈向低地址增长，初始 esp = 4096，返回地址与 ebp 都占 4 字节。调用链共 m = frameSizes.length 层，第 k 层（从最外层被调函数开始，k 从 1 计）的局部变量大小为 frameSizes[k-1]。' +
      '每进入一层依次执行：call 压入返回地址（esp −= 4）；push ebp（esp −= 4）；mov ebp, esp；sub esp, frameSize（esp −= frameSize）。' +
      '请返回最深层函数完成上述步骤后的 [ebp, esp]。例如 frameSizes = [8,16] 时，第一层 ebp=4088、esp=4080，第二层 ebp=4072、esp=4056，返回 [4072,4056]。',
    entry: 'solve',
    starter: STARTER,
    language: 'js',
    tests: [
      { name: '单层 frameSize=8', args: [[8]], expected: [4088, 4080] },
      { name: '两层分别为 8 和 16', args: [[8, 16]], expected: [4072, 4056] },
      { name: '单层无局部变量', args: [[0]], expected: [4088, 4088] },
      { name: '三层各 4 字节', args: [[4, 4, 4]], expected: [4064, 4060] },
      { name: '三层 16/0/8', args: [[16, 0, 8]], expected: [4056, 4048] },
      { name: '两层 12 和 20', args: [[12, 20]], expected: [4068, 4048] },
      { name: '三层 32/64/16', args: [[32, 64, 16]], expected: [3976, 3960] },
      { name: '四层 1/2/3/4', args: [[1, 2, 3, 4]], expected: [4058, 4054] },
    ],
    hints: [
      '初始 esp = 4096，逐层循环 frameSizes。',
      '每层先 esp -= 4（返回地址），再 esp -= 4（旧 ebp），此时 ebp = esp。',
      '最后 esp -= frameSize；循环结束后返回 [ebp, esp]。',
    ],
  },
  quiz: [
    {
      id: 'co-call-stack-q1',
      stem: 'x86 中 call 指令在跳转到被调过程前，会向栈中压入什么？',
      options: ['调用者的 ebp', '下一条指令的地址（返回地址）', '第一个实参', '被调过程的局部变量'],
      answer: 1,
      explain:
        'call 先把下一条指令的地址（返回地址）压栈，再转入被调过程；ret 时弹出该地址返回调用点。',
      syllabusId: 'C-CO-04-09',
    },
    {
      id: 'co-call-stack-q2',
      stem: '在典型栈帧中，[ebp+4] 位置通常存放的是？',
      options: ['第一个实参', '返回地址', '调用者的旧 ebp', '第一个局部变量'],
      answer: 1,
      explain:
        'ebp 指向当前帧的旧 ebp，[ebp] 是旧 ebp，[ebp+4] 是 call 压入的返回地址，[ebp+8] 起才是实参。',
      syllabusId: 'C-CO-04-09',
    },
    {
      id: 'co-call-stack-q3',
      stem: '栈向低地址增长时，执行 push ebp 后 esp 如何变化？',
      options: ['esp 增加 4', 'esp 减少 4', 'esp 不变', 'esp 变为 ebp'],
      answer: 1,
      explain:
        '栈向低地址增长，压栈先减小 esp 再写入，32 位模式下 esp 减 4。',
      syllabusId: 'C-CO-04-09',
    },
  ],
};