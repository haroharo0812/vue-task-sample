import { defineConfig } from 'vite';
import vue from '@vitejs/plugin-vue';

/**
 * 開発サーバーとビルドの設定。
 * plugins に @vitejs/plugin-vue を入れると .vue ファイルを扱えるようになる。
 */
export default defineConfig({
  plugins: [vue()],
  server: {
    port: 5173,
    proxy: {
      // 開発中は /api への通信を、別ポートで動く API サーバーへ転送する（CORS を避ける）
      '/api': {
        target: 'http://localhost:3000',
        changeOrigin: true,
      },
    },
  },
});
