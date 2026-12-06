import type { UnitContent } from './types';

const STARTER = `// 总线传输速率：fMHz 为时钟频率(MHz)，clocksPerCycle 为每个总线周期占用的时钟数，
// bytesPerTransfer 为每个总线周期传输的字节数，overheadClocks 为握手等额外开销时钟数。
// 返回数据传输速率（MB/s，向下取整）。
function solve(fMHz, clocksPerCycle, bytesPerTransfer, overheadClocks) {
  // TODO: 用有效时钟数计算每秒总线周期数，再乘以每周期字节数
  return 0;
}
`;

export const coBusTimingUnit: UnitContent = {
  id: 'co-bus-timing',
  title: '总线定时：同步、异步与半同步',
  course: '计算机组成原理',
  chapter: '总线',
  level: 'advanced',
  summary:
    '总线定时解决通信双方何时开始、持续多久、何时结束的问题：同步定时由统一时钟节拍控制，速度快但只适合速度相近的设备；异步定时用请求/应答握手，灵活但开销大；半同步定时折中，在同步时钟基础上加入等待响应信号。总线传输速率取决于时钟频率、每个总线周期占用的时钟数、每周期传输字节数以及握手开销。',
  syllabus: [
    {
      syllabusId: 'C-CO-06-05',
      text: '总线定时（同步/异步/半同步）',
    },
  ],
  explain: {
    paragraphs: [
      '总线定时（总线通信控制）规定主设备与从设备在一次总线传输中如何协调时间。常见方式有同步定时、异步定时和半同步定时。同步定时由总线时钟产生统一节拍，所有设备按固定时钟周期收发数据，协议简单、传输速度快，适合各设备速度相近且距离较近的场合；缺点是必须按最慢设备设计节拍，快速设备会被拖慢。',
      '异步定时不依赖统一时钟，而采用“请求—应答”握手：主设备发出请求信号，从设备准备好后发出应答信号，主设备收到应答后撤销请求，从设备再撤销应答。异步方式能自动适配不同速度的设备，可靠性高，但握手信号往返带来额外时间开销，适合速度差异大或距离较远的设备。',
      '半同步定时是两者的折中：整体仍由统一时钟同步，但增加一条“等待”响应线。从设备若在预定节拍内来不及完成，就通过等待信号让主设备插入等待周期，直到从设备就绪。这样既保留同步方式的较高效率，又能兼容较慢设备。',
      '一次总线传输的速率可按“有效时钟数”估算：若时钟频率为 f（MHz），每个总线周期需要 k 个时钟，异步握手等额外开销为 e 个时钟，每周期传输 B 字节，则每秒传输 (f / (k+e)) 个总线周期，数据速率为 f/(k+e)×B（MB/s）。同步方式 e=0，异步方式 e>0，因此同样硬件下异步的有效带宽通常更低。',
      '408 常考：三种定时方式的适用场景与优缺点、异步握手信号的先后顺序、同步总线带宽计算、等待周期的作用。做题时先区分“时钟周期”和“总线周期”，再代入有效时钟数计算。',
    ],
    points: [
      '同步定时由统一时钟控制，速度快但需迁就最慢设备。',
      '异步定时采用请求/应答握手，能适配不同速度设备，但开销较大。',
      '半同步定时在同步时钟上增加等待响应信号，兼顾效率与兼容性。',
      '有效带宽 = 时钟频率 ÷ 每周期有效时钟数 × 每周期字节数。',
      '握手开销越大，异步方式的有效传输速率越低。',
    ],
  },
  viz: 'array',
  vizData: {
    cells: [100, 4, 4, 0, 2, 66],
    steps: [
      {
        text: '同步总线：时钟 100MHz，每个总线周期 4 个时钟，每周期传 4 字节。',
        cells: [100, 4, 4, 0, 0, 0],
        highlight: [0, 1, 2],
      },
      {
        text: '同步方式无额外握手开销，有效带宽 = 100 ÷ 4 × 4 = 100 MB/s。',
        cells: [100, 4, 4, 0, 0, 100],
        highlight: [5],
      },
      {
        text: '异步方式加入 2 个时钟的请求/应答握手开销。',
        cells: [100, 4, 4, 0, 2, 100],
        highlight: [4],
      },
      {
        text: '每周期有效时钟变为 4+2=6，带宽 = 100 ÷ 6 × 4 ≈ 66.7 MB/s。',
        cells: [100, 4, 4, 0, 2, 66],
        highlight: [1, 4],
      },
      {
        text: '向下取整得 66 MB/s，可见握手开销会降低有效带宽。',
        cells: [100, 4, 4, 0, 2, 66],
        highlight: [5],
      },
    ],
  },
  exercise: {
    kind: 'function',
    id: 'co-bus-timing-01',
    title: '计算总线数据传输速率',
    statement:
      '实现 solve(fMHz, clocksPerCycle, bytesPerTransfer, overheadClocks)。' +
      'fMHz 是总线时钟频率（MHz），clocksPerCycle 是每个总线周期占用的时钟数，bytesPerTransfer 是每个总线周期传输的字节数，' +
      'overheadClocks 是异步握手等额外开销的时钟数（同步方式为 0）。' +
      '请返回数据传输速率，单位 MB/s，结果向下取整。有效带宽 = fMHz ÷ (clocksPerCycle + overheadClocks) × bytesPerTransfer。',
    entry: 'solve',
    starter: STARTER,
    language: 'js',
    tests: [
      { name: '同步 100MHz 四拍四字节', args: [100, 4, 4, 0], expected: 100 },
      { name: '异步握手多两拍', args: [100, 4, 4, 2], expected: 66 },
      { name: '66MHz 三拍两字节', args: [66, 3, 2, 0], expected: 44 },
      { name: '50MHz 五拍八字节', args: [50, 5, 8, 0], expected: 80 },
      { name: '200MHz 两拍八字节', args: [200, 2, 8, 0], expected: 800 },
      { name: '100MHz 十拍一字节', args: [100, 10, 1, 0], expected: 10 },
      { name: '80MHz 四拍四字节加四拍开销', args: [80, 4, 4, 4], expected: 40 },
      { name: '33MHz 两拍四字节加一拍开销', args: [33, 2, 4, 1], expected: 44 },
    ],
    hints: [
      '先算每个总线周期的有效时钟数：clocksPerCycle + overheadClocks。',
      '每秒总线周期数为 fMHz / 有效时钟数。',
      '再乘以每周期字节数，最后用 Math.floor 向下取整。',
    ],
  },
  quiz: [
    {
      id: 'co-bus-timing-q1',
      stem: '同步总线定时方式的主要缺点是？',
      options: [
        '完全无法用于高速设备',
        '必须按最慢设备设计统一节拍，快速设备被拖慢',
        '握手信号太多导致协议复杂',
        '只能用于异步设备',
      ],
      answer: 1,
      explain:
        '同步方式由统一时钟控制，所有设备必须在一个节拍内完成，因此要迁就最慢设备，快速设备无法充分发挥速度。',
      syllabusId: 'C-CO-06-05',
    },
    {
      id: 'co-bus-timing-q2',
      stem: '异步总线定时依靠什么机制协调主设备与从设备？',
      options: ['统一时钟节拍', '请求/应答握手信号', '中断向量', 'DMA 控制器'],
      answer: 1,
      explain:
        '异步定时不使用统一时钟，主设备发请求、从设备回应答，通过握手信号自动适配不同速度的设备。',
      syllabusId: 'C-CO-06-05',
    },
    {
      id: 'co-bus-timing-q3',
      stem: '半同步总线定时在同步时钟基础上增加了什么？',
      options: ['等待响应信号，允许插入等待周期', '第二套独立时钟', '奇偶校验位', '中断优先级仲裁'],
      answer: 0,
      explain:
        '半同步定时保留统一时钟，同时增加等待响应线；从设备未就绪时可让主设备插入等待周期，从而兼容较慢设备。',
      syllabusId: 'C-CO-06-05',
    },
  ],
};