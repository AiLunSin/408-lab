import { useMemo, useState } from 'react';
import { useAnimationPlayer } from '../../viz/useAnimationPlayer';
import { buildStackFrames, DEFAULT_SCRIPT, parseOps } from './stackModel';

const CELL_H = 40;
const CELL_W = 150;
const GAP = 5;

interface Props {
  onEngage?: () => void;
}

export default function StackVisual({ onEngage }: Props) {
  const [script, setScript] = useState(DEFAULT_SCRIPT);
  const frames = useMemo(() => buildStackFrames({ script }), [script]);
  const player = useAnimationPlayer(frames);
  const { errors } = useMemo(() => parseOps(script), [script]);

  const state = player.current?.state;
  const items = state?.items ?? [];
  const cap = state?.capacity ?? 8;
  const topIndex = items.length - 1;
  const changed = state?.changedIndex ?? -1;
  const lastAction = state?.lastAction ?? null;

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

  const svgH = cap * (CELL_H + GAP) + 24;
  const svgW = 240;

  return (
    <div className="viz-area">
      <div>
        <div
          className="stack-stage"
          tabIndex={0}
          role="img"
          aria-label={player.current?.text ?? '栈可视化动画'}
          onKeyDown={onKeyDown}
        >
          <svg className="stack-frame-svg" viewBox={`0 0 ${svgW} ${svgH}`} width="100%">
            {Array.from({ length: cap }).map((_, i) => {
              const filled = i < items.length;
              const y = svgH - 12 - (i + 1) * (CELL_H + GAP);
              const x = 20;
              let cls = 'cell-rect';
              if (i === changed && lastAction === 'push') cls += ' pushed';
              else if (i === topIndex) cls += ' top';
              return (
                <g key={i}>
                  <rect className={cls} x={x} y={y} width={CELL_W} height={CELL_H} rx={6} />
                  {filled && (
                    <text className="cell-label" x={x + CELL_W / 2} y={y + CELL_H / 2 + 6}>
                      {items[i]}
                    </text>
                  )}
                  {i === topIndex && (
                    <text className="top-marker" x={x + CELL_W + 8} y={y + CELL_H / 2 + 4}>
                      ← top
                    </text>
                  )}
                </g>
              );
            })}
            <text className="axis-label" x={20} y={svgH - 1}>
              栈底
            </text>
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
          <span className="speed-row">
            速度
            <select value={player.speed} onChange={(e) => player.setSpeed(Number(e.target.value))} aria-label="播放速度">
              <option value={0.5}>0.5x</option>
              <option value={1}>1x</option>
              <option value={2}>2x</option>
              <option value={4}>4x</option>
            </select>
          </span>
          <span className="hint">
            帧 {player.index + 1}/{player.total}
          </span>
        </div>
        <p className="hint">键盘：聚焦动画区域后，Space 播放/暂停，← / → 单步，Home 重置。</p>
      </div>

      <div className="param-panel">
        <label htmlFor="stack-script">操作脚本（逗号分隔，支持 push N / pop）</label>
        <input
          id="stack-script"
          type="text"
          value={script}
          onChange={(e) => setScript(e.target.value)}
          aria-label="操作脚本"
        />
        <p className="hint">示例：push 3, push 1, pop, push 5</p>
        {errors.length > 0 && (
          <p style={{ color: 'var(--warn)', fontSize: 13 }}>{errors.join('；')}</p>
        )}
      </div>
    </div>
  );
}