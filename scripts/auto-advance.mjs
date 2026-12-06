// 自动监听 + 阶段推进脚本（带文件锁，避免多任务并发冲突）：
//   node scripts/auto-advance.mjs acquire   # 尝试获取锁：输出 ACQUIRED 或 LOCKED（LOCKED 时应跳过本轮）
//   node scripts/auto-advance.mjs release   # 释放锁
//   node scripts/auto-advance.mjs once      # 获取锁后跑一次完整流水线（数据->类型检查->构建->覆盖率）
//   node scripts/auto-advance.mjs watch     # 常驻监听（每次变更获取锁后跑流水线）
import fs from 'node:fs';
import path from 'node:path';
import { execSync } from 'node:child_process';

const ROOT = process.cwd();
const PROGRESS = path.join(ROOT, 'progress');
const STAGE_FILE = path.join(PROGRESS, 'stage.json');
const LOG_FILE = path.join(PROGRESS, 'auto-advance.log');
const LOCK_FILE = path.join(PROGRESS, 'run.lock');
const LOCK_TTL_MS = 15 * 60 * 1000;

function log(msg) {
  const line = `[${new Date().toISOString()}] ${msg}`;
  console.log(line);
  try {
    fs.mkdirSync(PROGRESS, { recursive: true });
    fs.appendFileSync(LOG_FILE, line + '\n');
  } catch {
    /* ignore */
  }
}

function acquireLock() {
  try {
    fs.mkdirSync(PROGRESS, { recursive: true });
    fs.writeFileSync(LOCK_FILE, String(Date.now()), { flag: 'wx' });
    return true;
  } catch {
    try {
      const st = fs.statSync(LOCK_FILE);
      if (Date.now() - st.mtimeMs > LOCK_TTL_MS) {
        fs.unlinkSync(LOCK_FILE);
        fs.writeFileSync(LOCK_FILE, String(Date.now()), { flag: 'wx' });
        return true;
      }
    } catch {
      /* ignore */
    }
    return false;
  }
}

function releaseLock() {
  try {
    fs.unlinkSync(LOCK_FILE);
  } catch {
    /* ignore */
  }
}

function run(cmd) {
  log('$ ' + cmd);
  execSync(cmd, { stdio: 'inherit', cwd: ROOT });
}

function computeCoverage() {
  const syl = JSON.parse(fs.readFileSync(path.join(ROOT, 'platform/data/syllabus/2026.json'), 'utf8'));
  const gen = JSON.parse(fs.readFileSync(path.join(ROOT, 'src/content/generatedUnits.json'), 'utf8'));
  const totalTopics = syl.courses.reduce((s, c) => s + c.chapters.reduce((a, ch) => a + ch.topics.length, 0), 0);
  return { totalTopics, autoUnits: gen.length };
}

function writeStage(obj) {
  try {
    fs.mkdirSync(PROGRESS, { recursive: true });
    fs.writeFileSync(STAGE_FILE, JSON.stringify(obj, null, 2), 'utf8');
  } catch {
    /* ignore */
  }
}

function pipelineOnce() {
  if (!acquireLock()) {
    log('已有任务在执行(lock)，本次跳过。');
    return false;
  }
  const started = Date.now();
  try {
    run('npm run data');
    run('npm run typecheck');
    run('npm run build');
    const cov = computeCoverage();
    writeStage({ stage: 'verified', at: new Date().toISOString(), ...cov, buildMs: Date.now() - started });
    log(
      `PASS 阶段完成：构建通过。考纲考点 ${cov.totalTopics}，自动基础单元 ${cov.autoUnits}。` +
        `已进入下一阶段：预览/部署（dist/ 就绪）。`,
    );
    return true;
  } catch (e) {
    const msg = e && e.message ? e.message : String(e);
    writeStage({ stage: 'failed', at: new Date().toISOString(), error: msg });
    log('FAIL 流水线失败，已记录 stage=failed。');
    return false;
  } finally {
    releaseLock();
  }
}

function watchMode() {
  log('监听模式启动：监听 src/ docs/ public/ scripts/，防抖 800ms，持锁运行。Ctrl+C 退出。');
  let timer = null;
  const schedule = () => {
    if (timer) clearTimeout(timer);
    timer = setTimeout(() => pipelineOnce(), 800);
  };
  for (const dir of ['src', 'docs', 'public', 'scripts']) {
    const p = path.join(ROOT, dir);
    if (fs.existsSync(p)) {
      try {
        fs.watch(p, { recursive: true }, schedule);
      } catch (e) {
        log(`watch 失败 ${dir}: ${e.message}`);
      }
    }
  }
}

const mode = process.argv[2] || 'once';
if (mode === 'acquire') {
  const ok = acquireLock();
  log(ok ? 'ACQUIRED' : 'LOCKED');
  process.exit(ok ? 0 : 2);
} else if (mode === 'release') {
  releaseLock();
  log('RELEASED');
  process.exit(0);
} else if (mode === 'watch') {
  watchMode();
} else {
  const ok = pipelineOnce();
  process.exit(ok ? 0 : 1);
}