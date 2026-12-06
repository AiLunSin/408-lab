import { useEffect, useState } from 'react';
import syllabusJson from '../../platform/data/syllabus/2026.json';

interface Topic {
  id: string;
  name: string;
  mastery: string;
  difficulty: string;
  frequency: string;
  questionType: string;
  practice: string;
}
interface Chapter {
  chapterNo: number;
  title: string;
  topics: Topic[];
}
interface Course {
  courseId: string;
  name: string;
  totalTopics: number;
  chapters: Chapter[];
}
interface Syllabus {
  courses: Course[];
}
interface UnitsIndex {
  totalTopics: number;
  unitCount: number;
  coveredCount: number;
  topicToUnit: Record<string, string>;
}

const data = syllabusJson as unknown as Syllabus;
const COURSE_SCORE: Record<string, number> = {
  'data-structure': 45,
  'computer-organization': 45,
  'operating-system': 35,
  'computer-network': 25,
};

export default function LearningMapPage({ onOpenUnit }: { onOpenUnit: (unitId: string) => void }) {
  const [idx, setIdx] = useState<UnitsIndex | null>(null);
  useEffect(() => {
    let alive = true;
    fetch(`${import.meta.env.BASE_URL}data/units-index.json`)
      .then((r) => (r.ok ? r.json() : null))
      .then((d: UnitsIndex | null) => {
        if (alive) setIdx(d);
      })
      .catch(() => {
        /* 索引加载失败时按 0 覆盖展示 */
      });
    return () => {
      alive = false;
    };
  }, []);

  const topicToUnit = idx?.topicToUnit ?? {};
  const totalTopics =
    idx?.totalTopics ??
    data.courses.reduce((s, c) => s + c.chapters.reduce((a, ch) => a + ch.topics.length, 0), 0);
  const coveredCount = idx?.coveredCount ?? 0;
  const unitCount = idx?.unitCount ?? 0;
  const pct = totalTopics ? Math.round((coveredCount / totalTopics) * 1000) / 10 : 0;

  const [active, setActive] = useState(data.courses[0]?.courseId ?? '');
  const course = data.courses.find((c) => c.courseId === active) ?? data.courses[0];
  const priorityLeft = (course?.chapters ?? []).reduce(
    (s, ch) => s + ch.topics.filter((t) => t.frequency === '高' && !topicToUnit[t.id]).length,
    0,
  );

  return (
    <div className="board">
      <h1>学习地图</h1>
      <p className="lead">按 408 考纲逐考点查看学习单元 · 已建单元可进入；每个单元含 讲解→可视化→代码实践（函数判题）→考点自测。</p>

      <div className="stat-row">
        <div className="stat-card">
          <div className="num">{totalTopics}</div>
          <div className="lbl">考纲考点总数</div>
        </div>
        <div className="stat-card">
          <div className="num">{unitCount}</div>
          <div className="lbl">已建学习单元</div>
        </div>
        <div className="stat-card">
          <div className="num">{coveredCount}</div>
          <div className="lbl">已覆盖考点</div>
        </div>
        <div className="stat-card">
          <div className="num">{pct}%</div>
          <div className="lbl">单元覆盖率</div>
        </div>
      </div>

      <div className="course-tabs">
        {data.courses.map((c) => (
          <button
            key={c.courseId}
            type="button"
            className={`course-tab ${c.courseId === active ? 'active' : ''}`}
            onClick={() => setActive(c.courseId)}
          >
            {c.name}
            <span className="sc">
              {COURSE_SCORE[c.courseId] ?? '-'} 分 · {c.totalTopics} 考点
            </span>
          </button>
        ))}
      </div>

      {course && (
        <div>
          <div className="card">
            <div className="btn-row" style={{ justifyContent: 'space-between' }}>
              <strong>{course.name}</strong>
              <span className="hint">
                {course.chapters.length} 章 · {course.totalTopics} 考点 · 高优先待建 {priorityLeft}
              </span>
            </div>
          </div>

          {course.chapters.map((ch, ci) => (
            <details className="chapter" key={ch.chapterNo} open={ci === 0}>
              <summary>
                <span className="ctitle">
                  第{ch.chapterNo}章 {ch.title}
                </span>
                <span className="meta">{ch.topics.length} 考点</span>
              </summary>
              <table className="topic-table">
                <thead>
                  <tr>
                    <th>编号</th>
                    <th>考点</th>
                    <th>考频</th>
                    <th>难度</th>
                    <th>状态</th>
                  </tr>
                </thead>
                <tbody>
                  {ch.topics.map((t) => {
                    const unitId = topicToUnit[t.id];
                    const built = Boolean(unitId);
                    return (
                      <tr key={t.id} className={built ? 'covered' : ''}>
                        <td>
                          <code>{t.id}</code>
                        </td>
                        <td>{t.name}</td>
                        <td>
                          {t.frequency}
                          {!built && t.frequency === '高' && (
                            <span className="tag primary" style={{ marginLeft: 6 }}>
                              优先
                            </span>
                          )}
                        </td>
                        <td>{t.difficulty}</td>
                        <td>
                          {built ? (
                            <button type="button" className="btn" onClick={() => onOpenUnit(unitId)}>
                              进入单元
                            </button>
                          ) : (
                            <span className="hint">待建</span>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </details>
          ))}
        </div>
      )}
    </div>
  );
}