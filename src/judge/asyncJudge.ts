import type { JudgeResult } from './browserJudge';

/**
 * 在 Web Worker 中执行判题，带超时保护：超时或异常都会 terminate worker 并返回安全结果，
 * 避免学习者代码中的死循环阻塞主线程。
 */
export function runJudge(
  kind: 'stack' | 'function',
  code: string,
  tests: unknown,
  timeoutMs = 3000,
): Promise<JudgeResult> {
  return new Promise<JudgeResult>((resolve) => {
    let done = false;
    let worker: Worker;
    try {
      worker = new Worker(new URL('./judge.worker.ts', import.meta.url), { type: 'module' });
    } catch (err) {
      resolve({ status: 'runtime_error', message: `无法启动判题线程：${String(err)}`, cases: [] });
      return;
    }

    const finish = (r: JudgeResult) => {
      if (done) return;
      done = true;
      window.clearTimeout(timer);
      worker.terminate();
      resolve(r);
    };

    const timer = window.setTimeout(() => {
      finish({
        status: 'runtime_error',
        message: `判题超时（超过 ${timeoutMs}ms，疑似死循环），已终止。请检查循环是否有正确的终止条件。`,
        cases: [],
      });
    }, timeoutMs);

    worker.onmessage = (e: MessageEvent<JudgeResult>) => finish(e.data);
    worker.onerror = (e) => {
      finish({ status: 'runtime_error', message: `判题线程错误：${e.message || 'unknown'}`, cases: [] });
    };
    worker.postMessage({ kind, code, tests });
  });
}