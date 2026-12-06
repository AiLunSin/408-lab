import { useCallback, useEffect, useMemo, useState } from 'react';
import type { Frame } from './frame';

const MIN_SPEED = 0.25;
const MAX_SPEED = 4;

export interface AnimationPlayer<T> {
  index: number;
  playing: boolean;
  speed: number;
  total: number;
  current: Frame<T> | undefined;
  play: () => void;
  pause: () => void;
  toggle: () => void;
  stepForward: () => void;
  stepBack: () => void;
  reset: () => void;
  seek: (i: number) => void;
  setSpeed: (s: number) => void;
}

/**
 * 播放内核（design 2.6.2）：帧推进、速度、单步、重置。
 * 不画图、不懂领域。采用递归 setTimeout 按“当前帧 duration / speed”推进，
 * 天然支持不等长帧与到末帧自动暂停；后续可平滑替换为 requestAnimationFrame 版。
 */
export function useAnimationPlayer<T>(frames: readonly Frame<T>[]): AnimationPlayer<T> {
  const total = frames.length;
  const [index, setIndex] = useState(0);
  const [playing, setPlaying] = useState(false);
  const [speed, setSpeedState] = useState(1);

  // 帧序列变化（参数联动重算）→ 回到首帧并暂停，避免“参数变了动画还在跑旧场景”
  useEffect(() => {
    setIndex(0);
    setPlaying(false);
  }, [frames]);

  // 到末帧自动停止
  useEffect(() => {
    if (playing && index >= total - 1) setPlaying(false);
  }, [playing, index, total]);

  // 定时推进
  useEffect(() => {
    if (!playing || total <= 1 || index >= total - 1) return;
    const dur = Math.max(30, frames[index].durationMs / speed);
    const id = window.setTimeout(() => {
      setIndex((i) => Math.min(i + 1, total - 1));
    }, dur);
    return () => window.clearTimeout(id);
  }, [playing, index, speed, frames, total]);

  const clamp = (i: number) => Math.max(0, Math.min(i, total - 1));

  const play = useCallback(() => {
    setIndex((i) => (i >= total - 1 ? 0 : i));
    setPlaying(true);
  }, [total]);
  const pause = useCallback(() => setPlaying(false), []);
  const toggle = useCallback(() => {
    setPlaying((p) => {
      if (!p && total > 1 && index >= total - 1) setIndex(0);
      return !p;
    });
  }, [index, total]);
  const stepForward = useCallback(() => {
    setPlaying(false);
    setIndex((i) => clamp(i + 1));
  }, [total]);
  const stepBack = useCallback(() => {
    setPlaying(false);
    setIndex((i) => clamp(i - 1));
  }, []);
  const reset = useCallback(() => {
    setPlaying(false);
    setIndex(0);
  }, []);
  const seek = useCallback((i: number) => {
    setPlaying(false);
    setIndex(clamp(i));
  }, [total]);
  const setSpeed = useCallback((s: number) => {
    setSpeedState(Math.max(MIN_SPEED, Math.min(MAX_SPEED, s)));
  }, []);

  const current = useMemo(() => frames[index], [frames, index]);

  return {
    index,
    playing,
    speed,
    total,
    current,
    play,
    pause,
    toggle,
    stepForward,
    stepBack,
    reset,
    seek,
    setSpeed,
  };
}