import type { UnitContent } from './types';

const STARTER = `// 装入方式与链接方式归类：
//   0 = 绝对装入
//   1 = 可重定位装入（静态重定位）
//   2 = 动态运行时装入（动态重定位）
//   3 = 静态链接
//   4 = 动态链接
// solve(items)：items 是特性标识数组，返回同长度的类别编号数组。
function solve(items) {
  // TODO: 将每个特性标识归入对应类别
  return items.map(() => -1);
}
`;

export const osLoadLinkUnit: UnitContent = {
  id: 'os-load-link',
  title: '装入与链接（绝对/可重定位/动态运行时装入，静态/动态链接）',
  course: '操作系统',
  chapter: '内存管理',
  level: 'basic',
  summary:
    '程序从源程序到在内存中运行，要经过编译、链接和装入。装入按地址确定时机分为绝对装入、可重定位装入和动态运行时装入；链接按发生时机分为静态链接和动态链接。理解各方式的关键是地址转换发生在何时、装入后能否移动。',
  syllabus: [
    {
      syllabusId: 'C-OS-03-01',
      text: '内存管理基础：装入与链接（绝对/可重定位/动态运行时装入、静态/动态链接）',
    },
  ],
  explain: {
    paragraphs: [
      '用户程序要运行，必须先装入内存。装入方式决定了逻辑地址到物理地址的转换在什么时候完成：绝对装入在编译时确定物理地址，可重定位装入在装入时完成地址修改，动态运行时装入把地址转换推迟到指令真正执行时。',
      '绝对装入只适用于单道程序环境：编译时就知道程序将驻留在内存的哪个位置，生成的都是绝对地址。程序一旦装入就不能移动，灵活性差。',
      '可重定位装入又称静态重定位：装入时根据内存当前空闲区起始地址，把程序中的逻辑地址一次性修改为物理地址。优点是实现简单；缺点是装入后程序不能移动，也难以支持换入换出。',
      '动态运行时装入又称动态重定位：装入时保持逻辑地址不变，运行时由重定位寄存器（基址寄存器）把逻辑地址加上基址得到物理地址。由于转换发生在运行时，程序可以在内存中移动，便于实现虚拟存储和紧凑。',
      '链接解决多个目标模块如何合成一个可执行程序。静态链接在程序装入前就把所需库函数链接进可执行文件，运行时不依赖外部库；动态链接把链接推迟到装入时或运行时，多个程序可共享同一份库代码，节省空间并便于库升级。',
    ],
    points: [
      '绝对装入：编译时确定物理地址，程序不能移动。',
      '可重定位装入：装入时一次性修改地址，装入后不能移动。',
      '动态运行时装入：运行时由重定位寄存器转换，程序可以移动。',
      '静态链接：装入前完成链接，库代码进入可执行文件。',
      '动态链接：装入时或运行时链接，可共享库代码。',
    ],
  },
  viz: 'array',
  vizData: {
    cells: [0, 1, 2, 3, 4],
    steps: [
      {
        text: '装入方式三类：绝对装入 0、可重定位装入 1、动态运行时装入 2。',
        cells: [0, 1, 2],
        highlight: [0, 1, 2],
      },
      {
        text: '绝对装入在编译时形成物理地址，装入后不能移动，记 0。',
        cells: [0],
        highlight: [0],
      },
      {
        text: '可重定位装入在装入时集中修改地址，装入后仍不能移动，记 1。',
        cells: [1],
        highlight: [1],
      },
      {
        text: '动态运行时装入在指令执行时用重定位寄存器转换，程序可移动，记 2。',
        cells: [2],
        highlight: [2],
      },
      {
        text: '链接方式两类：静态链接 3、动态链接 4。',
        cells: [3, 4],
        highlight: [3, 4],
      },
    ],
  },
  exercise: {
    kind: 'function',
    id: 'os-load-link-01',
    title: '装入方式与链接方式归类',
    statement:
      '实现 solve(items)。items 是装入/链接特性标识数组，请返回同长度的类别编号数组：' +
      '0 = 绝对装入，1 = 可重定位装入（静态重定位），2 = 动态运行时装入（动态重定位），3 = 静态链接，4 = 动态链接。' +
      '绝对装入标识：absolute_load（绝对装入）、no_relocation（不做重定位）、compile_time_address（编译时确定物理地址）。' +
      '可重定位装入标识：load_time_relocate（装入时重定位）、modify_on_load（装入时修改指令地址）、cannot_move（装入后不能移动）。' +
      '动态运行时装入标识：run_time_relocate（运行时重定位）、relocation_register（重定位寄存器）、can_move（运行中可移动）。' +
      '静态链接标识：link_before_load（装入前链接）、static_library_embedded（库代码嵌入可执行文件）、no_runtime_link（运行时不链接）。' +
      '动态链接标识：link_at_load（装入时链接）、shared_library（共享库）、runtime_link（运行时链接）。' +
      "例如 solve(['absolute_load','shared_library']) 返回 [0,4]。",
    entry: 'solve',
    starter: STARTER,
    language: 'js',
    tests: [
      { name: '绝对装入与静态链接', args: [['absolute_load', 'link_before_load']], expected: [0, 3] },
      { name: '装入时重定位与共享库', args: [['load_time_relocate', 'shared_library']], expected: [1, 4] },
      { name: '运行时重定位与重定位寄存器', args: [['run_time_relocate', 'relocation_register']], expected: [2, 2] },
      { name: '装入后不能移动与库代码嵌入', args: [['cannot_move', 'static_library_embedded']], expected: [1, 3] },
      { name: '编译时地址与运行中可移动', args: [['compile_time_address', 'can_move']], expected: [0, 2] },
      { name: '运行时不链接与装入时链接', args: [['no_runtime_link', 'link_at_load']], expected: [3, 4] },
      { name: '三项混合', args: [['no_relocation', 'runtime_link', 'can_move']], expected: [0, 4, 2] },
      { name: '装入时修改地址与共享库', args: [['modify_on_load', 'shared_library']], expected: [1, 4] },
      { name: '静态链接与绝对装入', args: [['link_before_load', 'absolute_load']], expected: [3, 0] },
    ],
    hints: [
      '编译时确定地址、不重定位归绝对装入 0。',
      '装入时集中修改地址、装入后不能移动归可重定位装入 1。',
      '运行时用重定位寄存器转换、程序可移动归动态运行时装入 2。',
      '装入前链接、库代码嵌入归静态链接 3；装入/运行时链接、共享库归动态链接 4。',
    ],
  },
  quiz: [
    {
      id: 'os-load-link-q1',
      stem: '动态运行时装入（动态重定位）中，逻辑地址到物理地址的转换发生在何时？',
      options: ['编译时', '链接时', '装入时一次性完成', '程序真正执行访问内存时'],
      answer: 3,
      explain: '动态重定位把地址转换推迟到指令执行时，由重定位寄存器完成，因此程序可以在内存中移动。',
      syllabusId: 'C-OS-03-01',
    },
    {
      id: 'os-load-link-q2',
      stem: '可重定位装入（静态重定位）的主要缺点是？',
      options: [
        '地址转换发生在运行时，速度慢',
        '装入时一次性修改地址，装入后程序不能移动',
        '必须使用共享库',
        '不能在单道程序环境使用',
      ],
      answer: 1,
      explain: '静态重定位在装入时集中修改地址，装入后无法再移动，不利于换入换出和内存紧凑。',
      syllabusId: 'C-OS-03-01',
    },
    {
      id: 'os-load-link-q3',
      stem: '动态链接相对于静态链接的优点之一是？',
      options: [
        '程序运行时不再需要内存',
        '多个程序可以共享同一份库代码，节省空间并便于升级',
        '不需要链接器',
        '所有库代码都必须复制进可执行文件',
      ],
      answer: 1,
      explain: '动态链接在装入或运行时链接共享库，多个进程可共享同一份库代码，节省内存且升级库无需重新链接程序。',
      syllabusId: 'C-OS-03-01',
    },
  ],
};