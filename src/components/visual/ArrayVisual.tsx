import { useMemo } from 'react';
import { useAnimationPlayer } from '../../viz/useAnimationPlayer';
import type { Frame } from '../../viz/frame';
import type { ArrayVizData } from '../../content/types';

interface ArrayState {
  cells: number[];
  highlight: number[];
}

interface Props {
  data: ArrayVizData;
  onEngage?: () => void;
}

/** 通用数组 / 队列可视化：按步骤展示格子内容与高亮下标（复用栈的样式与播放内核）。 */
export default function ArrayVisual({ data, onEngage }: Props) {
  const frames = useMemo<Frame<ArrayState>[]>(
    () =>
      data.steps.map((s, i) => ({
        index: i,
        state: { cells: s.cells, highlight: s.highlight },
        text: s.text,
        durationMs: 720,
      })),
    [data],
  );
  const player = useAnimationPlayer(frames);
  const state = player.current?.state;
  const cells = state?.cells ?? data.cells;
  const hl = new Set(state?.highlight ?? []);
  const engage = () => onEngage?.();

  const onKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === ' ' || e.key === 'Spacebar') {
      e.preventDefault();
      engage();
      player.toggle();
    } else if (e.key === 'ArrowRight') {
      e.preventDefault();
      engage();
      player.stepForward();
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      engage();
      player.stepBack();
    } else if (e.key === 'Home' || e.key === 'r' || e.key === 'R') {
      e.preventDefault();
      engage();
      player.reset();
    }
  };

  const cellW = 44;
  const gap = 10;
  const width = Math.max(160, cells.length * (cellW + gap) + 20);

  return (
    <div>
      <div
        className="stack-stage"
        tabIndex={0}
        role="img"
        aria-label={player.current?.text ?? '数组可视化'}
        onKeyDown={onKeyDown}
      >
        <svg viewBox={`0 0 ${width} 96`} width="100%" className="stack-frame-svg">
          {cells.map((v, i) => {
            const x = 10 + i * (cellW + gap);
            const on = hl.has(i);
            return (
              <g key={i}>
                <rect className={`cell-rect${on ? ' top' : ''}`} x={x} y={20} width={cellW} height={44} rx={6} />
                <text className="cell-label" x={x + cellW / 2} y={49}>
                  {v}
                </text>
                <text className="axis-label" x={x + cellW / 2} y={82} textAnchor="middle">
                  {i}
                </text>
              </g>
            );
          })}
          {cells.length === 0 && (
            <text className="fc-front" x={width / 2} y={48} textAnchor="middle" fontSize={13}>
              （空）
            </text>
          )}
        </svg>
      </div>

      <div className="status-line" aria-live="polite">
        {player.current?.text}
      </div>

      <div className="controls">
        <button type="button" className="btn" onClick={() => { engage(); player.stepBack(); }}>
          ← 上一步
        </button>
        <button type="button" className="btn primary" onClick={() => { engage(); player.toggle(); }}>
          {player.playing ? '暂停' : '播放'}
        </button>
        <button type="button" className="btn" onClick={() => { engage(); player.stepForward(); }}>
          下一步 →
        </button>
        <button type="button" className="btn" onClick={() => { engage(); player.reset(); }}>
          重置
        </button>
        <span className="hint">
          帧 {player.index + 1}/{player.total}
        </span>
      </div>
      <p className="hint">键盘：聚焦动画后 Space 播放/暂停，← / → 单步，Home 重置。</p>
    </div>
  );
}