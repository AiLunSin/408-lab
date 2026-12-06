import type { UnitContent } from './types';

const STARTER = `// 给定 IP 地址四段数组 ip=[a,b,c,d] 与前缀长度 prefix（0~32），返回网络地址（四段数组）。
// 网络地址 = IP 与子网掩码按位与。
function solve(ip, prefix) {
  // TODO: 第 i 段对应的掩码位 = clamp(prefix - i*8, 0, 8)
  return [0, 0, 0, 0];
}
`;

export const subnetUnit: UnitContent = {
  id: 'cn-subnet',
  title: '子网划分与网络地址',
  course: '计算机网络',
  chapter: '网络层',
  level: 'basic',
  summary:
    '子网掩码用于区分网络号与主机号。前缀 /n 表示前 n 位为网络位；网络地址 = IP 地址按位与子网掩码（主机位全 0）。',
  syllabus: [{ syllabusId: 'C-CN-04-08', text: '子网划分与子网掩码' }],
  explain: {
    paragraphs: [
      'IPv4 地址 32 位，可划分为若干段（每段 8 位）。子网掩码中“1”对应网络位，“0”对应主机位；前缀 /n 表示前 n 位为 1。',
      '网络地址 = IP 地址 AND 子网掩码，即把主机位全部置 0，得到该子网的网络号；主机地址 = 网络号之外的部分。',
      '前缀长度决定每段掩码：第 i 段（从 0 计）的掩码位数 = clamp(prefix - i*8, 0, 8)，据此算出该段掩码值再与 IP 对应段按位与。',
    ],
    points: [
      '前缀 /n：前 n 位网络位，其余主机位。',
      '网络地址 = IP AND 掩码（主机位清零）。',
      '每段掩码位数 = clamp(prefix - 8*i, 0, 8)。',
      '/24 掩码 255.255.255.0；/26 掩码 255.255.255.192。',
    ],
  },
  viz: 'wip',
  exercise: {
    kind: 'function',
    id: 'cn-subnet-01',
    title: '计算网络地址',
    statement:
      '给定 IP 地址四段数组 ip（如 [192,168,1,130]）与前缀长度 prefix（0~32），返回其所属子网的网络地址（四段数组）。网络地址由 IP 与子网掩码按位与得到。',
    entry: 'solve',
    starter: STARTER,
    language: 'js',
    tests: [
      { name: '/26', args: [[192, 168, 1, 130], 26], expected: [192, 168, 1, 128] },
      { name: '/8', args: [[10, 0, 0, 5], 8], expected: [10, 0, 0, 0] },
      { name: '/16', args: [[172, 16, 255, 1], 16], expected: [172, 16, 0, 0] },
      { name: '/24', args: [[192, 168, 1, 1], 24], expected: [192, 168, 1, 0] },
    ],
    hints: [
      '对第 i 段：bits = Math.max(0, Math.min(8, prefix - i*8))。',
      'mask = bits===0 ? 0 : (256 - 2**(8-bits))；例如 bits=2 → 192。',
      '结果第 i 段 = ip[i] & mask；按段处理后返回数组。',
    ],
  },
  quiz: [
    {
      id: 'q1',
      stem: '网络地址是如何得到的？',
      options: ['IP 与子网掩码按位或', 'IP 与子网掩码按位与', 'IP 加子网掩码', 'IP 取反'],
      answer: 1,
      explain: '网络地址 = IP AND 掩码，主机位清零。',
      syllabusId: 'C-CN-04-08',
    },
    {
      id: 'q2',
      stem: '前缀 /26 对应的子网掩码是？',
      options: ['255.255.255.0', '255.255.255.192', '255.255.255.224', '255.255.0.0'],
      answer: 1,
      explain: '/26 前 26 位为 1，最后一段高 2 位为 1 → 11000000 = 192，即 255.255.255.192。',
      syllabusId: 'C-CN-04-08',
    },
  ],
};