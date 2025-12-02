<script setup>
/**
 * TaskFilters exposes controls for searching, filtering and sorting the
 * task collection. The component is stateless and relies on v-model.
 */
const props = defineProps({
  filters: {
    type: Object,
    required: true,
  },
})

const emit = defineEmits(['update:filters'])

const statusOptions = [
  { value: 'all', label: 'Все' },
  { value: 'pending', label: 'В ожидании' },
  { value: 'in-progress', label: 'В работе' },
  { value: 'done', label: 'Готово' },
]

const priorityOptions = [
  { value: 'high', label: 'Высокий' },
  { value: 'medium', label: 'Средний' },
  { value: 'low', label: 'Низкий' },
]

const sortOptions = [
  { value: 'dueDate', label: 'По сроку' },
  { value: 'priority', label: 'По приоритету' },
  { value: 'status', label: 'По статусу' },
  { value: 'createdAt', label: 'По дате создания' },
]

function update(partial) {
  emit('update:filters', { ...props.filters, ...partial })
}

function togglePriority(value) {
  const next = props.filters.priorities.includes(value)
    ? props.filters.priorities.filter((item) => item !== value)
    : [...props.filters.priorities, value]

  update({ priorities: next })
}
</script>

<template>
  <section class="card filters">
    <div class="filters__row">
      <label class="filters__block">
        <span>Поиск</span>
        <input
          type="search"
          :value="filters.search"
          placeholder="Название или описание"
          @input="update({ search: $event.target.value })"
        />
      </label>

      <label class="filters__block">
        <span>Статус</span>
        <select
          :value="filters.status"
          @change="update({ status: $event.target.value })"
        >
          <option v-for="option in statusOptions" :key="option.value" :value="option.value">
            {{ option.label }}
          </option>
        </select>
      </label>

      <label class="filters__block">
        <span>Сортировка</span>
        <select
          :value="filters.sort"
          @change="update({ sort: $event.target.value })"
        >
          <option v-for="option in sortOptions" :key="option.value" :value="option.value">
            {{ option.label }}
          </option>
        </select>
      </label>
    </div>

    <div class="filters__row priorities">
      <span class="filters__title">Приоритет</span>
      <div class="pill-group">
        <button
          v-for="option in priorityOptions"
          :key="option.value"
          type="button"
          class="pill"
          :class="{ 'pill--active': filters.priorities.includes(option.value) }"
          @click="togglePriority(option.value)"
        >
          {{ option.label }}
        </button>
      </div>

      <label class="filters__toggle">
        <input
          type="checkbox"
          :checked="filters.showOnlyOverdue"
          @change="update({ showOnlyOverdue: $event.target.checked })"
        />
        <span>Только просроченные</span>
      </label>
    </div>
  </section>
</template>

<style scoped>
.filters {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.filters__row {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

@media (min-width: 768px) {
  .filters__row {
    flex-direction: row;
    align-items: flex-end;
  }
}

.filters__block {
  display: flex;
  flex-direction: column;
  gap: 6px;
  flex: 1;
  font-weight: 600;
}

input,
select {
  border: 1px solid #cbd5f5;
  border-radius: 12px;
  padding: 10px 12px;
  font: inherit;
  background-color: #f8fafc;
}

.priorities {
  border-top: 1px solid rgba(15, 23, 42, 0.08);
  padding-top: 16px;
}

.filters__title {
  font-weight: 600;
}

.pill-group {
  display: flex;
  flex-wrap: wrap;
  gap: 8px;
}

.pill {
  background-color: rgba(148, 163, 184, 0.18);
  color: #0f172a;
  border-radius: 999px;
  padding: 8px 14px;
  font-weight: 600;
  border: 1px solid transparent;
}

.pill--active {
  background-color: rgba(59, 130, 246, 0.18);
  border-color: rgba(59, 130, 246, 0.4);
  color: #1d4ed8;
}

.filters__toggle {
  display: flex;
  align-items: center;
  gap: 8px;
  font-weight: 600;
}
</style>

