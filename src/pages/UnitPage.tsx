import { useEffect, useMemo, useState, useSyncExternalStore } from 'react';
import Icon from '../components/ui/Icon';
import StackVisual from '../components/visual/StackVisual';
import ArrayVisual from '../components/visual/ArrayVisual';
import CodeEditor from '../components/editor/CodeEditor';
import { findUnit, UNITS } from '../content/units.registry';
import type { JudgeResult } from '../judge/browserJudge';
import { runJudge } from '../judge/asyncJudge';
import {
  subscribe,
  getSnapshot,
  markLayerDone,
  setExercisePassed,
  setQuizScore,
  resetUnit,
  type LayerId,
} from '../progress/store';

const LAYERS: { id: LayerId; label: string }[] = [
  { id: 'explain', label: '讲解' },
  { id: 'visual', label: '可视化' },
  { id: 'practice', label: '代码实践' },
  { id: 'quiz', label: '考点自测' },
];

function fmt(v: unknown): string {
  return v === undefined ? 'undefined' : JSON.stringify(v);
}

export default function UnitPage({ unitId }: { unitId: string }) {
  const meta = findUnit(unitId) ?? UNITS[0];
  const unit = meta.unit;

  const [active, setActive] = useState<LayerId>('explain');
  const snapshot = useSyncExternalStore(subscribe, getSnapshot);
  const prog = snapshot.units[unit.id];
  const completed = prog?.completedLayers ?? [];
  const doneCount = LAYERS.filter((l) => completed.includes(l.id)).length;
  const pct = Math.round((doneCount / LAYERS.length) * 100);

  const [code, setCode] = useState(unit.exercise.kind === 'wip' ? '' : unit.exercise.starter);
  const [result, setResult] = useState<JudgeResult | null>(null);
  const [judging, setJudging] = useState(false);
  const [answers, setAnswers] = useState<Record<string, number>>({});
  const [submitted, setSubmitted] = useState(false);
  const score = useMemo(
    () => unit.quiz.reduce((s, q) => s + (answers[q.id] === q.answer ? 1 : 0), 0),
    [answers, unit],
  );

  useEffect(() => {
    setCode(unit.exercise.kind === 'wip' ? '' : unit.exercise.starter);
    setResult(null);
    setJudging(false);
    setAnswers({});
    setSubmitted(false);
    setActive('explain');
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [unit.id]);

  const handleRun = async () => {
    const ex = unit.exercise;
    if (ex.kind === 'wip') return;
    setJudging(true);
    try {
      const r = await runJudge(ex.kind, code, ex.tests);
      setResult(r);
      markLayerDone(unit.id, 'practice');
      setExercisePassed(unit.id, r.status === 'passed');
    } finally {
      setJudging(false);
    }
  };

  const handleReset = () => {
    if (!window.confirm('确定要重置本单元的学习进度吗？')) return;
    resetUnit(unit.id);
    setResult(null);
    setAnswers({});
    setSubmitted(false);
    setCode(unit.exercise.kind === 'wip' ? '' : unit.exercise.starter);
    setActive('explain');
  };

  const handleSubmitQuiz = () => {
    setSubmitted(true);
    setQuizScore(unit.id, score, unit.quiz.length);
    markLayerDone(unit.id, 'quiz');
  };

  return (
    <div className="layout">
      <aside className="sidebar">
        <div style={{ marginBottom: 20 }}>
          <div className="side-label">
            <span>学习进度</span>
            <span className="pct">{pct}%</span>
          </div>
          <div className="progress-track">
            <div className="progress-fill" style={{ width: `${pct}%` }} />
          </div>
          <div className="hint">
            {doneCount}/{LAYERS.length} 层完成
          </div>
        </div>
        <nav className="layer-nav" aria-label="学习单元层级">
          {LAYERS.map((l, i) => (
            <button
              key={l.id}
              type="button"
              className={active === l.id ? 'active' : ''}
              aria-current={active === l.id ? 'step' : undefined}
              onClick={() => setActive(l.id)}
            >
              <span className="idx">{i + 1}</span>
              <span className="nav-label">{l.label}</span>
              {completed.includes(l.id) && <span className="done">✓</span>}
            </button>
          ))}
        </nav>
        <button type="button" className="btn ghost sm" onClick={handleReset} style={{ marginTop: 20 }}>
          <Icon name="reset" size={15} /> 重置本单元
        </button>
      </aside>

      <main className="content">
        <div className="page-head">
          <span className="eyebrow">
            <Icon name="sparkle" size={13} /> Learning Unit
          </span>
          <div className="btn-row" style={{ marginBottom: 6 }}>
            <span className="tag">
              <Icon name="book" size={13} /> {unit.course}
            </span>
            <span className="tag">{unit.chapter}</span>
          </div>
          <h1>{unit.title}</h1>
          <p className="lead">{unit.summary}</p>
        </div>

        {active === 'explain' && (
          <section>
            <div className="card">
              <h2>讲解</h2>
              {unit.explain.paragraphs.map((p, i) => (
                <p key={i}>{p}</p>
              ))}
              <h3>要点</h3>
              <ul>
                {unit.explain.points.map((p, i) => (
                  <li key={i}>{p}</li>
                ))}
              </ul>
            </div>
            <div className="card">
              <h2>考纲映射</h2>
              <table className="case-table">
                <thead>
                  <tr>
                    <th>考纲编号</th>
                    <th>考点</th>
                  </tr>
                </thead>
                <tbody>
                  {unit.syllabus.map((s) => (
                    <tr key={s.syllabusId}>
                      <td>
                        <code>{s.syllabusId}</code>
                      </td>
                      <td>{s.text}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <div className="btn-row">
              <button
                type="button"
                  className="btn primary"
                  onClick={() => {
                    markLayerDone(unit.id, 'explain');
                    setActive('visual');
                  }}
                >
                  标记已读，进入可视化 <Icon name="arrow-right" size={16} />
                </button>
            </div>
          </section>
        )}

        {active === 'visual' && (
          <section>
            <div className="card">
              <h2>可视化</h2>
              {unit.viz === 'stack' && <StackVisual onEngage={() => markLayerDone(unit.id, 'visual')} />}
              {unit.viz === 'array' && unit.vizData && (
                <ArrayVisual data={unit.vizData} onEngage={() => markLayerDone(unit.id, 'visual')} />
              )}
              {unit.viz === 'wip' && <div className="wip">可视化建设中…（可先看讲解与自测）</div>}
            </div>
            <div className="btn-row">
              <button type="button" className="btn primary" onClick={() => setActive('practice')}>
                进入代码实践 <Icon name="arrow-right" size={16} />
              </button>
            </div>
          </section>
        )}

        {active === 'practice' && (
          <section>
            <div className="card">
              <h2>代码实践：{unit.exercise.title}</h2>
              <p>{unit.exercise.statement}</p>
              {unit.exercise.kind === 'wip' ? (
                <div className="wip">该单元代码实践建设中…可先完成“讲解”与“考点自测”。</div>
              ) : (
                <>
                  <CodeEditor value={code} onChange={setCode} ariaLabel="代码编辑器" />
                  <div className="btn-row" style={{ marginTop: 12 }}>
                    <button type="button" className="btn primary" onClick={handleRun} disabled={judging}>
                      <Icon name="play" size={15} /> {judging ? '判题中…' : '运行判题'}
                    </button>
                    <button
                      type="button"
                      className="btn ghost"
                      onClick={() => {
                        setCode(unit.exercise.kind === 'wip' ? '' : unit.exercise.starter);
                        setResult(null);
                      }}
                    >
                      <Icon name="reset" size={15} /> 重置代码
                    </button>
                    {result?.status === 'passed' && (
                      <button type="button" className="btn" onClick={() => setActive('quiz')}>
                        进入考点自测 <Icon name="arrow-right" size={15} />
                      </button>
                    )}
                  </div>

                  {result && (
                    <div className="judge-result">
                      <div className="btn-row" style={{ justifyContent: 'space-between' }}>
                        <span
                          className={`result-badge ${
                            result.status === 'passed'
                              ? 'passed'
                              : result.status === 'wrong_answer'
                                ? 'failed'
                                : 'error'
                          }`}
                        >
                          <Icon name={result.status === 'passed' ? 'check' : 'quiz'} size={14} />
                          {result.status === 'passed'
                            ? '全部通过'
                            : result.status === 'wrong_answer'
                              ? '答案有误'
                              : '运行错误'}
                        </span>
                        <span className="hint">{result.message}</span>
                      </div>
                      {result.cases.length > 0 && (
                        <table className="case-table">
                          <thead>
                            <tr>
                              <th>用例</th>
                              <th>结果</th>
                              <th>期望</th>
                              <th>实际 / 错误</th>
                            </tr>
                          </thead>
                          <tbody>
                            {result.cases.map((c, i) => (
                              <tr key={i}>
                                <td>{c.name}</td>
                                <td>{c.passed ? '✅' : '❌'}</td>
                                <td>
                                  <code>{fmt(c.expected)}</code>
                                </td>
                                <td>
                                  {c.error ? (
                                    <code style={{ color: 'var(--danger)' }}>{c.error}</code>
                                  ) : (
                                    <code>{fmt(c.actual)}</code>
                                  )}
                                </td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      )}
                    </div>
                  )}

                  <h3>提示</h3>
                  <ul>
                    {unit.exercise.hints.map((h, i) => (
                      <li key={i}>{h}</li>
                    ))}
                  </ul>
                </>
              )}
            </div>
          </section>
        )}

        {active === 'quiz' && (
          <section>
            <div className="card">
              <h2>考点自测</h2>
              {unit.quiz.length === 0 ? (
                <div className="wip">本单元暂无选择题自测，可先阅读讲解并查阅知识卡片。</div>
              ) : (
                <>
                  {unit.quiz.map((q) => (
                    <div className="quiz-q" key={q.id}>
                      <p>
                        <strong>{q.stem}</strong>
                      </p>
                      {q.options.map((opt, oi) => {
                        const chosen = answers[q.id] === oi;
                        let cls = 'quiz-opt';
                        if (submitted) {
                          if (oi === q.answer) cls += ' correct';
                          else if (chosen) cls += ' wrong';
                        }
                        return (
                          <label key={oi} className={cls}>
                            <input
                              type="radio"
                              name={q.id}
                              checked={chosen}
                              disabled={submitted}
                              onChange={() => setAnswers({ ...answers, [q.id]: oi })}
                            />
                            <span>{opt}</span>
                          </label>
                        );
                      })}
                      {submitted && (
                        <div className="explain">
                          正确答案：{String.fromCharCode(65 + q.answer)}。{q.explain}
                        </div>
                      )}
                    </div>
                  ))}
                  {!submitted ? (
                    <button type="button" className="btn primary" onClick={handleSubmitQuiz}>
                      <Icon name="check" size={16} /> 提交自测
                    </button>
                  ) : (
                    <div className="notice">
                      得分：{score}/{unit.quiz.length}
                      {score === unit.quiz.length ? ' · 全部答对 🎉' : ' · 可返回上方查看解析'}
                    </div>
                  )}
                </>
              )}
            </div>
          </section>
        )}
      </main>
    </div>
  );
}