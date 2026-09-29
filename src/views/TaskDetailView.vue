<script setup>
/**
 * 作業メモ 1 件の詳細画面。
 * URL の /tasks/:id から id を取り出し、ストアから対象を探す。
 */
import { computed, onMounted, watch, ref } from 'vue';
import { useRoute, useRouter } from 'vue-router';

import { useTaskStore } from '../stores/tasks.js';

const route = useRoute();
const router = useRouter();
const store = useTaskStore();

onMounted(() => {
  // この URL を直接開いたときは、一覧をまだ読んでいないので取りに行く
  if (store.items.length === 0) {
    store.load();
  }
});

const task = computed(() => store.find(route.params.id));
const note = ref('');

watch(
  task,
  (value) => {
    note.value = value?.note ?? '';
  },
  { immediate: true },
);

function back() {
  router.push('/');
}
</script>

<template>
  <section v-if="task">
    <h2>{{ task.title }}</h2>
    <p>状態: {{ task.done ? '完了' : '未完了' }}</p>

    <label class="note">
      メモ
      <textarea v-model="note" rows="4"></textarea>
    </label>

    <div class="actions">
      <button type="button" @click="store.toggle(task.id)">
        {{ task.done ? '未完了に戻す' : '完了にする' }}
      </button>
      <button type="button" @click="back">一覧へ戻る</button>
    </div>
  </section>

  <section v-else>
    <p>この作業メモは見つかりませんでした。</p>
    <button type="button" @click="back">一覧へ戻る</button>
  </section>
</template>

<style scoped>
.note {
  display: block;
  margin: 12px 0;
}

.note textarea {
  display: block;
  width: 100%;
  margin-top: 4px;
}

.actions {
  display: flex;
  gap: 8px;
}
</style>
