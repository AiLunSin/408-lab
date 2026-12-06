import type { UnitContent } from './types';

const STARTER = `// codes：若干 HTTP 状态码。返回每个状态码对应的类别：
// 「信息」「成功」「重定向」「客户端错误」「服务器错误」；无效状态码返回「未知」。
function solve(codes) {
  // TODO: 按状态码百位数字分类
  return '错误';
}
`;

export const cnHttpProtocolUnit: UnitContent = {
  id: 'cn-http-protocol',
  title: 'WWW 与 HTTP 协议',
  course: '计算机网络',
  chapter: '应用层',
  level: 'advanced',
  summary:
    'WWW 以 URL 定位资源、HTTP 传输超文本、HTML 描述页面；HTTP 基于 TCP、默认端口 80、无状态，通过请求方法、状态码与 Cookie 等机制完成交互。',
  syllabus: [
    {
      syllabusId: 'C-CN-06-08',
      text: 'WWW 与 HTTP 协议',
    },
  ],
  explain: {
    paragraphs: [
      'WWW（World Wide Web，万维网）是一个基于超文本的大规模分布式信息系统。它使用统一资源定位符 URL 标识和定位资源，使用 HTTP 协议在浏览器与服务器之间传送资源，使用 HTML 等标记语言描述页面的结构与内容。URL 一般由协议、主机、端口、路径和查询参数等部分组成。',
      'HTTP（HyperText Transfer Protocol，超文本传输协议）是应用层协议，基于 TCP 提供可靠的字节流传输，默认端口为 80。HTTP 本身是无状态协议，服务器默认不保存客户端的请求历史；为了识别用户会话，可以使用 Cookie 与 Session 等机制。',
      'HTTP 请求报文由请求行、首部行和实体组成，请求行包含方法、URL 和版本。常见方法有 GET、POST、PUT、DELETE、HEAD 等。GET 通常用于获取资源，参数可放在 URL 中；POST 通常用于提交数据，参数放在实体中。HTTP 状态码由三位数字组成，第一位表示类别：1xx 信息，2xx 成功，3xx 重定向，4xx 客户端错误，5xx 服务器错误。',
      'HTTP/1.0 默认使用非持久连接，每个请求都要建立一次 TCP 连接；HTTP/1.1 默认使用持久连接，可以在一个 TCP 连接上发送多个请求，并支持管线化。持久连接减少了连接建立和拆除的开销。理解 HTTP 的无状态性、方法与状态码分类，是选择题和综合应用题的基础。',
    ],
    points: [
      'WWW 三要素：URL 定位资源、HTTP 传输、HTML 描述页面。',
      'HTTP 基于 TCP，默认端口 80，本身是无状态协议。',
      '请求方法：GET、POST、PUT、DELETE、HEAD 等。',
      '状态码分类：1xx 信息、2xx 成功、3xx 重定向、4xx 客户端错误、5xx 服务器错误。',
      'HTTP/1.0 非持久连接，HTTP/1.1 默认持久连接并支持管线化。',
      'Cookie 与 Session 用于弥补 HTTP 的无状态性。',
    ],
  },
  viz: 'array',
  vizData: {
    cells: [200, 301, 404, 500],
    steps: [
      {
        text: '四个典型 HTTP 状态码：200、301、404、500。',
        cells: [200, 301, 404, 500],
        highlight: [0, 1, 2, 3],
      },
      {
        text: '200 OK：请求成功，属于 2xx 成功类。',
        cells: [200, 301, 404, 500],
        highlight: [0],
      },
      {
        text: '301 Moved Permanently：永久重定向，属于 3xx 重定向类。',
        cells: [200, 301, 404, 500],
        highlight: [1],
      },
      {
        text: '404 Not Found：资源不存在，属于 4xx 客户端错误类。',
        cells: [200, 301, 404, 500],
        highlight: [2],
      },
      {
        text: '500 Internal Server Error：服务器内部错误，属于 5xx 服务器错误类。',
        cells: [200, 301, 404, 500],
        highlight: [3],
      },
    ],
  },
  exercise: {
    kind: 'function',
    id: 'cn-http-protocol-01',
    title: '分类 HTTP 状态码',
    statement:
      '实现 solve(codes)。codes 是若干 HTTP 状态码组成的数组，返回与输入等长的数组，给出每个状态码所属的类别：100 到 199 为「信息」，200 到 299 为「成功」，300 到 399 为「重定向」，400 到 499 为「客户端错误」，500 到 599 为「服务器错误」；不在 100 到 599 范围内的返回「未知」。',
    entry: 'solve',
    starter: STARTER,
    language: 'js',
    tests: [
      {
        name: '200、301、404、500',
        args: [[200, 301, 404, 500]],
        expected: ['成功', '重定向', '客户端错误', '服务器错误'],
      },
      {
        name: '100、101、204、304',
        args: [[100, 101, 204, 304]],
        expected: ['信息', '信息', '成功', '重定向'],
      },
      {
        name: '403、502、201',
        args: [[403, 502, 201]],
        expected: ['客户端错误', '服务器错误', '成功'],
      },
      {
        name: '空数组',
        args: [[]],
        expected: [],
      },
      {
        name: '各类边界值',
        args: [[199, 299, 399, 499, 599]],
        expected: ['信息', '成功', '重定向', '客户端错误', '服务器错误'],
      },
      {
        name: '非法状态码',
        args: [[600, 99, 0]],
        expected: ['未知', '未知', '未知'],
      },
      {
        name: '重复状态码',
        args: [[404, 404, 200]],
        expected: ['客户端错误', '客户端错误', '成功'],
      },
      {
        name: '乱序状态码',
        args: [[500, 301, 100]],
        expected: ['服务器错误', '重定向', '信息'],
      },
    ],
    hints: [
      '按状态码的百位数字分组：1、2、3、4、5 分别对应五类。',
      '用区间判断，注意 199、299、399、499、599 这些边界值。',
      '不在 100 到 599 范围内的状态码统一返回「未知」。',
    ],
  },
  quiz: [
    {
      id: 'cn-http-protocol-q1',
      stem: 'HTTP 协议默认使用的传输层协议和端口是？',
      options: ['UDP，53', 'TCP，80', 'TCP，443', 'UDP，67'],
      answer: 1,
      explain: 'HTTP 基于 TCP 提供可靠的字节流传输，默认端口是 80；HTTPS 默认端口为 443。',
      syllabusId: 'C-CN-06-08',
    },
    {
      id: 'cn-http-protocol-q2',
      stem: 'HTTP 状态码 404 属于哪一类？',
      options: ['信息', '成功', '重定向', '客户端错误'],
      answer: 3,
      explain: '4xx 表示客户端错误，404 Not Found 表示请求的资源不存在。',
      syllabusId: 'C-CN-06-08',
    },
    {
      id: 'cn-http-protocol-q3',
      stem: '下列关于 HTTP 的说法，正确的是？',
      options: [
        'HTTP 是有状态协议，服务器自动保存所有请求历史',
        'HTTP/1.0 默认持久连接',
        'HTTP 本身是无状态协议，可用 Cookie 维持会话状态',
        'HTTP 状态码 500 表示客户端请求有语法错误',
      ],
      answer: 2,
      explain: 'HTTP 本身无状态，Cookie/Session 用于维持会话；HTTP/1.0 默认非持久连接；500 表示服务器内部错误。',
      syllabusId: 'C-CN-06-08',
    },
  ],
};