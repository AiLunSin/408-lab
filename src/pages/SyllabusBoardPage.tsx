import { useEffect, useMemo, useState } from 'react';
import syllabusJson from '../../platform/data/syllabus/2026.json';

interface Topic {
  id: string;
  name: string;
  mastery: string;
  difficulty: string;
  frequency: string;
  questionType: string;
  practice: string;
  note: string;
}
interface Chapter {
  chapterNo: number;
  title: string;
  topics: Topic[];
}
interface Course {
  courseId: string;
  name: string;
  abbr: string;
  totalTopics: number;
  chapters: Chapter[];
}
interface Syllabus {
  syllabusVersion: string;
  generatedAt: string;
  totals: { topics: number; courses: number; byCourse: Record<string, number> };
  courses: Course[];
}
interface Coverage {
  totals: { cards: number; unmapped: number; chaptersWithCards: number; chaptersTotal: number };
  perCourse: Record<
    string,
    { cardsTotal: number; chapters: { chapterNo: number; title: string; cardCount: number; topicCount: number }[] }
  >;
}
interface UnitsIndex {
  unitCount: number;
  topicToUnit: Record<string, string>;
}

const data = syllabusJson as unknown as Syllabus;
const COURSE_SCORE: Record<string, number> = {
  'data-structure': 45,
  'computer-organization': 45,
  'operating-system': 35,
  'computer-network': 25,
};

function freqOf(topics: Topic[]): { 高: number; 中: number; 低: number } {
  const c = { 高: 0, 中: 0, 低: 0 };
  topics.forEach((t) => {
    if (t.frequency === '高') c.高 += 1;
    else if (t.frequency === '中') c.中 += 1;
    else c.低 += 1;
  });
  return c;
}
function ratio(part: number, total: number): string {
  return `${total ? (part / total) * 100 : 0}%`;
}

export default function SyllabusBoardPage() {
  const allTopics = useMemo(() => data.courses.flatMap((c) => c.chapters.flatMap((ch) => ch.topics)), []);
  const total = allTopics.length;

  const [cov, setCov] = useState<Coverage | null>(null);
  const [idx, setIdx] = useState<UnitsIndex | null>(null);
  useEffect(() => {
    let alive = true;
    fetch(`${import.meta.env.BASE_URL}data/coverage/latest.json`)
      .then((r) => (r.ok ? r.json() : null))
      .then((d: Coverage | null) => {
        if (alive) setCov(d);
      })
      .catch(() => {});
    fetch(`${import.meta.env.BASE_URL}data/units-index.json`)
      .then((r) => (r.ok ? r.json() : null))
      .then((d: UnitsIndex | null) => {
        if (alive) setIdx(d);
      })
      .catch(() => {});
    return () => {
      alive = false;
    };
  }, []);

  const coveredSet = useMemo(() => new Set(Object.keys(idx?.topicToUnit ?? {})), [idx]);
  const unitCount = idx?.unitCount ?? 0;
  const covered = allTopics.filter((t) => coveredSet.has(t.id)).length;
  const pct = total ? Math.round((covered / total) * 1000) / 10 : 0;

  const [active, setActive] = useState(data.courses[0]?.courseId ?? '');
  const course = data.courses.find((c) => c.courseId === active) ?? data.courses[0];
  const courseTopics = course ? course.chapters.flatMap((ch) => ch.topics) : [];
  const cf = freqOf(courseTopics);
  const courseCovered = courseTopics.filter((t) => coveredSet.has(t.id)).length;
  const totalChapters = data.courses.reduce((s, c) => s + c.chapters.length, 0);

  const cardCountOf = (courseId: string, chapterNo: number): number => {
    const pc = cov?.perCourse?.[courseId];
    const ch = pc?.chapters?.find((x) => x.chapterNo === chapterNo);
    return ch?.cardCount ?? 0;
  };

  return (
    <div className="board">
      <h1>考纲覆盖看板</h1>
      <p className="lead">
        依据 {data.syllabusVersion} 年 408 统考考纲整理 · 四门课全量考点与内容建设覆盖（数据源：platform/data/syllabus/2026.json）
      </p>

      <div className="stat-row">
        <div className="stat-card">
          <div className="num">{total}</div>
          <div className="lbl">考纲考点总数</div>
        </div>
        <div className="stat-card">
          <div className="num">
            {data.totals.courses} / {totalChapters}
          </div>
          <div className="lbl">课程 / 章节</div>
        </div>
        <div className="stat-card">
          <div className="num">{covered}</div>
          <div className="lbl">已建单元覆盖考点</div>
        </div>
        <div className="stat-card">
          <div className="num">{pct}%</div>
          <div className="lbl">内容建设覆盖率</div>
        </div>
      </div>
      <div className="progress-track">
        <div className="progress-fill" style={{ width: `${Math.max(pct, 1)}%` }} />
      </div>
      <p className="hint">
        覆盖率 = 已建学习单元覆盖的考纲考点 / 考点总数（当前 {unitCount} 个已建单元，覆盖 {covered} 个考点）。
      </p>
      {cov && (
        <p className="hint">
          知识卡片：{cov.totals.cards} 张，覆盖 {cov.totals.chaptersWithCards}/{cov.totals.chaptersTotal} 章（来自 Anki 牌组 26408；各章卡片数见章节标题右侧徽标）。
        </p>
      )}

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
                {course.chapters.length} 章 · {course.totalTopics} 考点 · 已覆盖 {courseCovered}
                {cov?.perCourse?.[course.courseId] ? ` · 知识卡片 ${cov.perCourse[course.courseId].cardsTotal}` : ''}
              </span>
            </div>
            <div className="freq" aria-label="考频分布">
              <span className="hi" style={{ width: ratio(cf.高, courseTopics.length) }} />
              <span className="mid" style={{ width: ratio(cf.中, courseTopics.length) }} />
              <span className="lo" style={{ width: ratio(cf.低, courseTopics.length) }} />
            </div>
            <div className="legend">
              <span>
                <i style={{ background: '#35c26b' }} />
                考频高 {cf.高}
              </span>
              <span>
                <i style={{ background: '#4f8cff' }} />
                中 {cf.中}
              </span>
              <span>
                <i style={{ background: '#54617a' }} />
                低 {cf.低}
              </span>
            </div>
          </div>

          {course.chapters.map((ch, ci) => {
            const chCov = ch.topics.filter((t) => coveredSet.has(t.id)).length;
            const cc = cardCountOf(course.courseId, ch.chapterNo);
            return (
              <details className="chapter" key={ch.chapterNo} open={ci === 0}>
                <summary>
                  <span className="ctitle">
                    第{ch.chapterNo}章 {ch.title}
                  </span>
                  <span className={`cov-pill ${chCov > 0 ? 'done' : ''}`}>
                    {chCov > 0 ? `已覆盖 ${chCov}/${ch.topics.length}` : `${ch.topics.length} 考点`}
                  </span>
                  {cc > 0 && (
                    <span className="cov-pill" style={{ color: 'var(--primary)', borderColor: 'var(--primary)' }}>
                      卡片 {cc}
                    </span>
                  )}
                  <span className="meta">{ch.topics.length} 考点</span>
                </summary>
                <table className="topic-table">
                  <thead>
                    <tr>
                      <th>编号</th>
                      <th>考点</th>
                      <th>掌握</th>
                      <th>难度</th>
                      <th>考频</th>
                      <th>实践建议</th>
                    </tr>
                  </thead>
                  <tbody>
                    {ch.topics.map((t) => (
                      <tr key={t.id} className={coveredSet.has(t.id) ? 'covered' : ''}>
                        <td>
                          <code>{t.id}</code>
                        </td>
                        <td>{t.name}</td>
                        <td>{t.mastery}</td>
                        <td>{t.difficulty}</td>
                        <td>{t.frequency}</td>
                        <td className="hint">{t.practice}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </details>
            );
          })}
        </div>
      )}

      <p className="hint">说明：考频/难度为经验值，以官方大纲为准；覆盖率随学习单元建设动态提升。</p>
    </div>
  );
}