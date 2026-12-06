// 清理历史 Electron 打包尝试留下的空目录与临时缓存。
// 用法：node scripts/clean-leftovers.mjs
//
// 背景：这些目录里的 app.asar 曾被编辑器/工具进程以「不共享删除」的方式占用，
// 导致当前会话内无法删除（EBUSY）。文件内容已清空为 0 字节，占用空间为 0，
// 重启后句柄释放即可直接删除。本脚本可重复执行，删除失败的项会列出来。

import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();

const TARGETS = [
  '408Lab-桌面版',
  'release',
  'release-app',
  'release-app-final',
  'release-1796395467280',
  'release-1796395485100',
  'release-1796395534093',
  'release-builder-1796396508892',
  'release-builder-1796397118062',
  '.tmp',
];

const isDir = (p) => {
  try {
    return fs.statSync(p).isDirectory();
  } catch {
    return false;
  }
};

let removed = 0;
const failed = [];

for (const name of TARGETS) {
  const target = path.join(ROOT, name);
  if (!isDir(target)) continue;
  try {
    fs.rmSync(target, { recursive: true, force: true, maxRetries: 3, retryDelay: 200 });
    console.log(`已删除 ${name}/`);
    removed += 1;
  } catch (err) {
    failed.push({ name, code: err.code ?? 'UNKNOWN', msg: String(err.message).split('\n')[0] });
  }
}

// 顺带清掉 node 编译缓存（会自动重建）
const nodeCache = path.join(ROOT, 'tmp', 'node-compile-cache');
if (isDir(nodeCache)) {
  try {
    fs.rmSync(nodeCache, { recursive: true, force: true, maxRetries: 3, retryDelay: 200 });
    console.log('已删除 tmp/node-compile-cache/（会自动重建）');
    removed += 1;
  } catch (err) {
    failed.push({ name: 'tmp/node-compile-cache', code: err.code ?? 'UNKNOWN', msg: String(err.message).split('\n')[0] });
  }
}

if (removed === 0 && failed.length === 0) {
  console.log('没有需要清理的残留目录，项目已是干净状态。');
}

if (failed.length > 0) {
  console.log('\n以下目录仍被进程占用，无法删除：');
  for (const f of failed) console.log(`  - ${f.name}/  [${f.code}] ${f.msg}`);
  console.log('\n处理办法：退出编辑器/WorkBuddy（或重启电脑）后重新运行本脚本，或直接右键删除这些目录。');
  process.exitCode = 1;
}
