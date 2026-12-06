// 生成轻量单元索引（仅 id + 覆盖的 topicIds），供学习地图/看板使用，
// 避免这两个页面静态引入全部 353 个单元导致的巨大首屏包体。
// 输出：public/data/units-index.json
import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const CONTENT = path.join(ROOT, 'src/content');
const OUT = path.join(ROOT, 'public/data/units-index.json');

const files = fs.readdirSync(CONTENT).filter((f) => /Unit\.ts$/.test(f));
const units = [];
const topicToUnit = {};
const covered = new Set();
for (const f of files) {
  const txt = fs.readFileSync(path.join(CONTENT, f), 'utf8');
  const idm = /^\s*id:\s*'([^']+)'/m.exec(txt);
  const ids = [...txt.matchAll(/syllabusId:\s*'([^']+)'/g)].map((m) => m[1]);
  if (!idm) continue;
  const id = idm[1];
  units.push({ id, topicIds: ids, file: f });
  for (const t of ids) {
    topicToUnit[t] = id;
    covered.add(t);
  }
}

const syl = JSON.parse(fs.readFileSync(path.join(ROOT, 'platform/data/syllabus/2026.json'), 'utf8'));
const totalTopics = syl.courses.reduce(
  (s, c) => s + c.chapters.reduce((a, ch) => a + ch.topics.length, 0),
  0,
);

const out = {
  generatedAt: new Date().toISOString(),
  totalTopics,
  unitCount: units.length,
  coveredCount: covered.size,
  topicToUnit,
  units,
};
fs.mkdirSync(path.dirname(OUT), { recursive: true });
fs.writeFileSync(OUT, JSON.stringify(out, null, 2), 'utf8');
console.log('units-index: units', units.length, 'covered', covered.size, '/', totalTopics);