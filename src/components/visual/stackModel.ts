import type { Frame } from '../../viz/frame';

export interface StackState {
  readonly items: number[];
  readonly lastAction: 'push' | 'pop' | null;
  /** 本次变化所对应的 items 下标（push 高亮用），-1 表示无 */
  readonly changedIndex: number;
  readonly capacity: number;
}

export interface StackParams {
  readonly script: string;
}

export const DEFAULT_SCRIPT = 'push 3, push 1, push 4, pop, push 5, pop';
export const STACK_CAPACITY = 8;

type Op = { kind: 'push'; value: number } | { kind: 'pop' };

export interface ParsedOps {
  readonly ops: Op[];
  readonly errors: string[];
}

/** 解析“操作脚本”：逗号分隔，支持 `push N` 与 `pop`。非法项收集为错误而不抛异常。 */
export function parseOps(script: string): ParsedOps {
  const ops: Op[] = [];
  const errors: string[] = [];
  for (const raw of script.split(',')) {
    const token = raw.trim();
    if (!token) continue;
    if (token === 'pop') {
      ops.push({ kind: 'pop' });
      continue;
    }
    const m = /^push\s+(-?\d+)$/.exec(token);
    if (m) {
      ops.push({ kind: 'push', value: Number(m[1]) });
    } else {
      errors.push(`无法识别的操作「${token}」`);
    }
  }
  return { ops, errors };
}

/** 纯函数：参数 → 有限帧序列（design 2.6.2 的确定性要求）。 */
export function buildStackFrames(params: StackParams): Frame<StackState>[] {
  const { ops } = parseOps(params.script);
  const frames: Frame<StackState>[] = [];
  let items: number[] = [];

  frames.push({
    index: 0,
    state: { items: [], lastAction: null, changedIndex: -1, capacity: STACK_CAPACITY },
    text: '初始状态：栈为空。栈是一种后进先出（LIFO）的线性表，只能在栈顶进行插入和删除。',
    durationMs: 800,
  });

  for (const op of ops) {
    if (op.kind === 'push') {
      if (items.length >= STACK_CAPACITY) {
        frames.push({
          index: frames.length,
          state: { items: [...items], lastAction: null, changedIndex: -1, capacity: STACK_CAPACITY },
          text: `push(${op.value})：栈已满（容量 ${STACK_CAPACITY}），发生栈溢出（overflow），本次入栈被忽略。`,
          durationMs: 650,
        });
        continue;
      }
      items = [...items, op.value];
      frames.push({
        index: frames.length,
        state: { items: [...items], lastAction: 'push', changedIndex: items.length - 1, capacity: STACK_CAPACITY },
        text: `push(${op.value})：元素 ${op.value} 入栈，当前栈顶为 ${op.value}，栈大小变为 ${items.length}。`,
        durationMs: 600,
      });
    } else {
      if (items.length === 0) {
        frames.push({
          index: frames.length,
          state: { items: [], lastAction: null, changedIndex: -1, capacity: STACK_CAPACITY },
          text: 'pop()：栈为空，无法出栈，发生栈下溢（underflow）。',
          durationMs: 650,
        });
        continue;
      }
      const top = items[items.length - 1];
      items = items.slice(0, -1);
      frames.push({
        index: frames.length,
        state: { items: [...items], lastAction: 'pop', changedIndex: -1, capacity: STACK_CAPACITY },
        text: `pop()：栈顶元素 ${top} 出栈，剩余栈大小 ${items.length}。`,
        durationMs: 600,
      });
    }
  }
  return frames;
}