// 浏览器内 JS 判题（原型：对应 design 2.7 / FR-CODE，本地/静态 Demo 路径）。
// 说明：本原型以 new Function 在页面内执行学习者代码，适合教学演示；
// 生产环境将替换为 Worker / 守护进程 / Docker 沙箱（见 tasks T-047/T-051），此处不做资源隔离。

export type JudgeStatus = 'passed' | 'wrong_answer' | 'compile_error' | 'runtime_error';

export interface StackOpStep {
  op: 'push' | 'pop' | 'size' | 'peek';
  value?: number;
}

export interface StackTestCase {
  name: string;
  ops: StackOpStep[];
  expected: unknown[];
}

/** 通用函数式判题用例：调用 solve(...args) 并与 expected 比较 */
export interface FunctionTestCase {
  name: string;
  args: unknown[];
  expected: unknown;
}

export interface CaseResult {
  name: string;
  passed: boolean;
  expected: unknown[];
  actual?: unknown[];
  error?: string;
}

export interface JudgeResult {
  status: JudgeStatus;
  message: string;
  cases: CaseResult[];
}

const UNDEF = '__CS408_UNDEF__';

function norm(v: unknown): unknown {
  return v === undefined ? UNDEF : v;
}

function sameArray(a: unknown[], b: unknown[]): boolean {
  if (a.length !== b.length) return false;
  for (let i = 0; i < a.length; i += 1) {
    if (JSON.stringify(norm(a[i])) !== JSON.stringify(norm(b[i]))) return false;
  }
  return true;
}

function sameValue(a: unknown, b: unknown): boolean {
  return JSON.stringify(norm(a)) === JSON.stringify(norm(b));
}

interface StackLike {
  push: (v: number) => unknown;
  pop: () => unknown;
  size: () => unknown;
  peek?: () => unknown;
}

export function judgeStack(code: string, tests: StackTestCase[]): JudgeResult {
  let factory: unknown;
  try {
    // 将用户代码作为函数体执行，取回其定义的 createStack
    // eslint-disable-next-line no-new-func
    factory = new Function(
      '"use strict";\n' +
        code +
        '\n; return typeof createStack === "function" ? createStack : undefined;',
    )();
  } catch (e) {
    const msg = e instanceof Error ? e.message : String(e);
    return { status: 'compile_error', message: `代码无法解析：${msg}`, cases: [] };
  }

  if (typeof factory !== 'function') {
    return {
      status: 'compile_error',
      message: '未找到 createStack 函数。请按题面导出一个名为 createStack 的函数。',
      cases: [],
    };
  }

  const cases: CaseResult[] = [];
  let lastRuntimeError: string | null = null;

  for (const tc of tests) {
    try {
      const stack = (factory as () => StackLike)();
      if (
        !stack ||
        typeof stack.push !== 'function' ||
        typeof stack.pop !== 'function' ||
        typeof stack.size !== 'function'
      ) {
        throw new Error('createStack 返回的对象必须包含 push / pop / size 方法');
      }
      const actual: unknown[] = [];
      for (const step of tc.ops) {
        if (step.op === 'push') {
          stack.push(step.value as number);
          actual.push(stack.size());
        } else if (step.op === 'pop') {
          actual.push(stack.pop());
        } else if (step.op === 'size') {
          actual.push(stack.size());
        } else if (step.op === 'peek') {
          if (typeof stack.peek !== 'function') throw new Error('缺少 peek 方法');
          actual.push(stack.peek());
        }
      }
      cases.push({ name: tc.name, passed: sameArray(actual, tc.expected), expected: tc.expected, actual });
    } catch (e) {
      const msg = e instanceof Error ? e.message : String(e);
      lastRuntimeError = msg;
      cases.push({ name: tc.name, passed: false, expected: tc.expected, error: msg });
    }
  }

  if (lastRuntimeError && cases.every((c) => !c.passed)) {
    return { status: 'runtime_error', message: `运行时错误：${lastRuntimeError}`, cases };
  }

  const allPassed = cases.every((c) => c.passed);
  return {
    status: allPassed ? 'passed' : 'wrong_answer',
    message: allPassed ? '全部用例通过 🎉' : '存在未通过的用例，请对照“输入/期望/实际”排查。',
    cases,
  };
}

/** 通用函数式判题：用户实现 solve(...args)，返回结果与 expected 比较 */
export function judgeFunction(code: string, tests: FunctionTestCase[]): JudgeResult {
  let fn: unknown;
  try {
    // eslint-disable-next-line no-new-func
    fn = new Function('"use strict";\n' + code + '\n; return typeof solve === "function" ? solve : undefined;')();
  } catch (e) {
    const msg = e instanceof Error ? e.message : String(e);
    return { status: 'compile_error', message: `代码无法解析：${msg}`, cases: [] };
  }
  if (typeof fn !== 'function') {
    return { status: 'compile_error', message: '未找到 solve 函数。请按题面实现 solve。', cases: [] };
  }

  const cases: CaseResult[] = [];
  let lastRuntimeError: string | null = null;
  for (const tc of tests) {
    try {
      const actual = (fn as (...a: unknown[]) => unknown)(...tc.args);
      cases.push({
        name: tc.name,
        passed: sameValue(actual, tc.expected),
        expected: [tc.expected],
        actual: [actual],
      });
    } catch (e) {
      const msg = e instanceof Error ? e.message : String(e);
      lastRuntimeError = msg;
      cases.push({ name: tc.name, passed: false, expected: [tc.expected], error: msg });
    }
  }

  if (lastRuntimeError && cases.every((c) => !c.passed)) {
    return { status: 'runtime_error', message: `运行时错误：${lastRuntimeError}`, cases };
  }
  const allPassed = cases.every((c) => c.passed);
  return {
    status: allPassed ? 'passed' : 'wrong_answer',
    message: allPassed ? '全部用例通过 🎉' : '存在未通过的用例，请对照“输入/期望/实际”排查。',
    cases,
  };
}