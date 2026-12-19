import { defineConfig } from 'vite';

// 상대 경로로 빌드해 GitHub Pages의 하위 디렉토리에서도 작동합니다.
export default defineConfig({ base: './', esbuild: { jsx: 'automatic' } });
