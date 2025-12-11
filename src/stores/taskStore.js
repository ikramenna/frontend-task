import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useTaskStore = defineStore('task', () => {
  // État (State)
  const tasks = ref([
    { id: 1, title: 'Apprendre Vue.js', completed: false },
    { id: 2, title: 'Configurer Tailwind', completed: true },
  ])

  // Actions
  function addTask(title) {
    tasks.value.push({
      id: Date.now(),
      title,
      completed: false
    })
  }

  function removeTask(id) {
    tasks.value = tasks.value.filter(t => t.id !== id)
  }

  function toggleTask(id) {
    const task = tasks.value.find(t => t.id === id)
    if (task) task.completed = !task.completed
  }

  return { tasks, addTask, removeTask, toggleTask }
})