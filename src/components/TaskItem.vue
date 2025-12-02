<script setup>
/**
 * TaskItem renders a single row with contextual styling (overdue, done)
 * and exposes actions to change status or delete the task.
 */
import { computed } from 'vue'
import { formatDate, isOverdue } from '../utils/date'

const props = defineProps({
  task: {
    type: Object,
    required: true,
  },
})

const emit = defineEmits(['update-status', 'remove'])

const statusOptions = [
  { value: 'pending', label: 'В ожидании' },
  { value: 'in-progress', label: 'В работе' },
  { value: 'done', label: 'Готово' },
]

const isTaskOverdue = computed(
  () => isOverdue(props.task.dueDate) && props.task.status !== 'done'
)

const priorityMap = {
  high: { label: 'Высокий', color: '#dc2626' },
  medium: { label: 'Средний', color: '#d97706' },
  low: { label: 'Низкий', color: '#059669' },
}

function handleStatusChange(event) {
  emit('update-status', event.target.value)
}

function handleDelete() {
  emit('remove')
}
</script>

<template>
  <article
    class="task"
    :class="{
      'task--done': task.status === 'done',
      'task--overdue': isTaskOverdue,
    }"
  >
    <header class="task__header">
      <div>
        <p class="chip chip--primary" :style="{ color: priorityMap[task.priority]?.color }">
          {{ priorityMap[task.priority]?.label ?? 'Без приоритета' }}
        </p>
        <h3>{{ task.title }}</h3>
      </div>
      <select :value="task.status" @change="handleStatusChange">
        <option
          v-for="option in statusOptions"
          :key="option.value"
          :value="option.value"
        >
          {{ option.label }}
        </option>
      </select>
    </header>

    <p class="task__description">
      {{ task.description }}
    </p>

    <footer class="task__footer">
      <div class="task__meta">
        <span>Срок: <strong>{{ formatDate(task.dueDate) }}</strong></span>
        <span>Создано: <strong>{{ formatDate(task.createdAt) }}</strong></span>
      </div>
      <button type="button" class="danger" @click="handleDelete">
        Удалить
      </button>
    </footer>
  </article>
</template>

<style scoped>
.task {
  display: flex;
  flex-direction: column;
  gap: 12px;
  padding: 18px;
  border: 1px solid rgba(15, 23, 42, 0.1);
  border-radius: 16px;
  background-color: #fff;
}

.task--overdue {
  border-color: rgba(239, 68, 68, 0.6);
  box-shadow: 0 0 0 1px rgba(239, 68, 68, 0.2);
}

.task--done {
  opacity: 0.75;
  background-color: #f8fafc;
}

.task__header {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

@media (min-width: 640px) {
  .task__header {
    flex-direction: row;
    justify-content: space-between;
    align-items: center;
  }
}

.task__description {
  margin: 0;
  color: #475569;
}

.task__footer {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

@media (min-width: 600px) {
  .task__footer {
    flex-direction: row;
    justify-content: space-between;
    align-items: center;
  }
}

.task__meta {
  display: flex;
  flex-wrap: wrap;
  gap: 12px;
  color: #475569;
}

.danger {
  background-color: rgba(239, 68, 68, 0.12);
  color: #b91c1c;
}

select {
  border: 1px solid rgba(15, 23, 42, 0.16);
  border-radius: 12px;
  padding: 8px 12px;
  font: inherit;
}

.chip {
  display: inline-flex;
  padding: 4px 10px;
  border-radius: 999px;
  font-size: 0.75rem;
  font-weight: 600;
}

.chip--primary {
  background-color: rgba(37, 99, 235, 0.08);
}
</style>

