<script setup>
/**
 * 作業メモの一覧画面。
 * 表示した直後にストアの load() を呼び、その中身を v-for で並べる。
 */
import { onMounted, ref, computed } from 'vue';

import TaskForm from '../components/TaskForm.vue';
import TaskItem from '../components/TaskItem.vue';
import { useTaskStore } from '../stores/tasks.js';

const store = useTaskStore();
const keyword = ref('');

const shown = computed(() =>
  store.sorted.filter((t) => t.title.includes(keyword.value.trim())),
);

onMounted(() => {
  store.load();
});
</script>

<template>
  <section>
    <TaskForm @add="store.add" />

    <input v-model="keyword" class="search" type="search" placeholder="絞り込み" />

    <p v-if="store.loading">読み込み中…</p>
    <p v-else-if="store.error" class="error">{{ store.error }}（保存していない内容で表示しています）</p>

    <ul v-if="shown.length > 0" class="tasks">
      <TaskItem v-for="task in shown" :key="task.id" :task="task" @toggle="store.toggle" />
    </ul>
    <p v-else class="empty">該当する作業メモはありません。</p>
  </section>
</template>

<style scoped>
.search {
  width: 100%;
  padding: 6px 8px;
  margin-bottom: 8px;
}

.tasks {
  list-style: none;
  padding: 0;
  margin: 0;
}

.error {
  color: #b02a2a;
}

.empty {
  color: #69707a;
}
</style>
