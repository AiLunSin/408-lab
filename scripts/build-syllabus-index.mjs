// 将 docs/syllabus/*.md 的知识点表格解析为机读索引 platform/data/syllabus/2026.json
// 供平台做"考纲覆盖率"统计（design 2.8.4 双口径）。
import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();

const COURSES = [
  { courseId: 'data-structure', name: '数据结构', abbr: 'DS', file: 'docs/syllabus/data-structure.md' },
  { courseId: 'computer-organization', name: '计算机组成原理', abbr: 'CO', file: 'docs/syllabus/computer-organization.md' },
  { courseId: 'operating-system', name: '操作系统', abbr: 'OS', file: 'docs/syllabus/operating-system.md' },
  { courseId: 'computer-network', name: '计算机网络', abbr: 'CN', file: 'docs/syllabus/computer-network.md' },
];

const CHAPTER_RE = /^##\s+第(\d+)章\s+(.+?)\s*$/;
const TOPIC_RE = /^\|\s*(C-[A-Z]{2}-\d{2}-\d{2})\s*\|/;

function parseCourse(meta) {
  const abs = path.join(ROOT, meta.file);
  const lines = fs.readFileSync(abs, 'utf8').split(/\r?\n/);
  const chapters = [];
  let current = null;

  for (const line of lines) {
    const cm = CHAPTER_RE.exec(line);
    if (cm) {
      current = { chapterNo: Number(cm[1]), title: cm[2].trim(), topics: [] };
      chapters.push(current);
      continue;
    }
    if (!TOPIC_RE.test(line) || !current) continue;
    const cells = line.split('|').map((c) => c.trim());
    // cells: ['', id, name, mastery, difficulty, frequency, questionType, practice, note, '']
    const [, id, name, mastery, difficulty, frequency, questionType, practice, note] = cells;
    current.topics.push({
      id,
      name,
      mastery,
      difficulty,
      frequency,
      questionType,
      practice,
      note,
    });
  }

  const totalTopics = chapters.reduce((s, c) => s + c.topics.length, 0);
  return { courseId: meta.courseId, name: meta.name, abbr: meta.abbr, totalTopics, chapters };
}

const courses = COURSES.map(parseCourse);
const totals = {
  courses: courses.length,
  topics: courses.reduce((s, c) => s + c.totalTopics, 0),
  byCourse: Object.fromEntries(courses.map((c) => [c.courseId, c.totalTopics])),
};

const out = {
  syllabusVersion: '2026',
  generatedAt: new Date().toISOString(),
  source: 'docs/syllabus/*.md',
  note: '由 build-syllabus-index.mjs 从 Markdown 知识点表自动生成，请勿手改。',
  totals,
  courses,
};

const outPath = path.join(ROOT, 'platform/data/syllabus/2026.json');
fs.mkdirSync(path.dirname(outPath), { recursive: true });
fs.writeFileSync(outPath, JSON.stringify(out, null, 2), 'utf8');

console.log(`生成 ${outPath}`);
console.log(`课程数 ${totals.courses}，考点总数 ${totals.topics}`);
for (const c of courses) {
  console.log(`  - ${c.name}: ${c.chapters.length} 章 / ${c.totalTopics} 考点`);
}