import type { UnitContent } from './types';

const STARTER = `// 无线传输介质归类：
//   0 = 无线电波  1 = 微波  2 = 红外
// solve(items)：items 为传输特征标识数组，返回同长度编号数组。
function solve(items) {
  // TODO: 按特征标识归入 0~2
  return items.map(() => -1);
}
`;

export const cnWirelessMediaUnit: UnitContent = {
  id: 'cn-wireless-media',
  title: '无线传输介质：无线电波、微波与红外',
  course: '计算机网络',
  chapter: '物理层',
  level: 'basic',
  summary:
    '无线传输介质无需铺设线缆，利用电磁波在空间中传播。常见的三类是：无线电波，频率较低、可全向传播、能穿透建筑物，用于广播、移动通信和无线局域网；微波，频率较高、沿直线视距传播，需抛物面天线，用于地面中继和卫星通信；红外，频率更高、短距离、不能穿透墙壁，用于遥控和近距离设备通信。无线介质是共享介质，需要配合介质访问控制才能有序使用。',
  syllabus: [
    {
      syllabusId: 'C-CN-02-09',
      text: '无线传输介质：无线电波、微波、红外',
    },
  ],
  explain: {
    paragraphs: [
      '无线传输介质利用电磁波在自由空间中传播信息，不需要铺设电缆或光纤，适合移动通信、难以布线的场所和广播场景。',
      '无线电波：频率相对较低，波长较长，可向各个方向传播（全向），能够绕过障碍物并穿透建筑物，传播距离较远。广播电台、移动通信、无线局域网（Wi-Fi）和蓝牙等都使用无线电波频段。',
      '微波：频率较高，波长较短，近似沿直线传播（视距传播），遇到障碍物会被阻挡或反射；通常使用抛物面天线进行定向传输。微波可用于地面中继链路和卫星通信，卫星通信覆盖范围广但传播时延较大。',
      '红外：频率更高，方向性强，只能在短距离内视距传输，不能穿透墙壁等不透明障碍物，因此常用于电视遥控器、近距离设备对接等场景。红外易受遮挡影响，不适合远距离或穿墙通信。',
      '无线介质与有线介质的一个重要区别是：无线信道是共享介质，多个站点共用同一频段，必须依靠介质访问控制（如 CSMA/CA）协调发送，否则会发生冲突。',
      '对比记忆：无线电波“全向、能穿墙、距离远”；微波“视距、定向、需中继或卫星”；红外“短距、视距、不能穿墙、方向性强”。',
    ],
    points: [
      '无线介质利用电磁波传播，无需布线。',
      '无线电波：全向传播、可穿透建筑物、传播距离远。',
      '微波：视距直线传播、定向天线、用于地面中继与卫星通信。',
      '红外：短距离、方向性强、不能穿透墙壁，用于遥控等。',
      '无线信道是共享介质，需要介质访问控制协调发送。',
    ],
  },
  viz: 'array',
  vizData: {
    cells: [0, 1, 2],
    steps: [
      {
        text: '三类无线介质依次记 0~2：无线电波、微波、红外。',
        cells: [0, 1, 2],
        highlight: [0, 1, 2],
      },
      {
        text: '全向传播、可穿墙、广播与移动通信用 → 无线电波，记 0。',
        cells: [0, 1, 2],
        highlight: [0],
      },
      {
        text: '视距直线传播、抛物面天线、地面中继与卫星 → 微波，记 1。',
        cells: [0, 1, 2],
        highlight: [1],
      },
      {
        text: '短距离、不能穿墙、遥控器 → 红外，记 2。',
        cells: [0, 1, 2],
        highlight: [2],
      },
    ],
  },
  exercise: {
    kind: 'function',
    id: 'cn-wireless-media-01',
    title: '无线传输介质归类',
    statement:
      '实现 solve(items)。items 是传输特征标识数组，请返回同长度编号数组：' +
      '0 = 无线电波，1 = 微波，2 = 红外。' +
      '无线电波标识：omni_directional、penetrates_walls、am_fm_broadcast、radio_wave。' +
      '微波标识：line_of_sight、parabolic_antenna、satellite_link、ground_relay。' +
      '红外标识：remote_control、short_distance、cannot_penetrate_walls、infrared。' +
      "例如 solve(['omni_directional','remote_control']) 返回 [0,2]。",
    entry: 'solve',
    starter: STARTER,
    language: 'js',
    tests: [
      { name: '全向传播与视距传播', args: [['omni_directional', 'line_of_sight']], expected: [0, 1] },
      { name: '遥控与广播', args: [['remote_control', 'am_fm_broadcast']], expected: [2, 0] },
      { name: '穿墙与卫星链路', args: [['penetrates_walls', 'satellite_link']], expected: [0, 1] },
      { name: '短距离与抛物面天线', args: [['short_distance', 'parabolic_antenna']], expected: [2, 1] },
      { name: '无线电波与红外', args: [['radio_wave', 'infrared']], expected: [0, 2] },
      { name: '地面中继与不能穿墙', args: [['ground_relay', 'cannot_penetrate_walls']], expected: [1, 2] },
      { name: '广播与地面中继', args: [['am_fm_broadcast', 'ground_relay']], expected: [0, 1] },
      {
        name: '三类混合',
        args: [['omni_directional', 'satellite_link', 'remote_control']],
        expected: [0, 1, 2],
      },
      {
        name: '反序混合',
        args: [['cannot_penetrate_walls', 'parabolic_antenna', 'penetrates_walls']],
        expected: [2, 1, 0],
      },
    ],
    hints: [
      '全向、能穿墙、广播与移动通信使用无线电波。',
      '视距、定向天线、地面中继与卫星通信用微波。',
      '遥控器、短距离、不能穿墙的是红外。',
    ],
  },
  quiz: [
    {
      id: 'cn-wireless-media-q1',
      stem: '可全向传播且能穿透建筑物的无线介质是？',
      options: ['红外', '微波', '无线电波', '光纤'],
      answer: 2,
      explain: '无线电波频率较低、波长较长，可全向传播并穿透建筑物；微波近似直线传播，红外不能穿墙。',
      syllabusId: 'C-CN-02-09',
    },
    {
      id: 'cn-wireless-media-q2',
      stem: '卫星通信主要使用哪种无线传输介质？',
      options: ['无线电波中的长波', '微波', '红外', '双绞线'],
      answer: 1,
      explain: '卫星通信使用微波频段，通过视距链路在地面站与卫星之间传输，常配合抛物面天线。',
      syllabusId: 'C-CN-02-09',
    },
    {
      id: 'cn-wireless-media-q3',
      stem: '电视遥控器通常使用的无线传输介质是？',
      options: ['红外', '微波', '无线电波中的短波', '光纤'],
      answer: 0,
      explain: '红外方向性强、短距离、不能穿墙，适合遥控器等近距离视距通信。',
      syllabusId: 'C-CN-02-09',
    },
  ],
};