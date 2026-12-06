// 统一为 vite(dev/build/preview) 使用项目内临时目录，规避 Windows 系统 TEMP 下
// esbuild 删除临时文件 Access denied / 多实例服务崩溃的问题。
import { spawn } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';

const ROOT = process.cwd();
const TMP = path.join(ROOT, '.tmp');
fs.mkdirSync(TMP, { recursive: true });

const viteBin = path.join(ROOT, 'node_modules', 'vite', 'bin', 'vite.js');
const args = process.argv.slice(2);
const env = { ...process.env, TEMP: TMP, TMP: TMP, TMPDIR: TMP };

const child = spawn(process.execPath, [viteBin, ...args], { cwd: ROOT, env, stdio: 'inherit' });
child.on('error', (err) => {
  console.error('启动 vite 失败:', err);
  process.exit(1);
});
child.on('exit', (code) => process.exit(code ?? 0));