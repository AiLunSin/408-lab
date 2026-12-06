import type { UnitContent } from './types';

const STARTER = `// 有线传输介质归类：
//   0 = 双绞线  1 = 同轴电缆  2 = 光纤
// solve(items)：items 为传输介质特征标识数组，返回同长度介质编号数组。
function solve(items) {
  // TODO: 按特征标识归类为 0~2
  return items.map(() => -1);
}
`;

export const cnWiredMediaUnit: UnitContent = {
  id: 'cn-wired-media',
  title: '有线传输介质：双绞线、同轴电缆、光纤',
  course: '计算机网络',
  chapter: '物理层',
  level: 'basic',
  summary:
    '有线传输介质主要有双绞线、同轴电缆和光纤。双绞线由两根相互绞合的绝缘铜线组成，成本低、易安装，广泛用于局域网，但抗干扰能力和传输距离有限；同轴电缆由内导体、绝缘层、屏蔽层和外护套构成，抗干扰较好，曾用于有线电视和早期总线型以太网；光纤利用光信号传输，带宽大、衰减小、抗电磁干扰强，适合长距离与高速骨干传输。',
  syllabus: [
    {
      syllabusId: 'C-CN-02-08',
      text: '有线传输介质：双绞线、同轴电缆、光纤',
    },
  ],
  explain: {
    paragraphs: [
      '传输介质是发送设备与接收设备之间的物理通路。有线介质通过实体线缆传输信号，常见的有双绞线、同轴电缆和光纤。',
      '双绞线由两根绝缘铜线按一定密度相互绞合而成，绞合可减少相邻导线间的电磁干扰。它分为非屏蔽双绞线（UTP）和屏蔽双绞线（STP），成本低、重量轻、易于安装，是局域网中最常用的介质，但传输距离和带宽受限。',
      '同轴电缆由内导体、绝缘层、网状屏蔽层和外护套组成，屏蔽层能有效抑制电磁干扰。它曾广泛用于有线电视和早期总线型以太网，抗干扰能力优于双绞线，但成本较高、布线较粗。',
      '光纤（光导纤维）利用光在纤芯中的全反射来传输信号，分为多模光纤和单模光纤。光纤带宽大、衰减小、抗电磁干扰、保密性好，适合长距离和高速率传输，但成本与施工要求较高。',
      '选择介质时要在距离、带宽、抗干扰、成本与安装难度之间权衡：短距离局域网多用双绞线，长距离高速骨干多用光纤，同轴电缆则在特定场景中使用。',
    ],
    points: [
      '有线介质主要包括双绞线、同轴电缆和光纤。',
      '双绞线绞合抗干扰、成本低，广泛用于局域网，距离与带宽有限。',
      '同轴电缆有屏蔽层，抗干扰较好，曾用于有线电视和总线以太网。',
      '光纤带宽大、衰减小、抗电磁干扰，适合长距离高速传输。',
      '介质选择需权衡距离、带宽、抗干扰、成本与施工难度。',
    ],
  },
  viz: 'array',
  vizData: {
    cells: [0, 1, 2],
    steps: [
      {
        text: '三种有线介质依次记 0~2：双绞线、同轴电缆、光纤。',
        cells: [0, 1, 2],
        highlight: [0, 1, 2],
      },
      {
        text: '双绞线(0)：两根铜线绞合，成本低，常用于局域网。',
        cells: [0, 1, 2],
        highlight: [0],
      },
      {
        text: '同轴电缆(1)：内导体加屏蔽层，抗干扰较好。',
        cells: [0, 1, 2],
        highlight: [1],
      },
      {
        text: '光纤(2)：以光信号传输，带宽大、衰减小、抗电磁干扰。',
        cells: [0, 1, 2],
        highlight: [2],
      },
      {
        text: '短距离局域网常用双绞线，长距离高速骨干常用光纤。',
        cells: [0, 1, 2],
        highlight: [0, 2],
      },
    ],
  },
  exercise: {
    kind: 'function',
    id: 'cn-wired-media-01',
    title: '有线传输介质归类',
    statement:
      '实现 solve(items)。items 是有线传输介质特征标识数组，请返回同长度编号数组：' +
      '0 = 双绞线，1 = 同轴电缆，2 = 光纤。' +
      '双绞线标识：twisted_pair、utp、stp、rj45、low_cost、short_distance。' +
      '同轴电缆标识：coaxial、cable_tv、shield_layer、bus_ethernet。' +
      '光纤标识：fiber、high_bandwidth、long_distance、immune_emi、light_signal。' +
      "例如 solve(['utp','fiber']) 返回 [0,2]。",
    entry: 'solve',
    starter: STARTER,
    language: 'js',
    tests: [
      { name: '双绞线与光纤', args: [['utp', 'fiber']], expected: [0, 2] },
      { name: '同轴与双绞线', args: [['coaxial', 'twisted_pair']], expected: [1, 0] },
      { name: '光纤与同轴', args: [['fiber', 'coaxial']], expected: [2, 1] },
      { name: '低成本与屏蔽层', args: [['low_cost', 'shield_layer']], expected: [0, 1] },
      { name: '长距离与短距离', args: [['long_distance', 'short_distance']], expected: [2, 0] },
      { name: '光信号与有线电视', args: [['light_signal', 'cable_tv']], expected: [2, 1] },
      { name: '抗电磁干扰与总线以太网', args: [['immune_emi', 'bus_ethernet']], expected: [2, 1] },
      { name: '三项混合', args: [['twisted_pair', 'coaxial', 'fiber']], expected: [0, 1, 2] },
      { name: 'RJ45 与高带宽', args: [['rj45', 'high_bandwidth']], expected: [0, 2] },
    ],
    hints: [
      '铜线绞合、RJ45、低成本属于双绞线，记 0。',
      '带屏蔽层、有线电视、总线以太网属于同轴电缆，记 1。',
      '光信号、高带宽、长距离、抗电磁干扰属于光纤，记 2。',
    ],
  },
  quiz: [
    {
      id: 'cn-wired-media-q1',
      stem: '局域网中最常用、由两根绝缘铜线绞合而成的传输介质是？',
      options: ['同轴电缆', '双绞线', '单模光纤', '无线电波'],
      answer: 1,
      explain: '双绞线由两根绝缘铜线绞合而成，成本低、易安装，是局域网中最常用的有线传输介质。',
      syllabusId: 'C-CN-02-08',
    },
    {
      id: 'cn-wired-media-q2',
      stem: '适合长距离、高速率骨干传输且抗电磁干扰能力强的介质是？',
      options: ['非屏蔽双绞线', '同轴电缆', '光纤', '红外线'],
      answer: 2,
      explain: '光纤以光信号传输，具有带宽大、衰减小、抗电磁干扰、保密性好等优点，适合长距离高速骨干传输。',
      syllabusId: 'C-CN-02-08',
    },
    {
      id: 'cn-wired-media-q3',
      stem: '同轴电缆相比双绞线的主要结构特点是？',
      options: [
        '只有一根裸铜线，没有绝缘层',
        '具有内导体、绝缘层和屏蔽层，抗干扰较好',
        '利用光信号传输',
        '完全没有金属导体',
      ],
      answer: 1,
      explain: '同轴电缆由内导体、绝缘层、屏蔽层和外护套构成，屏蔽层能抑制电磁干扰，因此抗干扰能力优于双绞线。',
      syllabusId: 'C-CN-02-08',
    },
  ],
};