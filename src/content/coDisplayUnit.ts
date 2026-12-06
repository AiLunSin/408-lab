import type { UnitContent } from './types';

const STARTER = `// 计算显示器的显存容量与显示带宽：
//   width           水平分辨率（像素）
//   height          垂直分辨率（像素）
//   colorDepthBits  色深（每个像素的位数）
//   refreshRateHz   刷新率（每秒刷新次数）
// 返回数组 [vramBytes, bandwidthBitsPerSecond]：
//   vramBytes = width * height * colorDepthBits / 8
//   bandwidthBitsPerSecond = width * height * colorDepthBits * refreshRateHz
function solve(width, height, colorDepthBits, refreshRateHz) {
  // TODO: 先算一帧的位数，再换算显存字节数与每秒显示带宽
  return [-1, -1];
}
`;

export const coDisplayUnit: UnitContent = {
  id: 'co-display-vram',
  title: '显示器：分辨率、刷新率与显存',
  course: '计算机组成原理',
  chapter: '输入输出系统',
  level: 'basic',
  summary:
    '显示器以像素阵列显示图像，分辨率是水平与垂直方向的像素数，色深是每个像素占用的二进制位数，刷新率是每秒重绘画面的次数。显存至少要能存放一帧图像，显示带宽则等于分辨率 × 刷新率 × 色深，反映每秒需要传送的位数。',
  syllabus: [
    {
      syllabusId: 'C-CO-07-08',
      text: 'I/O 设备：显示器（分辨率/刷新率/显存）',
    },
  ],
  explain: {
    paragraphs: [
      '显示器是最常见的人机交互输出设备。屏幕上的一幅图像由许多像素点组成，水平方向的像素数乘以垂直方向的像素数就是分辨率。例如 1920×1080 表示每行 1920 个像素、共 1080 行。',
      '每个像素可以显示不同颜色，描述一个像素颜色所需的二进制位数称为色深（颜色深度）。常见的有 8 位（256 色）、16 位（高彩色）、24 位（真彩色，RGB 各 8 位）、32 位（含透明度或按 4 字节对齐）。色深越大，可表示的颜色越丰富，占用的存储也越多。',
      '显存（VRAM）用于存放要显示的图像数据。为了不出现闪烁或撕裂，显存至少要能保存一帧完整画面，因此一帧所需的显存容量 = 水平像素数 × 垂直像素数 × 每个像素位数 ÷ 8（换算成字节）。实际显存通常还会更大，用于双缓冲等多帧存储。',
      '刷新率表示屏幕每秒重新绘制画面的次数，单位 Hz。刷新率越高，画面越稳定，但每秒需要从显存读取并传送到显示器的数据也越多。',
      '显示带宽表示每秒需要传输的位数，等于分辨率 × 刷新率 × 色深。它决定了接口（如 HDMI、DisplayPort）需要具备的传输能力。计算时注意单位：色深用位，带宽得到 bit/s；若题目要求字节/秒，再除以 8。',
    ],
    points: [
      '分辨率 = 水平像素数 × 垂直像素数，反映画面精细程度。',
      '色深是每个像素占用的位数，24 位真彩色为 RGB 各 8 位。',
      '一帧显存容量 = 分辨率 × 色深 ÷ 8（字节）。',
      '刷新率是每秒重绘次数，单位 Hz。',
      '显示带宽 = 分辨率 × 刷新率 × 色深（bit/s）。',
      '显存至少容纳一帧，实际常需多帧缓冲。',
    ],
  },
  viz: 'array',
  vizData: {
    cells: [1920, 1080, 24, 60],
    steps: [
      {
        text: '以 1920×1080、24 位真彩色、60 Hz 为例。',
        cells: [1920, 1080, 24, 60],
        highlight: [0, 1, 2, 3],
      },
      {
        text: '一帧像素总数 = 1920 × 1080 = 2,073,600。',
        cells: [2073600],
        highlight: [0],
      },
      {
        text: '显存容量 = 2,073,600 × 24 ÷ 8 = 6,220,800 字节。',
        cells: [6220800],
        highlight: [0],
      },
      {
        text: '显示带宽 = 2,073,600 × 24 × 60 = 2,985,984,000 bit/s。',
        cells: [2985984000],
        highlight: [0],
      },
      {
        text: '刷新率越高、色深越大，所需带宽越大。',
        cells: [1920, 1080, 24, 60],
        highlight: [2, 3],
      },
    ],
  },
  exercise: {
    kind: 'function',
    id: 'co-display-vram-01',
    title: '计算显存容量与显示带宽',
    statement:
      '实现 solve(width, height, colorDepthBits, refreshRateHz)，返回数组 [vramBytes, bandwidthBitsPerSecond]。' +
      'width、height 为水平与垂直分辨率（像素），colorDepthBits 为色深（位/像素），refreshRateHz 为刷新率（Hz）。' +
      'vramBytes = width × height × colorDepthBits ÷ 8（一帧所需字节数）；' +
      'bandwidthBitsPerSecond = width × height × colorDepthBits × refreshRateHz（每秒传送位数）。' +
      '例如 solve(1920, 1080, 24, 60) 返回 [6220800, 2985984000]。',
    entry: 'solve',
    starter: STARTER,
    language: 'js',
    tests: [
      { name: '1920×1080、24 位、60Hz', args: [1920, 1080, 24, 60], expected: [6220800, 2985984000] },
      { name: '1024×768、24 位、60Hz', args: [1024, 768, 24, 60], expected: [2359296, 1132462080] },
      { name: '800×600、16 位、60Hz', args: [800, 600, 16, 60], expected: [960000, 460800000] },
      { name: '640×480、8 位、60Hz', args: [640, 480, 8, 60], expected: [307200, 147456000] },
      { name: '1280×720、32 位、75Hz', args: [1280, 720, 32, 75], expected: [3686400, 2211840000] },
      { name: '1920×1080、32 位、144Hz', args: [1920, 1080, 32, 144], expected: [8294400, 9555148800] },
      { name: '3840×2160、24 位、60Hz', args: [3840, 2160, 24, 60], expected: [24883200, 11943936000] },
      { name: '2560×1440、24 位、60Hz', args: [2560, 1440, 24, 60], expected: [11059200, 5308416000] },
      { name: '800×600、32 位、60Hz', args: [800, 600, 32, 60], expected: [1920000, 921600000] },
    ],
    hints: [
      '先算总像素数 width × height，再乘色深得到一帧的位数。',
      '显存字节数要把位数除以 8；显示带宽保留为每秒位数，不要再除以 8。',
      '两个结果放在同一个数组里，顺序是 [显存字节数, 带宽 bit/s]。',
    ],
  },
  quiz: [
    {
      id: 'co-display-vram-q1',
      stem: '分辨率为 1024×768、色深为 24 位时，一帧图像至少需要多少字节显存？',
      options: ['786432', '2359296', '18874368', '1179648'],
      answer: 1,
      explain: '显存 = 1024 × 768 × 24 ÷ 8 = 2,359,296 字节。注意 24 位要除以 8 换算成字节。',
      syllabusId: 'C-CO-07-08',
    },
    {
      id: 'co-display-vram-q2',
      stem: '显示器的刷新率是指？',
      options: [
        '每个像素的二进制位数',
        '屏幕每秒重新绘制画面的次数',
        '水平方向与垂直方向的像素总数',
        '显存能够存放的帧数',
      ],
      answer: 1,
      explain: '刷新率表示屏幕每秒重绘画面的次数，单位 Hz；它越高画面越稳定，但所需显示带宽也越大。',
      syllabusId: 'C-CO-07-08',
    },
    {
      id: 'co-display-vram-q3',
      stem: '分辨率 800×600、色深 16 位、刷新率 60 Hz，显示带宽为？',
      options: ['460800000 bit/s', '57600000 bit/s', '3840000 bit/s', '480000000 bit/s'],
      answer: 0,
      explain: '带宽 = 800 × 600 × 16 × 60 = 460,800,000 bit/s；若问字节/秒则再除以 8。',
      syllabusId: 'C-CO-07-08',
    },
  ],
};