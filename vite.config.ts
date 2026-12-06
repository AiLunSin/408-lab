import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

// base 使用相对路径，便于部署到 GitHub Pages 子路径或直接本地预览 dist（DEC-002）
export default defineConfig({
  plugins: [react()],
  base: './',
});