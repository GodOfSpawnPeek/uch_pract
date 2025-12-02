<script setup>
/**
 * TaskTracker ties everything together: it loads data (seed JSON + localStorage),
 * handles filtering/sorting logic and orchestrates child components.
 */
import { ref, computed, onMounted, watch } from 'vue'
import TaskForm from './TaskForm.vue'
import TaskFilters from './TaskFilters.vue'
import TaskList from './TaskList.vue'
import seedTasks from '../data/tasks.json'
import { readTasks, saveTasks } from '../services/storageService'
import { isOverdue } from '../utils/date'

const tasks = ref([])
const filters = ref({
  search: '',
  status: 'all',
  priorities: [],
  showOnlyOverdue: false,
  sort: 'dueDate',
})

const notifications = ref({
  type: '',
  message: '',
})

onMounted(() => {
  const stored = readTasks()
  tasks.value = stored ?? seedTasks
  if (!stored) {
    notifications.value = {
      type: 'info',
      message: 'Загружены демонстрационные задачи из JSON.',
    }
  }
})

watch(
  tasks,
  (next) => {
    saveTasks(next)
  },
  { deep: true }
)

const stats = computed(() => {
  const total = tasks.value.length
  const done = tasks.value.filter((task) => task.status === 'done').length
  const overdue = tasks.value.filter((task) => isOverdue(task.dueDate) && task.status !== 'done').length
  return { total, done, overdue }
})

const filteredTasks = computed(() => {
  let result = [...tasks.value]

  if (filters.value.search.trim()) {
    const query = filters.value.search.trim().toLowerCase()
    result = result.filter(
      (task) =>
        task.title.toLowerCase().includes(query) ||
        task.description.toLowerCase().includes(query)
    )
  }

  if (filters.value.status !== 'all') {
    result = result.filter((task) => task.status === filters.value.status)
  }

  if (filters.value.priorities.length) {
    result = result.filter((task) =>
      filters.value.priorities.includes(task.priority)
    )
  }

  if (filters.value.showOnlyOverdue) {
    result = result.filter((task) => isOverdue(task.dueDate) && task.status !== 'done')
  }

  const sorters = {
    dueDate: (a, b) => new Date(a.dueDate) - new Date(b.dueDate),
    createdAt: (a, b) => new Date(b.createdAt) - new Date(a.createdAt),
    priority: (a, b) => priorityRank(a.priority) - priorityRank(b.priority),
    status: (a, b) => a.status.localeCompare(b.status),
  }

  return result.sort(sorters[filters.value.sort])
})

function priorityRank(priority) {
  const order = { high: 0, medium: 1, low: 2 }
  return order[priority] ?? 3
}

function addTask(payload) {
  const newTask = {
    id: crypto.randomUUID ? crypto.randomUUID() : String(Date.now()),
    title: payload.title,
    description: payload.description,
    dueDate: payload.dueDate,
    priority: payload.priority,
    status: 'pending',
    createdAt: new Date().toISOString(),
  }
  tasks.value = [newTask, ...tasks.value]
  notifications.value = {
    type: 'success',
    message: `Задача «${newTask.title}» добавлена.`,
  }
}

function updateTask(id, status) {
  tasks.value = tasks.value.map((task) =>
    task.id === id ? { ...task, status } : task
  )
}

function removeTask(id) {
  const taskToDelete = tasks.value.find((task) => task.id === id)
  tasks.value = tasks.value.filter((task) => task.id !== id)
  if (taskToDelete) {
    notifications.value = {
      type: 'info',
      message: `Задача «${taskToDelete.title}» удалена.`,
    }
  }
}

function updateFilters(nextFilters) {
  filters.value = nextFilters
}
</script>

<template>
  <div class="stack gap-xl">
    <header class="hero card">
      <div>
        <p class="chip chip--secondary">Task Tracker</p>
        <h1>Модуль управления задачами</h1>
        <p class="subtitle">
          Добавляйте, фильтруйте и контролируйте задачи в одном месте. Данные
          сохраняются в LocalStorage, поэтому ничего не потеряется после
          обновления страницы.
        </p>
      </div>
      <dl class="hero__stats">
        <div>
          <dt>Всего</dt>
          <dd>{{ stats.total }}</dd>
        </div>
        <div>
          <dt>Завершено</dt>
          <dd>{{ stats.done }}</dd>
        </div>
        <div>
          <dt>Просрочено</dt>
          <dd>{{ stats.overdue }}</dd>
        </div>
      </dl>
    </header>

    <transition name="fade">
      <p v-if="notifications.message" class="notification" :class="`notification--${notifications.type}`">
        {{ notifications.message }}
      </p>
    </transition>

    <TaskForm @create="addTask" />
    <TaskFilters :filters="filters" @update:filters="updateFilters" />
    <TaskList
      :tasks="filteredTasks"
      @update-task="updateTask"
      @remove-task="removeTask"
    />
  </div>
</template>

<style scoped>
.gap-xl {
  gap: 24px;
}

.hero {
  display: flex;
  flex-direction: column;
  gap: 16px;
}

.hero__stats {
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(120px, 1fr));
  gap: 12px;
  margin: 0;
}

dt {
  font-size: 0.85rem;
  color: #475569;
}

dd {
  margin: 4px 0 0;
  font-size: 1.6rem;
  font-weight: 700;
}

.subtitle {
  margin: 0;
  color: #475569;
  max-width: 600px;
}

.notification {
  padding: 12px 16px;
  border-radius: 12px;
  font-weight: 600;
}

.notification--success {
  background-color: rgba(34, 197, 94, 0.18);
  color: #15803d;
}

.notification--info {
  background-color: rgba(59, 130, 246, 0.18);
  color: #1d4ed8;
}

.chip {
  display: inline-flex;
  padding: 4px 10px;
  border-radius: 999px;
  font-size: 0.75rem;
  font-weight: 600;
  text-transform: uppercase;
  letter-spacing: 0.08em;
}

.chip--secondary {
  background-color: rgba(96, 165, 250, 0.18);
  color: #1d4ed8;
}

.fade-enter-active,
.fade-leave-active {
  transition: opacity 0.3s ease;
}
.fade-enter-from,
.fade-leave-to {
  opacity: 0;
}
</style>

