// 本地进度存储（design 2.8，DEC-004：首期匿名本地进度）
// 使用 localStorage 持久化；模块级状态 + 订阅通知；损坏时安全回退，不炸页面。

export type LayerId = 'explain' | 'visual' | 'practice' | 'quiz';

export interface UnitProgress {
  completedLayers: LayerId[];
  exercisePassed: boolean;
  quizScore?: number;
  quizTotal?: number;
  updatedAt: number;
}

export interface ProgressState {
  schemaVersion: number;
  units: Record<string, UnitProgress>;
}

const STORAGE_KEY = 'cs408lab.progress.v1';
const SCHEMA_VERSION = 1;

function emptyState(): ProgressState {
  return { schemaVersion: SCHEMA_VERSION, units: {} };
}

function load(): ProgressState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return emptyState();
    const parsed = JSON.parse(raw) as ProgressState;
    if (!parsed || typeof parsed !== 'object' || !parsed.units) return emptyState();
    return { schemaVersion: SCHEMA_VERSION, units: parsed.units };
  } catch {
    // 损坏：备份后重建，避免整页崩溃
    try {
      const raw = localStorage.getItem(STORAGE_KEY);
      if (raw) localStorage.setItem(`${STORAGE_KEY}.corrupt`, raw);
    } catch {
      /* ignore */
    }
    return emptyState();
  }
}

let state: ProgressState = load();
const listeners = new Set<() => void>();

function persist() {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    /* 存储不可用（隐私模式等）时静默降级为内存态 */
  }
}

function emit() {
  persist();
  listeners.forEach((l) => l());
}

export function subscribe(listener: () => void): () => void {
  listeners.add(listener);
  return () => listeners.delete(listener);
}

export function getSnapshot(): ProgressState {
  return state;
}

export function getUnit(unitId: string): UnitProgress | undefined {
  return state.units[unitId];
}

function patchUnit(unitId: string, patch: Partial<UnitProgress>): void {
  const prev = state.units[unitId] ?? {
    completedLayers: [],
    exercisePassed: false,
    updatedAt: 0,
  };
  const next: UnitProgress = {
    ...prev,
    ...patch,
    updatedAt: Date.now(),
  };
  state = { ...state, units: { ...state.units, [unitId]: next } };
  emit();
}

export function markLayerDone(unitId: string, layerId: LayerId): void {
  const prev = state.units[unitId];
  const completed = prev?.completedLayers ?? [];
  if (completed.includes(layerId)) return;
  patchUnit(unitId, { completedLayers: [...completed, layerId] });
}

export function setExercisePassed(unitId: string, passed: boolean): void {
  patchUnit(unitId, { exercisePassed: passed });
}

export function setQuizScore(unitId: string, score: number, total: number): void {
  patchUnit(unitId, { quizScore: score, quizTotal: total });
}

export function resetUnit(unitId: string): void {
  const nextUnits = { ...state.units };
  delete nextUnits[unitId];
  state = { ...state, units: nextUnits };
  emit();
}