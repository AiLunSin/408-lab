import type { UnitContent } from './types';

const STARTER = `// ROM 类型归类：
//   0 = 掩膜 ROM  1 = PROM  2 = EPROM  3 = EEPROM  4 = Flash
// solve(items)：items 为 ROM 类型特征标识数组，返回同长度类型编号数组。
function solve(items) {
  // TODO: 按特征标识归类为 0~4
  return items.map(() => -1);
}
`;

export const coRomTypeUnit: UnitContent = {
  id: 'co-rom-type',
  title: 'ROM 类型：掩膜 ROM / PROM / EPROM / EEPROM / Flash',
  course: '计算机组成原理',
  chapter: '存储系统',
  level: 'basic',
  summary:
    '只读存储器 ROM 断电后仍能保存信息，按写入方式可分为掩膜 ROM、PROM、EPROM、EEPROM 和 Flash。掩膜 ROM 在制造时写入、不可改；PROM 允许用户一次编程；EPROM 用紫外线擦除后可重写；EEPROM 可电擦除并按字节重写；Flash 属于电可擦写技术，按块擦除、集成度高，广泛用于 U 盘和固态存储。',
  syllabus: [
    {
      syllabusId: 'C-CO-03-05',
      text: 'ROM（掩膜/PROM/EPROM/EEPROM/Flash）',
    },
  ],
  explain: {
    paragraphs: [
      'ROM（Read-Only Memory，只读存储器）在断电后仍能保持所存信息，常用于存放固定的程序或常数。按写入和改写方式的不同，常见类型有掩膜 ROM、PROM、EPROM、EEPROM 和 Flash。',
      '掩膜 ROM 由制造厂在生产时按用户提供的代码直接写入，写入后内容不可更改，适合大批量生产、程序固定的场合，成本低但不灵活。',
      'PROM（Programmable ROM，可编程 ROM）出厂时内容全为初始值，用户可用专用编程器写入一次，之后不能再改。它解决了小批量用户自定义内容的问题。',
      'EPROM（Erasable PROM，可擦除可编程 ROM）用紫外线照射芯片上的石英窗口即可擦除全部内容，擦除后可重新写入，但擦除需整片进行且操作不便。',
      'EEPROM（Electrically Erasable PROM，电可擦除可编程 ROM）支持用电信号擦除和重写，可在线按字节修改，使用灵活，但集成度与速度通常不及 Flash。',
      'Flash（闪速存储器）是在 EEPROM 基础上发展起来的电可擦写存储器，按块擦除、集成度高、成本低、速度快，广泛用于 U 盘、SSD 和嵌入式设备中。',
    ],
    points: [
      'ROM 断电不丢失信息，按写入方式分为五类。',
      '掩膜 ROM 制造时写入，不可更改，适合大批量生产。',
      'PROM 用户可一次性编程，之后不可改写。',
      'EPROM 用紫外线整片擦除后可重写。',
      'EEPROM 可电擦除、按字节改写；Flash 按块擦除、集成度高。',
    ],
  },
  viz: 'array',
  vizData: {
    cells: [0, 1, 2, 3, 4],
    steps: [
      {
        text: '五类 ROM 依次记 0~4：掩膜、PROM、EPROM、EEPROM、Flash。',
        cells: [0, 1, 2, 3, 4],
        highlight: [0, 1, 2, 3, 4],
      },
      {
        text: '掩膜 ROM(0)：制造时写入，出厂即固定，不可改。',
        cells: [0, 1, 2, 3, 4],
        highlight: [0],
      },
      {
        text: 'PROM(1)：用户用编程器写入一次，之后不可改写。',
        cells: [0, 1, 2, 3, 4],
        highlight: [1],
      },
      {
        text: 'EPROM(2)：紫外线整片擦除，擦除后可重写。',
        cells: [0, 1, 2, 3, 4],
        highlight: [2],
      },
      {
        text: 'EEPROM(3) 电擦除、按字节改写；Flash(4) 按块擦除、集成度高。',
        cells: [0, 1, 2, 3, 4],
        highlight: [3, 4],
      },
    ],
  },
  exercise: {
    kind: 'function',
    id: 'co-rom-type-01',
    title: 'ROM 类型归类',
    statement:
      '实现 solve(items)。items 是 ROM 类型特征标识数组，请返回同长度编号数组：' +
      '0 = 掩膜 ROM，1 = PROM，2 = EPROM，3 = EEPROM，4 = Flash。' +
      '掩膜 ROM 标识：mask、factory_write、not_changeable、mass_production。' +
      'PROM 标识：prom、one_time_program、program_once、no_rewrite。' +
      'EPROM 标识：eprom、ultraviolet、uv_erase、whole_chip_erase。' +
      'EEPROM 标识：eeprom、electric_erase、byte_rewrite、in_circuit。' +
      'Flash 标识：flash、block_erase、high_density、usb_ssd。' +
      "例如 solve(['mask','flash']) 返回 [0,4]。",
    entry: 'solve',
    starter: STARTER,
    language: 'js',
    tests: [
      { name: '掩膜与 Flash', args: [['mask', 'flash']], expected: [0, 4] },
      { name: 'PROM 与 EPROM', args: [['prom', 'eprom']], expected: [1, 2] },
      { name: 'EEPROM 与 PROM', args: [['eeprom', 'prom']], expected: [3, 1] },
      { name: '厂写与一次编程', args: [['factory_write', 'one_time_program']], expected: [0, 1] },
      { name: '紫外擦除与电擦除', args: [['ultraviolet', 'electric_erase']], expected: [2, 3] },
      { name: '整片擦除与按块擦除', args: [['whole_chip_erase', 'block_erase']], expected: [2, 4] },
      { name: '按字节改写与不可改', args: [['byte_rewrite', 'not_changeable']], expected: [3, 0] },
      { name: '五项混合', args: [['mask', 'prom', 'eprom', 'eeprom', 'flash']], expected: [0, 1, 2, 3, 4] },
      { name: 'U 盘与在线改写', args: [['usb_ssd', 'in_circuit']], expected: [4, 3] },
    ],
    hints: [
      '制造时写入、不可更改的是掩膜 ROM，记 0。',
      '只能编程一次的是 PROM；紫外线擦除的是 EPROM。',
      '电擦除按字节改写记 3，按块擦除、高密度记 4。',
    ],
  },
  quiz: [
    {
      id: 'co-rom-type-q1',
      stem: '由制造厂在生产时直接写入、用户无法更改内容的 ROM 是？',
      options: ['PROM', '掩膜 ROM', 'EPROM', 'EEPROM'],
      answer: 1,
      explain: '掩膜 ROM 在制造过程中按用户代码写入，出厂后内容固定，不可更改，适合大批量生产。',
      syllabusId: 'C-CO-03-05',
    },
    {
      id: 'co-rom-type-q2',
      stem: '需要紫外线照射才能擦除、擦除后可重新写入的 ROM 是？',
      options: ['掩膜 ROM', 'PROM', 'EPROM', 'Flash'],
      answer: 2,
      explain: 'EPROM 通过紫外线照射石英窗口擦除整片内容，擦除后可再次编程。',
      syllabusId: 'C-CO-03-05',
    },
    {
      id: 'co-rom-type-q3',
      stem: '关于 EEPROM 与 Flash 的比较，正确的是？',
      options: [
        'EEPROM 只能写入一次',
        'Flash 不能电擦除',
        'EEPROM 可按字节电擦写，Flash 通常按块擦除',
        '二者都只能在制造时写入',
      ],
      answer: 2,
      explain: 'EEPROM 支持电擦除并按字节改写；Flash 由 EEPROM 技术发展而来，通常按块擦除，集成度更高，广泛用于 U 盘与 SSD。',
      syllabusId: 'C-CO-03-05',
    },
  ],
};