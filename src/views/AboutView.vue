<script setup>
/**
 * このアプリの説明。
 * 画面の中で変わる値が無いので、script は読み込みだけで済む。
 */
import { useAsync } from '../composables/useAsync.js';

const { data, loading } = useAsync(async () => ({
  name: 'vue-task-sample',
  framework: 'Vue 3 + Vite',
}));
</script>

<template>
  <section>
    <!-- data は最初 null なので、入ってから表示する（v-else だけだと null を読んで落ちる） -->
    <p v-if="loading || !data">読み込み中…</p>
    <dl v-else>
      <dt>名前</dt>
      <dd>{{ data.name }}</dd>
      <dt>使っているもの</dt>
      <dd>{{ data.framework }}</dd>
    </dl>

    <Teleport to="body">
      <p class="footer">手順書ジェネレーターの動作確認用サンプル</p>
    </Teleport>
  </section>
</template>

<style scoped>
dt {
  font-weight: bold;
}

.footer {
  position: fixed;
  right: 12px;
  bottom: 8px;
  font-size: 12px;
  color: #8a8f98;
}
</style>
