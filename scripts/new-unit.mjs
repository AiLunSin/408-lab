// 单元脚手架：给定考纲考点编号，自动生成单元内容草稿（结合考纲信息 + 关联 Anki 知识卡片）。
// 用法：node scripts/new-unit.mjs C-DS-03-05 [更多 topicId...]
// 输出：drafts/<slug>.md（人工完善后可转为正式学习单元）
import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const SYL = path.join(ROOT, 'platform/data/syllabus/2026.json');
const ANKI = path.join(ROOT, 'public/data/anki/26408-cards.json');
const OUT = path.join(ROOT, 'drafts');

function normTitle(s) {
  let t = (s || '').replace(/^\s*\d+[.、)\s]*/, '');
  t = t
    .replace(/I\s*\/\s*O/gi, '输入输出')
    .replace(/IO/gi, '输入输出')
    .replace(/计算机网络概述/g, '计算机网络体系结构')
    .replace(/存储器层次结构/g, '存储系统')
    .replace(/的/g, '');
  return t.replace(/[\s、，,。.;；:：（）()【】[\]\-_/]/g, '');
}

const syl = JSON.parse(fs.readFileSync(SYL, 'utf8'));
let anki = null;
try {
  anki = JSON.parse(fs.readFileSync(ANKI, 'utf8'));
} catch {
  console.warn('未找到 Anki 卡片数据，讲解/自测将为空（先运行 npm run data:anki）');
}

const topicCourse = {};
const topicChapter = {};
for (const c of syl.courses) {
  for (const ch of c.chapters) {
    for (const t of ch.topics) {
      topicCourse[t.id] = c;
      topicChapter[t.id] = { ch, t };
    }
  }
}

const ids = process.argv.slice(2);
if (!ids.length) {
  console.error('用法: node scripts/new-unit.mjs <topicId> [topicId...]');
  process.exit(1);
}
fs.mkdirSync(OUT, { recursive: true });

for (const id of ids) {
  const c = topicCourse[id];
  const cc = topicChapter[id];
  if (!c || !cc) {
    console.error('未找到考点:', id);
    continue;
  }
  const { ch, t } = cc;
  let cards = [];
  if (anki) {
    const part0 = t.name.split(/[：:，,、;；\s]/)[0];
    const core = part0.split('的')[0].trim();
    const chapterCards = anki.cards.filter((cd) => cd.courseId === c.courseId && normTitle(cd.chapter) === normTitle(ch.title));
    const matched = core ? chapterCards.filter((cd) => cd.cloze.includes(core)) : [];
    cards = matched.length ? matched : chapterCards;
  }
  const slug = id.toLowerCase().replace(/[^a-z0-9]+/g, '-');
  const lines = [];
  lines.push(`# 单元内容草稿：${t.name}`);
  lines.push('');
  lines.push('> 由 scripts/new-unit.mjs 自动生成（考纲信息 + Anki 知识卡片）。完善后转为正式学习单元。');
  lines.push('');
  lines.push(`- 考点编号：${t.id}`);
  lines.push(`- 课程：${c.name} · 章节：第${ch.chapterNo}章 ${ch.title}`);
  lines.push(`- 掌握要求：${t.mastery} · 难度：${t.difficulty} · 考频：${t.frequency} · 题型：${t.questionType}`);
  lines.push(`- 实践建议：${t.practice}`);
  lines.push('');
  lines.push('## 一、讲解要点（来自知识卡片）');
  if (cards.length) {
    cards.slice(0, 8).forEach((cd, i) => {
      const know = cd.cloze.replace(/\{\{c\d+::(.*?)(?:::(.*?))?\}\}/g, '$1');
      lines.push(`${i + 1}. ${know}`);
      if (cd.extra) lines.push(`   - 补充：${cd.extra}`);
    });
  } else {
    lines.push('（该章节暂无关联卡片，需手工撰写讲解）');
  }
  lines.push('');
  lines.push('## 二、自测题（由卡片挖空自动转换，答案见下）');
  if (cards.length) {
    cards.slice(0, 6).forEach((cd, i) => {
      lines.push(`${i + 1}. ${cd.front}`);
      lines.push(`   答案：${cd.answers.join('；')}`);
    });
  } else {
    lines.push('（暂无）');
  }
  lines.push('');
  lines.push('## 三、待补充（人工 / 后续自动化）');
  lines.push(`- 可视化设计（${c.courseId === 'data-structure' ? '数组/链表示意动画' : '机制示意图'}）`);
  lines.push('- 代码实践题与判题用例（参考力扣/牛客题号）');
  lines.push('- 讲解正文润色与考纲映射核对');
  const out = path.join(OUT, `${slug}.md`);
  fs.writeFileSync(out, lines.join('\n'), 'utf8');
  console.log('生成草稿 ->', path.relative(ROOT, out), `(关联卡片 ${cards.length})`);
}