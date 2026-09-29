<script setup>
/**
 * いちばん外側の画面。
 * 上に見出しとメニューを出し、下の <RouterView /> に各画面を差し込む。
 */
import { computed } from 'vue';
import { RouterLink, RouterView, useRoute } from 'vue-router';
import { useTaskStore } from './stores/tasks.js';

const route = useRoute();
const store = useTaskStore();

const remaining = computed(() => store.remaining);
const title = computed(() => route.meta.title ?? '作業メモ');
</script>

<template>
  <div class="app">
    <header class="app-header">
      <h1>{{ title }}</h1>
      <p class="badge" v-if="remaining > 0">未完了 {{ remaining }} 件</p>
      <p class="badge done" v-else>すべて完了</p>
    </header>

    <nav class="app-nav">
      <RouterLink to="/">一覧</RouterLink>
      <RouterLink to="/about">このアプリについて</RouterLink>
    </nav>

    <main class="app-main">
      <RouterView />
    </main>
  </div>
</template>

<style scoped>
.app {
  max-width: 720px;
  margin: 0 auto;
  padding: 16px;
}

.app-header {
  display: flex;
  align-items: baseline;
  gap: 12px;
}

.badge {
  font-size: 13px;
  color: #b02a2a;
}

.badge.done {
  color: #147846;
}

.app-nav {
  display: flex;
  gap: 12px;
  margin: 12px 0;
}
</style>
