const STORAGE_KEY = 'task-tracker-items';

/**
 * Reads tasks from localStorage or returns null when nothing is stored.
 */
export function readTasks() {
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY);
    return raw ? JSON.parse(raw) : null;
  } catch (error) {
    console.error('Не удалось загрузить задачи из localStorage', error);
    return null;
  }
}

/**
 * Persists tasks in localStorage with basic error handling.
 * @param {Array} tasks
 */
export function saveTasks(tasks) {
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(tasks));
  } catch (error) {
    console.error('Не удалось сохранить задачи в localStorage', error);
  }
}

