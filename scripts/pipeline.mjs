// 内容数据自动化流水线：把重复的数据加工工作固化为一条命令。
//   node scripts/pipeline.mjs            # 全流程：syllabus -> anki -> map -> validate
//   node scripts/pipeline.mjs syllabus   # 仅：Markdown 知识点 -> 机读考纲索引
//   node scripts/pipeline.mjs anki       # 仅：Anki apkg -> 结构化卡片
//   node scripts/pipeline.mjs map        # 仅：卡片 -> 考纲章节覆盖
//   node scripts/pipeline.mjs validate   # 仅：数据校验
import fs from 'node:fs';
import path from 'node:path';
import { execSync } from 'node:child_process';

const ROOT = process.cwd();
const SYL = 'platform/data/syllabus/2026.json';
const ANKI = 'public/data/anki/26408-cards.json';
const COVERAGE = 'public/data/coverage/latest.json';

function run(cmd) {
  console.log(`$ ${cmd}`);
  execSync(cmd, { stdio: 'inherit', cwd: ROOT });
}

function stepSyllabus() {
  run('node scripts/build-syllabus-index.mjs');
}

function stepAnki() {
  try {
    run('python scripts/import-anki.py');
  } catch {
    run('py scripts/import-anki.py');
  }
}

function stepUnits() {
  run('node scripts/build-units.mjs');
}

function normTitle(s) {
  let t = (s || '').replace(/^\s*\d+[.、)\s]*/, '');
  // 常见同义/异名归一，提升 Anki 章节名与考纲章节名的自动匹配率
  t = t
    .replace(/I\s*\/\s*O/gi, '输入输出')
    .replace(/IO/gi, '输入输出')
    .replace(/计算机网络概述/g, '计算机网络体系结构')
    .replace(/存储器层次结构/g, '存储系统')
    .replace(/的/g, '');
  return t.replace(/[\s、，,。.;；:：（）()【】[\]\-_/]/g, '');
}

function stepMap() {
  const syl = JSON.parse(fs.readFileSync(path.join(ROOT, SYL), 'utf8'));
  const anki = JSON.parse(fs.readFileSync(path.join(ROOT, ANKI), 'utf8'));

  // 课程 -> { 规范化标题 -> 章节号 }
  const titleIndex = {};
  for (const c of syl.courses) {
    const map = {};
    for (const ch of c.chapters) map[normTitle(ch.title)] = ch.chapterNo;
    titleIndex[c.courseId] = { map, chapters: c.chapters };
  }

  const cardByKey = {};
  let unmapped = 0;
  for (const card of anki.cards) {
    const idx = titleIndex[card.courseId];
    if (!idx) {
      unmapped += 1;
      continue;
    }
    const nt = normTitle(card.chapter);
    let no = idx.map[nt];
    if (no == null) {
      for (const ch of idx.chapters) {
        const nct = normTitle(ch.title);
        if (nct && (nct.includes(nt) || nt.includes(nct))) {
          no = ch.chapterNo;
          break;
        }
      }
    }
    if (no == null) {
      unmapped += 1;
      continue;
    }
    const k = `${card.courseId}#${no}`;
    cardByKey[k] = (cardByKey[k] || 0) + 1;
  }

  const perCourse = {};
  let chaptersWithCards = 0;
  let chaptersTotal = 0;
  for (const c of syl.courses) {
    const chapters = c.chapters.map((ch) => {
      const cardCount = cardByKey[`${c.courseId}#${ch.chapterNo}`] || 0;
      chaptersTotal += 1;
      if (cardCount > 0) chaptersWithCards += 1;
      return {
        chapterNo: ch.chapterNo,
        title: ch.title,
        cardCount,
        topicCount: ch.topics.length,
      };
    });
    perCourse[c.courseId] = {
      name: c.name,
      cardsTotal: chapters.reduce((s, x) => s + x.cardCount, 0),
      chaptersWithCards: chapters.filter((x) => x.cardCount > 0).length,
      chaptersTotal: chapters.length,
      chapters,
    };
  }

  const out = {
    generatedAt: new Date().toISOString(),
    source: { syllabus: SYL, anki: ANKI },
    note: '卡片按“课程 + 规范化章节标题”映射到考纲章节（章节级覆盖）；未匹配计为未映射。',
    totals: { cards: anki.cards.length, unmapped, chaptersWithCards, chaptersTotal },
    perCourse,
  };
  fs.mkdirSync(path.dirname(path.join(ROOT, COVERAGE)), { recursive: true });
  fs.writeFileSync(path.join(ROOT, COVERAGE), JSON.stringify(out, null, 1), 'utf8');

  console.log('覆盖数据 ->', COVERAGE);
  for (const v of Object.values(perCourse)) {
    console.log(`  ${v.name}: 卡片 ${v.cardsTotal}, 有卡片章节 ${v.chaptersWithCards}/${v.chaptersTotal}`);
  }
  console.log(`  未映射卡片: ${unmapped}`);
}

function stepValidate() {
  const syl = JSON.parse(fs.readFileSync(path.join(ROOT, SYL), 'utf8'));
  const anki = JSON.parse(fs.readFileSync(path.join(ROOT, ANKI), 'utf8'));
  const cov = JSON.parse(fs.readFileSync(path.join(ROOT, COVERAGE), 'utf8'));
  const errs = [];
  const warns = [];

  if (syl.courses.length !== 4) errs.push('课程数应为 4');
  let totalTopics = 0;
  for (const c of syl.courses) {
    if (!c.chapters.length) errs.push(`${c.name} 无章节`);
    for (const ch of c.chapters) {
      for (const t of ch.topics) {
        totalTopics += 1;
        if (!t.id || !t.name || !t.mastery || !t.difficulty || !t.frequency) {
          errs.push(`考点字段缺失: ${c.courseId}/${ch.chapterNo}/${t.id}`);
        }
      }
    }
  }
  if (!anki.cards.length) errs.push('无卡片数据');
  const empty = anki.cards.filter((c) => !c.front || !c.answers || !c.answers.length).length;
  if (empty > 0) warns.push(`有 ${empty} 张卡片缺题干或答案`);
  if (cov.totals.unmapped > 0) warns.push(`有 ${cov.totals.unmapped} 张卡片未映射到章节`);

  console.log('=== 数据校验报告 ===');
  console.log(`考纲: ${syl.courses.length} 课, 考点 ${totalTopics}`);
  console.log(`知识卡片: ${anki.cards.length} 张 (缺题干/答案 ${empty})`);
  console.log(`章节卡片覆盖: ${cov.totals.chaptersWithCards}/${cov.totals.chaptersTotal}`);
  if (warns.length) {
    console.log('警告:');
    warns.forEach((w) => console.log('  - ' + w));
  }
  if (errs.length) {
    console.log('错误:');
    errs.forEach((e) => console.log('  x ' + e));
    process.exitCode = 1;
  } else {
    console.log('OK 校验通过');
  }
}

const cmd = process.argv[2] || 'all';
if (cmd === 'syllabus') stepSyllabus();
else if (cmd === 'anki') stepAnki();
else if (cmd === 'units') stepUnits();
else if (cmd === 'map') stepMap();
else if (cmd === 'validate') stepValidate();
else {
  stepSyllabus();
  stepAnki();
  stepUnits();
  stepMap();
  stepValidate();
  console.log('\nOK 内容数据流水线完成');
}