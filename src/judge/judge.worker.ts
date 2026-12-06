// 判题 Web Worker：在独立线程执行学习者代码，主线程可用 terminate() 超时终止，避免死循环卡死页面。
import {
  judgeStack,
  judgeFunction,
  type JudgeResult,
  type StackTestCase,
  type FunctionTestCase,
} from './browserJudge';

interface JudgeRequest {
  kind: 'stack' | 'function';
  code: string;
  tests: unknown;
}

const ctx = self as unknown as {
  onmessage: ((e: MessageEvent<JudgeRequest>) => void) | null;
  postMessage: (m: unknown) => void;
};

ctx.onmessage = (e: MessageEvent<JudgeRequest>) => {
  const { kind, code, tests } = e.data;
  let result: JudgeResult;
  try {
    if (kind === 'stack') result = judgeStack(code, tests as StackTestCase[]);
    else result = judgeFunction(code, tests as FunctionTestCase[]);
  } catch (err) {
    result = { status: 'runtime_error', message: `判题执行异常：${String(err)}`, cases: [] };
  }
  ctx.postMessage(result);
};