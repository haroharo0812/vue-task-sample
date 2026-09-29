<script setup>
/**
 * 一覧の 1 行分。
 * 受け取った値（props）は書き換えず、押されたことだけを親へ知らせる（emit）。
 */
import { computed } from 'vue';
import { RouterLink } from 'vue-router';

const props = defineProps({
  task: { type: Object, required: true },
});

const emit = defineEmits(['toggle']);

const label = computed(() => (props.task.done ? '完了' : '未完了'));
</script>

<template>
  <li class="task" :class="{ done: task.done }">
    <input type="checkbox" :checked="task.done" @change="emit('toggle', task.id)" />
    <RouterLink :to="`/tasks/${task.id}`">{{ task.title }}</RouterLink>
    <span class="state">{{ label }}</span>
  </li>
</template>

<style scoped>
.task {
  display: flex;
  align-items: center;
  gap: 8px;
  padding: 6px 0;
  border-bottom: 1px solid #e6e8ec;
}

.task.done a {
  color: #8a8f98;
  text-decoration: line-through;
}

.state {
  margin-left: auto;
  font-size: 12px;
  color: #69707a;
}
</style>
