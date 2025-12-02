<script setup>
/**
 * TaskList renders a responsive list of TaskItem components and
 * exposes bubbling events for status updates and deletion.
 */
import TaskItem from './TaskItem.vue'

defineProps({
  tasks: {
    type: Array,
    required: true,
  },
})

const emit = defineEmits(['update-task', 'remove-task'])
</script>

<template>
  <section class="card stack">
    <header class="list-header">
      <div>
        <p class="chip chip--primary">Всего задач: {{ tasks.length }}</p>
        <h2>Список задач</h2>
      </div>
    </header>

    <div v-if="!tasks.length" class="empty">
      <p>Нет задач по текущим фильтрам.</p>
    </div>

    <div class="list" v-else>
      <TaskItem
        v-for="task in tasks"
        :key="task.id"
        :task="task"
        @update-status="emit('update-task', task.id, $event)"
        @remove="emit('remove-task', task.id)"
      />
    </div>
  </section>
</template>

<style scoped>
.list-header {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.chip {
  display: inline-flex;
  padding: 4px 10px;
  border-radius: 999px;
  font-size: 0.75rem;
  font-weight: 600;
  background-color: rgba(37, 99, 235, 0.12);
  color: #1d4ed8;
}

.empty {
  padding: 32px;
  text-align: center;
  color: #475569;
  background-color: #f8fafc;
  border-radius: 16px;
  border: 1px dashed rgba(148, 163, 184, 0.8);
}

.list {
  display: flex;
  flex-direction: column;
  gap: 16px;
}
</style>

