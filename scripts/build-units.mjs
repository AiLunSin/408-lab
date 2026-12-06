// 自动为“尚未被手工单元覆盖”的考纲考点生成基础学习单元（讲解 + 选择题自测），
// 数据来自 Anki 知识卡片。输出 src/content/generatedUnits.json，由注册表并入应用。
// 生成的是基础单元：可视化/代码实践标注“建设中”，后续可逐个增强为精单元。
import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const SYL = path.join(ROOT, 'platform/data/syllabus/2026.json');
const ANKI = path.join(ROOT, 'public/data/anki/26408-cards.json');
const OUT = path.join(ROOT, 'src/content/generatedUnits.json');

// 已由手工精单元覆盖的考点（不重复生成）
const HAND = new Set([
  'C-DS-03-01',
  'C-DS-03-02',
  'C-DS-03-05',
  'C-DS-03-06',
  'C-DS-03-07',
  'C-CO-03-11',
  'C-OS-03-11',
  'C-CN-05-08',
  'C-DS-07-03',
  'C-DS-08-05',
  'C-DS-08-06',
  'C-DS-08-02',
  'C-DS-08-08',
  'C-DS-05-08',
  'C-DS-06-06',
  'C-DS-06-07',
  'C-DS-08-09',
  'C-OS-02-10',
  'C-DS-08-07',
  'C-CO-03-13',
  'C-CN-04-08',
  'C-DS-08-04',
  'C-OS-05-08',
  'C-DS-04-05',
  'C-OS-02-22',
  'C-DS-05-16',
  'C-OS-02-11',
  'C-DS-06-13',
  'C-DS-06-11',
  'C-OS-02-12',
  'C-OS-03-05',
  'C-CN-03-02',
  'C-CO-02-11',
  'C-DS-06-10',
  'C-OS-04-06',
  'C-DS-07-11',
  'C-DS-08-10',
  'C-CO-02-05',
  'C-OS-02-15',
  'C-CN-05-04',
  'C-DS-02-14',
  'C-DS-06-09',
  'C-CO-02-01',
  'C-OS-03-06',
  'C-CN-03-05',
  'C-CN-04-09',
  'C-DS-06-12',
  'C-DS-07-05',
  'C-CO-02-07',
  'C-OS-05-09',
  'C-CN-03-06',
  'C-CN-02-13',
  'C-DS-04-06',
  'C-DS-05-12',
  'C-CO-03-16',
  'C-OS-02-09',
  'C-CN-02-04',
  'C-CN-04-07',
  'C-DS-03-11',
  'C-CO-01-07',
  'C-OS-04-09',
  'C-CN-02-05',
  'C-CN-03-13',
  'C-DS-05-05',
  'C-DS-07-12',
  'C-CO-03-06',
  'C-CO-05-14',
  'C-OS-03-10',
  'C-CN-01-04',
  'C-DS-01-07',
  'C-DS-07-02',
  'C-CO-01-08',
  'C-OS-02-02',
  'C-CN-02-03',
  'C-CN-04-02',
  'C-DS-02-03',
  'C-DS-02-04',
  'C-DS-05-02',
  'C-CN-02-06',
  'C-CN-01-09',
  'C-DS-02-08',
  'C-DS-05-06',
  'C-CO-04-02',
  'C-OS-02-17',
  'C-CN-03-11',
  'C-CN-06-09',
  'C-DS-03-10',
  'C-DS-04-03',
  'C-DS-05-09',
  'C-CO-06-03',
  'C-OS-03-02',
  'C-CN-01-03',
  'C-DS-05-10',
  'C-DS-05-11',
  'C-DS-02-15',
  'C-CO-03-20',
  'C-OS-05-04',
  'C-CN-03-09',
  'C-DS-05-04',
  'C-DS-06-01',
  'C-CO-03-09',
  'C-OS-04-07',
  'C-CN-02-11',
  'C-CN-03-17',
  'C-DS-06-14',
  'C-CN-04-04',
  'C-DS-05-17',
  'C-DS-07-06',
  'C-CN-03-10',
  'C-OS-03-07',
  'C-CO-03-04',
  'C-DS-01-08',
  'C-DS-02-09',
  'C-CO-03-18',
  'C-OS-01-06',
  'C-CN-03-08',
  'C-CN-05-09',
  'C-CN-04-11',
  'C-CN-05-05',
  'C-CO-04-04',
  'C-CO-01-09',
  'C-OS-04-04',
  'C-DS-06-02',
  'C-DS-05-14',
  'C-DS-07-01',
  'C-CO-02-10',
  'C-CO-03-19',
  'C-OS-02-14',
  'C-CN-03-18',
  'C-DS-06-03',
  'C-DS-02-10',
  'C-CO-04-01',
  'C-CO-05-12',
  'C-OS-05-03',
  'C-CN-06-10',
  'C-DS-08-12',
  'C-CN-04-06',
  'C-DS-02-07',
  'C-DS-07-09',
  'C-CO-02-02',
  'C-CO-05-11',
  'C-OS-01-05',
  'C-CN-05-02',
  'C-DS-02-06',
  'C-DS-05-07',
  'C-DS-06-08',
  'C-CO-05-02',
  'C-OS-02-18',
  'C-CN-05-07',
  'C-DS-07-07',
  'C-DS-05-01',
  'C-CO-02-12',
  'C-CO-06-08',
'C-OS-02-20',
  'C-CN-04-15',
  'C-DS-08-13',
  'C-CO-03-10',
  'C-OS-02-19',
  'C-CN-04-05',
  'C-CN-01-06',
  'C-DS-05-03',
  'C-DS-02-02',
  'C-DS-04-04',
  'C-CO-03-01',
  'C-OS-01-07',
  'C-CN-01-08',
  'C-CN-05-01',
  'C-CO-04-06',
  'C-OS-02-05',
  'C-DS-02-13',
  'C-CN-03-14',
  'C-CN-01-07',
  'C-CO-05-03',
  'C-DS-01-05',
  'C-CO-03-07',
  'C-CO-07-10',
  'C-OS-03-09',
  'C-CN-04-16',
  'C-CN-06-04',
  'C-CN-05-03',
  'C-CN-03-19',
  'C-DS-08-01',
  'C-CO-05-13',
  'C-CO-07-07',
  'C-OS-02-03',
  'C-CN-05-06',
  'C-CN-06-03',
  'C-DS-02-01',
  'C-DS-01-03',
  'C-CO-01-03',
  'C-OS-01-02',
  'C-CN-05-12',
  'C-CN-04-13',
  'C-DS-01-02',
  'C-CO-03-03',
  'C-CO-07-04',
  'C-OS-02-01',
  'C-CN-03-01',
  'C-CN-06-08',
  'C-DS-01-01',
  'C-CO-01-04',
  'C-CO-05-01',
  'C-OS-01-01',
  'C-CN-01-01',
  'C-CN-06-06',
  'C-CO-01-06',
  'C-CO-05-05',
  'C-CO-05-07',
  'C-CO-05-10',
  'C-CN-03-07',
  'C-CN-04-01',
  'C-CO-07-02',
  'C-CO-07-05',
  'C-CN-01-05',
  'C-CN-03-16',
  'C-CN-04-20',
  'C-DS-05-18',
  'C-DS-07-04',
  'C-CO-02-06',
  'C-CO-01-10',
  'C-OS-03-12',
  'C-CN-05-10',
  'C-DS-08-03',
  'C-CO-02-14',
  'C-CO-03-15',
  'C-OS-02-06',
  'C-OS-05-07',
  'C-CN-04-10',
  'C-DS-03-03',
  'C-DS-02-12',
  'C-DS-03-09',
  'C-DS-02-11',
  'C-CO-02-03',
  'C-CO-03-14',
  'C-OS-03-13',
  'C-CN-04-14',
  'C-DS-03-12',
  'C-DS-07-10',
  'C-CO-02-15',
  'C-CO-03-12',
  'C-OS-02-23',
  'C-CN-05-11',
  'C-DS-03-13',
  'C-DS-01-10',
  'C-CO-02-16',
  'C-CO-03-21',
  'C-OS-03-08',
  'C-CN-02-07',
  'C-DS-01-09',
  'C-DS-05-13',
  'C-CO-02-08',
  'C-OS-02-13',
  'C-CN-02-10',
  'C-CN-04-12',
  'C-DS-06-15',
  'C-DS-08-11',
  'C-CO-02-13',
  'C-CO-07-06',
  'C-OS-01-10',
  'C-CN-04-17',
  'C-DS-04-07',
  'C-DS-07-08',
  'C-CO-02-18',
  'C-CO-05-15',
  'C-OS-03-14',
  'C-CN-03-12',
  'C-DS-05-19',
  'C-CO-02-17',
  'C-CO-06-05',
  'C-OS-03-03',
  'C-OS-04-03',
  'C-CN-02-12',
  'C-DS-03-04',
  'C-DS-02-05',
  'C-CO-02-04',
  'C-CO-05-08',
  'C-OS-02-21',
  'C-CN-03-20',
  'C-DS-03-08',
  'C-DS-04-01',
  'C-CO-04-03',
  'C-OS-03-04',
  'C-OS-05-02',
  'C-CN-04-18',
  'C-DS-05-15',
  'C-CO-04-09',
  'C-CO-06-06',
  'C-OS-02-16',
  'C-OS-04-10',
  'C-CN-03-15',
  'C-DS-06-04',
  'C-DS-04-02',
  'C-CO-02-09',
  'C-OS-02-04',
  'C-OS-04-05',
  'C-CN-06-07',
  'C-DS-06-05',
  'C-CO-04-08',
  'C-OS-02-08',
  'C-OS-04-08',
  'C-CN-01-11',
  'C-CN-06-05',
  'C-CN-01-10',
  'C-CN-06-02',
  'C-CO-04-07',
  'C-CO-05-06',
  'C-CO-05-16',
  'C-OS-05-05',
  'C-OS-01-08',
  'C-OS-01-09',
  'C-OS-05-11',
  'C-CN-04-19',
  'C-CN-04-21',
  'C-DS-01-04',
  'C-CO-01-02',
  'C-CO-03-02',
  'C-OS-01-03',
  'C-OS-05-10',
  'C-CN-06-01',
  'C-CO-03-17',
  'C-CO-07-03',
  'C-OS-03-01',
  'C-OS-04-02',
  'C-OS-05-06',
  'C-CN-03-04',
  'C-CO-05-04',
  'C-CO-06-02',
  'C-CO-07-08',
  'C-OS-04-01',
  'C-OS-02-07',
  'C-CN-04-03',
  'C-CO-07-09',
  'C-CO-03-22',
  'C-CO-06-07',
  'C-CN-02-02',
  'C-CN-03-03',
  'C-CO-05-09',
  'C-DS-01-06',
  'C-CO-03-05',
  'C-CO-06-04',
  'C-OS-01-04',
  'C-CN-02-08',
  'C-CN-02-14',
  'C-CO-01-05',
  'C-CO-04-05',
  'C-CO-03-08',
  'C-OS-05-01',
  'C-CN-01-02',
  'C-CN-02-01',
  'C-CO-01-01',
  'C-CO-06-01',
  'C-CO-07-01',
  'C-CN-01-12',
  'C-CN-02-09',
]);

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
const strip = (s) => (s || '').replace(/\{\{c\d+::(.*?)(?:::(.*?))?\}\}/g, '$1');
const trunc = (s, n) => {
  const x = (s || '').trim();
  return x.length > n ? x.slice(0, n) + '…' : x;
};

const syl = JSON.parse(fs.readFileSync(SYL, 'utf8'));
const anki = JSON.parse(fs.readFileSync(ANKI, 'utf8'));

// 卡片按 课程|章节规范化标题 分桶
const bucket = {};
for (const cd of anki.cards) {
  const k = cd.courseId + '|' + normTitle(cd.chapter);
  (bucket[k] = bucket[k] || []).push(cd);
}

const out = [];
for (const c of syl.courses) {
  for (const ch of c.chapters) {
    for (const t of ch.topics) {
      if (HAND.has(t.id)) continue;
      const cards = bucket[c.courseId + '|' + normTitle(ch.title)] || [];
      const part0 = t.name.split(/[：:，,、;；\s]/)[0];
      const core = part0.split('的')[0].trim();
      const matched = core ? cards.filter((cd) => cd.cloze.includes(core)) : [];
      const use = (matched.length ? matched : cards).slice(0, 8);

      const paragraphs = [];
      for (const cd of use) {
        const p = trunc(strip(cd.cloze), 90);
        if (p && !paragraphs.includes(p)) paragraphs.push(p);
        if (paragraphs.length >= 2) break;
      }
      const points = [];
      for (const cd of use) {
        const p = trunc(cd.extra, 50);
        if (p && !points.includes(p)) points.push(p);
        if (points.length >= 3) break;
      }

      // 选择题：用同章其他卡片的答案作干扰项
      const pool = cards.flatMap((cd) => cd.answers).filter(Boolean);
      const quiz = [];
      for (const cd of use) {
        const ans = cd.answers && cd.answers[0];
        if (!ans) continue;
        const distract = [];
        for (const a of pool) {
          if (a !== ans && !distract.includes(a) && a.length <= 30) distract.push(trunc(a, 24));
          if (distract.length >= 3) break;
        }
        if (distract.length < 3) continue;
        const opts = [trunc(ans, 24), ...distract];
        const shift = quiz.length % opts.length;
        const rotated = opts.slice(shift).concat(opts.slice(0, shift));
        quiz.push({
          id: t.id + '-q' + (quiz.length + 1),
          stem: trunc(cd.front, 100),
          options: rotated,
          answer: rotated.indexOf(trunc(ans, 24)),
          explain: '答案：' + cd.answers.join('；'),
          syllabusId: t.id,
        });
        if (quiz.length >= 3) break;
      }

      out.push({
        id: 'auto-' + t.id,
        title: t.name,
        course: c.name,
        chapter: ch.title,
        level: t.difficulty === '★★' ? 'advanced' : 'basic',
        summary: t.practice ? `考点：${t.name}。${t.practice}` : `考点：${t.name}`,
        syllabus: [{ syllabusId: t.id, text: t.name }],
        explain: {
          paragraphs: paragraphs.length ? paragraphs : ['该考点暂无自动讲解，可结合知识卡片与教材学习。'],
          points: points.length ? points : [t.name],
        },
        viz: 'wip',
        exercise: {
          kind: 'wip',
          id: 'auto-' + t.id + '-ex',
          title: '代码实践',
          statement: '该单元的可视化与代码实践正在建设中，可先阅读讲解并完成考点自测。',
          hints: [],
        },
        quiz,
      });
    }
  }
}

fs.writeFileSync(OUT, JSON.stringify(out, null, 1), 'utf8');
console.log('自动生成基础单元:', out.length);
console.log('输出:', path.relative(ROOT, OUT));