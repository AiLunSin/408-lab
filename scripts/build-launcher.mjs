/**
 * 构建单文件 exe 启动器（Go 实现，双击即用）。
 * 用法：npm run build:exe
 */
import { execSync } from 'node:child_process';
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const launcher = path.join(root, 'launcher');
const dist = path.join(root, 'dist');
const out = path.join(root, '408Lab-双击即用');

console.log('[1/3] 构建 Web 资源...');
execSync('npm run build', { cwd: root, stdio: 'inherit', shell: true });

console.log('[2/3] 同步资源到启动器并编译...');
fs.cpSync(dist, path.join(launcher, 'dist'), { recursive: true, force: true });
execSync('go build -ldflags="-s -w" -o 408Lab.exe .', { cwd: launcher, stdio: 'inherit', shell: true });

console.log('[3/3] 输出到交付目录...');
fs.mkdirSync(out, { recursive: true });
fs.copyFileSync(path.join(launcher, '408Lab.exe'), path.join(out, '408Lab.exe'));

const exe = path.join(out, '408Lab.exe');
console.log(`\n完成：${exe}`);
console.log(`大小：${(fs.statSync(exe).size / 1024 / 1024).toFixed(1)} MB`);
