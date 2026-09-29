<script setup>
/**
 * 作業メモを 1 件追加する入力欄。
 * v-model で入力値を持ち、Enter または [追加] で親へ知らせる。
 */
import { ref } from 'vue';

const emit = defineEmits(['add']);

const title = ref('');

function submit() {
  if (title.value.trim().length === 0) {
    return;
  }

  emit('add', title.value);
  title.value = '';
}
</script>

<template>
  <form class="task-form" @submit.prevent="submit">
    <input v-model="title" type="text" placeholder="やることを入力" />
    <button type="submit" :disabled="title.trim().length === 0">追加</button>
  </form>
</template>

<style scoped>
.task-form {
  display: flex;
  gap: 8px;
  margin-bottom: 12px;
}

.task-form input {
  flex: 1;
  padding: 6px 8px;
}
</style>
