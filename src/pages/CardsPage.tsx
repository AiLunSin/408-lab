import { useEffect, useMemo, useState } from 'react';
import Icon from '../components/ui/Icon';

interface Card {
  id: number;
  courseId: string;
  course: string;
  chapter: string;
  deck: string;
  front: string;
  answers: string[];
  extra: string;
  tags: string[];
  cloze: string;
}
interface CardsData {
  counts: { cards: number; byCourse: Record<string, number>; byChapter: { key: string; count: number }[] };
  cards: Card[];
}

const COURSES: { id: string; name: string }[] = [
  { id: 'data-structure', name: '数据结构' },
  { id: 'operating-system', name: '操作系统' },
  { id: 'computer-organization', name: '计算机组成原理' },
  { id: 'computer-network', name: '计算机网络' },
];
const PAGE_SIZE = 12;

export default function CardsPage() {
  const [data, setData] = useState<CardsData | null>(null);
  const [err, setErr] = useState<string | null>(null);
  const [course, setCourse] = useState('data-structure');
  const [chapter, setChapter] = useState('');
  const [query, setQuery] = useState('');
  const [openIds, setOpenIds] = useState<Set<number>>(new Set());
  const [page, setPage] = useState(0);

  useEffect(() => {
    let alive = true;
    // 大体积卡片数据作为静态资源放 public/，运行时 fetch 懒加载（不进打包、不拖慢首屏）
    const url = `${import.meta.env.BASE_URL}data/anki/26408-cards.json`;
    fetch(url)
      .then((r) => {
        if (!r.ok) throw new Error(`HTTP ${r.status}`);
        return r.json();
      })
      .then((d: CardsData) => {
        if (alive) setData(d);
      })
      .catch((e) => {
        if (alive) setErr(String(e));
      });
    return () => {
      alive = false;
    };
  }, []);

  const chapters = useMemo(() => {
    if (!data) return [] as string[];
    const set = new Set<string>();
    data.cards.forEach((c) => {
      if (c.courseId === course && c.chapter) set.add(c.chapter);
    });
    return Array.from(set).sort();
  }, [data, course]);

  useEffect(() => {
    setChapter('');
    setPage(0);
  }, [course]);
  useEffect(() => {
    setPage(0);
  }, [chapter, query]);

  const filtered = useMemo(() => {
    if (!data) return [] as Card[];
    const q = query.trim().toLowerCase();
    return data.cards.filter(
      (c) =>
        c.courseId === course &&
        (!chapter || c.chapter === chapter) &&
        (!q ||
          c.front.toLowerCase().includes(q) ||
          c.answers.join(' ').toLowerCase().includes(q) ||
          c.tags.join(' ').toLowerCase().includes(q)),
    );
  }, [data, course, chapter, query]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const pageItems = filtered.slice(page * PAGE_SIZE, page * PAGE_SIZE + PAGE_SIZE);

  const toggle = (id: number) => {
    setOpenIds((prev) => {
      const n = new Set(prev);
      if (n.has(id)) n.delete(id);
      else n.add(id);
      return n;
    });
  };

  if (err) {
    return (
      <div className="board">
        <p className="notice">加载卡片数据失败：{err}</p>
      </div>
    );
  }
  if (!data) {
    return (
      <div className="board">
        <p className="hint">正在加载知识卡片…</p>
      </div>
    );
  }

  return (
    <div className="board">
      <div className="page-head">
        <span className="eyebrow">Flashcards</span>
        <h1>知识卡片</h1>
        <p className="lead">
          来自 Anki 牌组 26408.apkg 的 {data.counts.cards} 张 Cloze 知识卡片，覆盖 408 四门课全部章节。点击卡片查看挖空答案。
        </p>
      </div>

      <div className="stat-row">
        {COURSES.map((c, i) => (
          <div className="stat-card" key={c.id}>
            <span className={`stat-icon ${['violet', 'green', 'cyan', ''][i]}`}>
              <Icon name={(['book', 'os', 'cpu', 'network'] as const)[i]} />
            </span>
            <div className="num">{data.counts.byCourse[c.id] ?? 0}</div>
            <div className="lbl">{c.name} · 卡片</div>
          </div>
        ))}
      </div>

      <div className="course-tabs">
        {COURSES.map((c) => (
          <button
            key={c.id}
            type="button"
            className={`course-tab ${c.id === course ? 'active' : ''}`}
            onClick={() => setCourse(c.id)}
          >
            {c.name}
          </button>
        ))}
      </div>

      <div className="card">
        <div className="btn-row">
          <select value={chapter} onChange={(e) => setChapter(e.target.value)} aria-label="选择章节">
            <option value="">全部章节</option>
            {chapters.map((ch) => (
              <option key={ch} value={ch}>
                {ch}
              </option>
            ))}
          </select>
          <div className="search-box">
            <Icon name="search" size={16} />
            <input
              type="text"
              placeholder="搜索题干 / 答案 / 标签"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              aria-label="搜索卡片"
            />
          </div>
          <span className="hint">命中 {filtered.length} 张</span>
        </div>
      </div>

      <div>
        {pageItems.map((card) => {
          const open = openIds.has(card.id);
          return (
            <div
              key={card.id}
              className={`flashcard ${open ? 'open' : ''}`}
              onClick={() => toggle(card.id)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === 'Enter' || e.key === ' ') {
                  e.preventDefault();
                  toggle(card.id);
                }
              }}
            >
              <span className="fc-toggle">
                <Icon name="chevron" size={18} />
              </span>
              <div className="fc-head">
                <span className="tag">{card.chapter || card.course}</span>
                {card.tags.slice(0, 3).map((t) => (
                  <span className="tag" key={t}>
                    {t}
                  </span>
                ))}
              </div>
              <div className="fc-front">{card.front}</div>
              {open ? (
                <div className="fc-answer">
                  <div>
                    <strong>答案：</strong>
                    {card.answers.join('；')}
                  </div>
                  {card.extra && <div className="hint">补充：{card.extra}</div>}
                </div>
              ) : (
                <div className="hint">点击显示答案</div>
              )}
            </div>
          );
        })}
        {filtered.length === 0 && <div className="wip">该筛选条件下暂无卡片</div>}
      </div>

      <div className="btn-row" style={{ justifyContent: 'center', marginTop: 16 }}>
        <button type="button" className="btn" disabled={page <= 0} onClick={() => setPage((p) => p - 1)}>
          上一页
        </button>
        <span className="hint">
          {page + 1}/{totalPages}
        </span>
        <button
          type="button"
          className="btn"
          disabled={page >= totalPages - 1}
          onClick={() => setPage((p) => p + 1)}
        >
          下一页
        </button>
      </div>
    </div>
  );
}