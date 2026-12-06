import type { UnitContent } from './types';

const STARTER = `// 模拟交换机自学习与转发决策。
// frames 中每个帧为 [src, dst, inPort]，MAC 地址用字符串表示。
// 对每一帧：先学习 src -> inPort，再查 dst。
//   表中无 dst              -> 'flood'（向除入口外的所有端口泛洪）
//   有 dst 且端口 != inPort -> 'forward'（从该端口转发）
//   有 dst 且端口 == inPort -> 'filter'（同端口丢弃）
// 返回每一帧的动作数组。
function solve(frames) {
  // TODO: 维护 MAC 表，按先学习源、再查目的的顺序处理每一帧
  return frames.map(() => 'flood');
}
`;

export const switchLearningUnit: UnitContent = {
  id: 'cn-switch-learning',
  title: '交换机自学习与转发决策',
  course: '计算机网络',
  chapter: '数据链路层',
  level: 'advanced',
  summary:
    '交换机按 MAC 地址转发帧并自学习：收到帧先记录“源 MAC → 入端口”，再查目的 MAC。目的未知则泛洪，目的端口不同于入端口则转发，目的端口等于入端口则过滤。',
  syllabus: [
    {
      syllabusId: 'C-CN-03-18',
      text: '交换机自学习与生成树协议 STP',
    },
  ],
  explain: {
    paragraphs: [
      '交换机是工作在数据链路层的设备，依据 MAC 地址转发帧。它维护一张 MAC 地址表（转发表），表项记录“MAC 地址 → 端口号”，并带有老化计时器。',
      '自学习：交换机收到帧时，先看帧的源 MAC 地址，把“源地址 → 入端口”写入或更新 MAC 表。这样交换机就知道该地址位于哪个端口，下次目的地址是它时即可定向转发。',
      '转发决策：再查目的 MAC 地址。若表中没有目的地址，交换机向除入端口以外的所有端口泛洪（flood）；若查到目的端口且不等于入端口，则从该端口转发（forward）；若目的端口等于入端口，说明目的主机与发送主机在同一端口，丢弃该帧（filter）。',
      '注意顺序：先学习源地址，再查目的地址。因此当目的地址恰好等于源地址，或目的主机与发送主机接在同一端口时，学习后表项端口等于入端口，结果就是过滤。',
      'MAC 表项有老化时间，长时间未更新的表项会被删除，以适应主机迁移。多台交换机互连时，冗余链路会造成广播风暴与 MAC 表不稳定，需要用生成树协议 STP 阻塞冗余端口，逻辑上形成无环树。',
    ],
    points: [
      '交换机依据源 MAC 地址自学习“地址 → 端口”表项。',
      '目的地址未知时向除入端口外的所有端口泛洪。',
      '目的地址已知且端口不同时定向转发。',
      '目的端口等于入端口时过滤（丢弃）。',
      'STP 通过阻塞冗余端口消除二层环路。',
    ],
  },
  viz: 'array',
  vizData: {
    cells: [0, 0],
    steps: [
      {
        text: '初始 MAC 表为空；cells=[A 的端口, B 的端口]=[0,0]（0 表示未知）。',
        cells: [0, 0],
        highlight: [],
      },
      {
        text: '帧 1：A→B 从端口 1 进入。学习 A→1，B 未知，动作 flood。',
        cells: [1, 0],
        highlight: [0],
      },
      {
        text: '帧 2：B→A 从端口 2 进入。学习 B→2，查得 A→1 且 1≠2，动作 forward。',
        cells: [1, 2],
        highlight: [0, 1],
      },
      {
        text: '帧 3：A→B 从端口 2 进入。学习 A→2（覆盖旧表项），查得 B→2 且与入端口相同，动作 filter。',
        cells: [2, 2],
        highlight: [0, 1],
      },
      {
        text: '最终动作序列为 [flood, forward, filter]。',
        cells: [2, 2],
        highlight: [0, 1],
      },
    ],
  },
  exercise: {
    kind: 'function',
    id: 'cn-switch-learning-01',
    title: '模拟交换机自学习与转发/泛洪/过滤',
    statement:
      '实现 solve(frames)：frames 是按到达顺序排列的帧数组，每帧为 [src, dst, inPort]，MAC 地址用字符串表示，端口用整数表示。交换机初始 MAC 表为空。对每一帧先学习源地址（src → inPort，覆盖已有表项），再查目的地址 dst：表中无 dst 返回 "flood"；有 dst 且其端口 ≠ inPort 返回 "forward"；其端口 = inPort 返回 "filter"。返回与 frames 等长的动作数组。',
    entry: 'solve',
    starter: STARTER,
    language: 'js',
    tests: [
      {
        name: '目的未知，泛洪',
        args: [[['A', 'B', 1]]],
        expected: ['flood'],
      },
      {
        name: '学习后目的已知，跨端口转发',
        args: [[['A', 'B', 1], ['B', 'A', 2]]],
        expected: ['flood', 'forward'],
      },
      {
        name: '目的端口等于入端口，过滤',
        args: [[['A', 'B', 1], ['B', 'A', 1]]],
        expected: ['flood', 'filter'],
      },
      {
        name: 'A 迁移端口后，第三帧过滤',
        args: [[['A', 'B', 1], ['B', 'A', 2], ['A', 'B', 2]]],
        expected: ['flood', 'forward', 'filter'],
      },
      {
        name: 'C 首次出现仍泛洪',
        args: [[['A', 'B', 1], ['B', 'C', 1], ['C', 'A', 2]]],
        expected: ['flood', 'flood', 'forward'],
      },
      {
        name: '目的已知且端口不同',
        args: [[['A', 'B', 1], ['B', 'A', 2], ['C', 'B', 3]]],
        expected: ['flood', 'forward', 'forward'],
      },
      {
        name: '源与目的相同，同端口过滤',
        args: [[['A', 'A', 1]]],
        expected: ['filter'],
      },
    ],
    hints: [
      '用 Map 或对象保存 MAC → 端口。',
      '每帧先执行 table[src] = inPort，再判断 dst。',
      'dst 不在表中返回 "flood"。',
      'dst 在表中：端口不同返回 "forward"，相同返回 "filter"。',
    ],
  },
  quiz: [
    {
      id: 'cn-switch-learning-q1',
      stem: '交换机进行 MAC 地址自学习时，依据的是帧中的哪个字段？',
      options: ['目的 MAC 地址', '源 MAC 地址', '类型/长度字段', 'FCS 校验字段'],
      answer: 1,
      explain: '交换机根据收到帧的源 MAC 地址和入端口，建立“源地址 → 端口”的表项。',
      syllabusId: 'C-CN-03-18',
    },
    {
      id: 'cn-switch-learning-q2',
      stem: '交换机收到的帧，其目的 MAC 地址不在 MAC 表中时，交换机的动作是？',
      options: ['丢弃该帧', '只从入端口发回', '向除入端口外的所有端口泛洪', '修改目的地址后转发'],
      answer: 2,
      explain: '目的地址未知时，交换机无法确定出口，只能向除入端口以外的所有端口泛洪。',
      syllabusId: 'C-CN-03-18',
    },
    {
      id: 'cn-switch-learning-q3',
      stem: '交换机查表发现目的 MAC 对应的端口与帧的入端口相同，应执行什么动作？',
      options: ['泛洪', '从该端口转发', '过滤（丢弃）', '广播到所有端口'],
      answer: 2,
      explain: '目的主机与发送主机在同一端口，帧无需再经过交换机转发，应直接过滤丢弃。',
      syllabusId: 'C-CN-03-18',
    },
  ],
};