/**
 * 画面をまたいで共有する「作業メモ」の置き場（Pinia のストア）。
 * どの画面からも useTaskStore() で同じ 1 つの入れ物を取り出せる。
 */
import { defineStore } from 'pinia';
import { computed, ref } from 'vue';

import { api } from '../api/client.js';

export const useTaskStore = defineStore('tasks', () => {
  const items = ref([]);
  const loading = ref(false);
  const error = ref(null);

  const remaining = computed(() => items.value.filter((t) => !t.done).length);
  const sorted = computed(() =>
    [...items.value].sort((a, b) => Number(a.done) - Number(b.done) || a.title.localeCompare(b.title)),
  );

  async function load() {
    loading.value = true;
    error.value = null;
    try {
      items.value = await api.get('/api/tasks');
    } catch (e) {
      error.value = e.message;
      // サーバーが無いときでも画面を確認できるように、最初の数件を入れておく
      items.value = [
        { id: 1, title: '見積書を作る', done: false, note: '先方の様式に合わせる' },
        { id: 2, title: '検収書を送る', done: true, note: '' },
      ];
    } finally {
      loading.value = false;
    }
  }

  function find(id) {
    return items.value.find((t) => t.id === Number(id)) ?? null;
  }

  async function add(title) {
    const trimmed = title.trim();
    if (trimmed.length === 0) {
      return;
    }

    const created = { id: Date.now(), title: trimmed, done: false, note: '' };
    items.value = [...items.value, created];

    try {
      await api.post('/api/tasks', created);
    } catch {
      // 送信に失敗しても、画面の一覧はそのまま残す
    }
  }

  async function toggle(id) {
    const task = find(id);
    if (!task) {
      return;
    }

    task.done = !task.done;
    await api.put(`/api/tasks/${id}`, task).catch(() => {});
  }

  return { items, loading, error, remaining, sorted, load, find, add, toggle };
});
