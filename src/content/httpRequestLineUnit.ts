import type { UnitContent } from './types';

const STARTER = `// 解析 HTTP 请求报文的首行（请求行）。
// 合法请求行形如：GET /index.html HTTP/1.1
// 返回 [method, target, version]；若首行不是合法请求行，返回 []。
// 规则：只看第一行；方法必须由大写字母组成；target 必须以 / 开头；
// 版本只能是 HTTP/1.0 或 HTTP/1.1；多空格按一个分隔符处理。
function solve(raw) {
  // TODO: 取出第一行，按空白拆分并校验方法、target、版本
  return [];
}
`;

export const httpRequestLineUnit: UnitContent = {
  id: 'cn-http-request-line',
  title: 'HTTP 报文格式与请求行解析',
  course: '计算机网络',
  chapter: '应用层',
  level: 'advanced',
  summary:
    'HTTP 报文分为请求报文与响应报文，首行分别是请求行与状态行。请求行由方法、目标资源、HTTP 版本三段组成，例如 GET /index.html HTTP/1.1；其后是首部行、空行与报文主体。HTTP/1.1 默认使用持久连接。',
  syllabus: [
    {
      syllabusId: 'C-CN-06-09',
      text: 'HTTP 报文格式、方法、状态码与持久连接',
    },
  ],
  explain: {
    paragraphs: [
      'HTTP 报文是面向文本的，由首行、首部行、空行和可选的主体组成。请求报文的首行是请求行，格式为“方法 SP 请求目标 SP HTTP版本 CRLF”。方法常见的有 GET、POST、HEAD、PUT、DELETE 等；请求目标通常是路径加可选查询串，例如 /login?user=1；版本通常是 HTTP/1.0 或 HTTP/1.1。',
      '响应报文的首行是状态行，格式为“HTTP版本 SP 状态码 SP 短语 CRLF”，例如 HTTP/1.1 200 OK。状态码是三位数字：1xx 表示信息，2xx 成功（200 OK），3xx 重定向（301 永久移动），4xx 客户端错误（404 未找到），5xx 服务器错误（500 内部错误）。解析时必须区分请求行与状态行，不能把状态行当成请求行。',
      '首部行采用“字段名: 值”的形式，例如 Host、User-Agent、Content-Length、Connection。Host 在 HTTP/1.1 中是必需的首部，用于虚拟主机；Connection: close 表示关闭持久连接，Connection: keep-alive 表示保持连接。首部结束后是一个空行，空行之后才是报文主体。',
      'HTTP/1.0 默认使用非持久连接，每个请求都要新建 TCP 连接；HTTP/1.1 默认使用持久连接，多个请求可以复用同一条 TCP 连接，并通过流水线减少等待。持久连接降低了连接建立与慢启动的开销，但也带来了队头阻塞等问题，后续 HTTP/2 通过多路复用改进。',
      '本题只解析请求行，训练对“三段式结构、大小写、空白分隔、合法版本”的严格判断。工程中解析 HTTP 还要处理 CRLF、百分号编码、超长首部与安全校验；考试中则常考方法语义、状态码含义、持久连接与 Cookie 等首部的作用。',
    ],
    points: [
      '请求行：方法、请求目标、HTTP 版本，三段以空格分隔。',
      '响应首行是状态行：版本、三位状态码、短语。',
      '首部行之后必须有一个空行，空行后才是主体。',
      'HTTP/1.1 默认持久连接，HTTP/1.0 默认非持久。',
      '状态码按 2xx/3xx/4xx/5xx 分类，404 与 500 含义不同。',
    ],
  },
  viz: 'array',
  vizData: {
    cells: [1, 2, 3, 4, 5],
    steps: [
      { text: '请求报文首行：GET /index.html HTTP/1.1。', cells: [1, 2, 3, 4, 5], highlight: [0, 1, 2] },
      { text: '按空白拆成三段：方法 GET、目标 /index.html、版本 HTTP/1.1。', cells: [1, 2, 3, 4, 5], highlight: [0, 1, 2] },
      { text: '首部行示例：Host: example.com，之后是一个空行。', cells: [1, 2, 3, 4, 5], highlight: [3] },
      { text: '空行之后是可选的主体，GET 请求通常没有主体。', cells: [1, 2, 3, 4, 5], highlight: [4] },
      { text: '响应首行则是状态行：HTTP/1.1 200 OK。', cells: [1, 2, 3, 4, 5], highlight: [0, 1, 2] },
    ],
  },
  exercise: {
    kind: 'function',
    id: 'cn-http-request-line-01',
    title: '解析 HTTP 请求行',
    statement:
      "实现 solve(raw)：raw 是一段 HTTP 请求报文文本。取第一行并去掉首尾空白，按一个或多个空白拆成三段。若恰好三段，且方法只含大写字母、target 以 / 开头、版本是 HTTP/1.0 或 HTTP/1.1，则返回 [method, target, version]；否则返回 []。",
    entry: 'solve',
    starter: STARTER,
    language: 'js',
    tests: [
      {
        name: '带首部的 GET 请求',
        args: ['GET /index.html HTTP/1.1\r\nHost: example.com\r\n\r\n'],
        expected: ['GET', '/index.html', 'HTTP/1.1'],
      },
      { name: '带查询串的 POST', args: ['POST /login?user=1 HTTP/1.0\n'], expected: ['POST', '/login?user=1', 'HTTP/1.0'] },
      { name: '多空格', args: ['  GET   /a  HTTP/1.1  '], expected: ['GET', '/a', 'HTTP/1.1'] },
      { name: 'HEAD 请求', args: ['HEAD / HTTP/1.1'], expected: ['HEAD', '/', 'HTTP/1.1'] },
      { name: 'DELETE 请求', args: ['DELETE /item/7 HTTP/1.1'], expected: ['DELETE', '/item/7', 'HTTP/1.1'] },
      { name: '空报文', args: [''], expected: [] },
      { name: '缺少版本', args: ['GET /only-two'], expected: [] },
      { name: '状态行不是请求行', args: ['HTTP/1.1 200 OK'], expected: [] },
      { name: '方法必须大写', args: ['get /a HTTP/1.1'], expected: [] },
      { name: '版本非法', args: ['GET /a HTTP/2.0'], expected: [] },
    ],
    hints: [
      "用 String(raw).split(/\\r?\\n/)[0] 取第一行，再 trim。",
      '用 first.split(/\\s+/) 按一个或多个空白拆分。',
      '方法用 /^[A-Z]+$/ 校验，版本用 /^HTTP\\/1\\.[01]$/ 校验。',
      'target 必须以 / 开头；任何一项不满足都返回空数组。',
    ],
  },
  quiz: [
    {
      id: 'q1',
      stem: 'HTTP 请求报文的首行通常由哪三部分组成？',
      options: ['方法、请求目标、HTTP 版本', '版本、状态码、短语', '首部名、冒号、首部值', '方法、状态码、主体'],
      answer: 0,
      explain: '请求行格式为“方法 请求目标 HTTP版本”，响应报文首行才是“版本 状态码 短语”。',
      syllabusId: 'C-CN-06-09',
    },
    {
      id: 'q2',
      stem: 'HTTP 状态码 404 与 500 分别表示？',
      options: ['服务器错误、客户端错误', '未找到资源、服务器内部错误', '重定向、成功', '未授权、禁止访问'],
      answer: 1,
      explain: '404 Not Found 表示请求的资源不存在，属于 4xx 客户端错误；500 Internal Server Error 表示服务器内部错误，属于 5xx。',
      syllabusId: 'C-CN-06-09',
    },
    {
      id: 'q3',
      stem: '关于 HTTP 持久连接，下列说法正确的是？',
      options: ['HTTP/1.0 默认持久连接', 'HTTP/1.1 默认持久连接', '持久连接禁止复用 TCP 连接', 'Connection: close 表示保持连接'],
      answer: 1,
      explain: 'HTTP/1.1 默认使用持久连接，可复用同一条 TCP 连接；Connection: close 表示请求关闭连接。',
      syllabusId: 'C-CN-06-09',
    },
  ],
};