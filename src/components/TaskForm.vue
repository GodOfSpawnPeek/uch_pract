<script setup>
/**
 * TaskForm collects user input and validates it before emitting
 * a normalized payload to the parent component.
 */
import { reactive, computed } from 'vue'

const emit = defineEmits(['create'])

const initialState = () => ({
  title: '',
  description: '',
  dueDate: '',
  priority: 'medium',
})

const form = reactive(initialState())
const errors = reactive({})

const isFormEmpty = computed(() =>
  !form.title && !form.description && !form.dueDate && !form.priority
)

function validate() {
  errors.title = form.title.trim().length < 3 ? 'Минимум 3 символа.' : ''
  errors.description =
    form.description.trim().length < 10 ? 'Минимум 10 символов.' : ''
  errors.dueDate = form.dueDate ? '' : 'Выберите дату.'
  errors.priority = form.priority ? '' : 'Выберите приоритет.'

  const hasPastDate =
    form.dueDate && new Date(form.dueDate) < new Date().setHours(0, 0, 0, 0)
  if (hasPastDate) {
    errors.dueDate = 'Дата должна быть сегодня или позже.'
  }

  return !Object.values(errors).some(Boolean)
}

function reset() {
  Object.assign(form, initialState())
}

function handleSubmit() {
  if (!validate()) return

  emit('create', {
    title: form.title.trim(),
    description: form.description.trim(),
    dueDate: form.dueDate,
    priority: form.priority,
  })
  reset()
}
</script>

<template>
  <section class="card stack">
    <header class="form-header">
      <div>
        <p class="chip chip--secondary">Новая задача</p>
        <h2>Добавление задачи</h2>
        <p class="subtitle">
          Укажите ключевые параметры задачи — их всегда можно поменять позже.
        </p>
      </div>


    </header>

    <form class="grid" @submit.prevent="handleSubmit" novalidate>
      <label>
        <span>Название</span>
        <input
          v-model="form.title"
          type="text"
          placeholder="Например, подготовить презентацию"
        />
        <small v-if="errors.title" class="error">{{ errors.title }}</small>
      </label>

      <label class="full-width">
        <span>Описание</span>
        <textarea
          v-model="form.description"
          rows="3"
          placeholder="Кратко опишите суть задачи"
        ></textarea>
        <small v-if="errors.description" class="error">{{
          errors.description
        }}</small>
      </label>

      <label>
        <span>Срок</span>
        <input v-model="form.dueDate" type="date" />
        <small v-if="errors.dueDate" class="error">{{ errors.dueDate }}</small>
      </label>

      <label>
        <span>Приоритет</span>
        <select v-model="form.priority">
          <option value="high">Высокий</option>
          <option value="medium">Средний</option>
          <option value="low">Низкий</option>
        </select>
        <small v-if="errors.priority" class="error">{{
          errors.priority
        }}</small>
      </label>

      <div class="full-width align-end">
        <button type="submit" class="primary">Добавить задачу</button>
      </div>
    </form>
  </section>
</template>

<style scoped>
.form-header {
  display: flex;
  flex-direction: column;
  gap: 12px;
}

@media (min-width: 640px) {
  .form-header {
    flex-direction: row;
    justify-content: space-between;
    align-items: flex-start;
  }
}

.subtitle {
  margin: 4px 0 0;
  color: #475569;
  font-size: 0.95rem;
}

.grid {
  display: grid;
  gap: 16px;
  grid-template-columns: repeat(auto-fit, minmax(220px, 1fr));
}

.full-width {
  grid-column: 1 / -1;
}

label {
  display: flex;
  flex-direction: column;
  gap: 6px;
  font-weight: 600;
}

input,
select,
textarea {
  border: 1px solid #cbd5f5;
  border-radius: 12px;
  padding: 10px 12px;
  font: inherit;
  background-color: #f8fafc;
}

textarea {
  resize: vertical;
}

.primary {
  background-color: #2563eb;
  color: #fff;
  box-shadow: 0 8px 18px rgba(37, 99, 235, 0.3);
}


.align-end {
  display: flex;
  justify-content: flex-end;
}

.chip {
  display: inline-flex;
  padding: 4px 10px;
  border-radius: 999px;
  font-size: 0.75rem;
  font-weight: 600;
  letter-spacing: 0.02em;
  text-transform: uppercase;
}

.chip--secondary {
  background-color: rgba(59, 130, 246, 0.18);
  color: #1d4ed8;
}

.error {
  color: #dc2626;
  font-weight: 500;
}
</style>

