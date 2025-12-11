<script setup>
import { ref } from 'vue'
import { useTaskStore } from '../stores/taskStore'
import { useRouter } from 'vue-router'

const taskStore = useTaskStore()
const router = useRouter()
const newTaskInput = ref('')

const addNewTask = () => {
  if (newTaskInput.value.trim()) {
    taskStore.addTask(newTaskInput.value)
    newTaskInput.value = ''
  }
}

const logout = () => {
  localStorage.removeItem('user')
  router.push('/login')
}
</script>

<template>
  <div class="min-h-screen bg-gray-50">
    <nav class="bg-white shadow p-4 flex justify-between items-center">
      <h1 class="text-xl font-bold text-blue-600">TaskManager</h1>
      <button @click="logout" class="text-gray-600 hover:text-red-500 text-sm font-medium">Déconnexion</button>
    </nav>

    <main class="max-w-2xl mx-auto mt-10 p-4">
      <div class="flex gap-2 mb-8">
        <input 
          v-model="newTaskInput" 
          @keyup.enter="addNewTask"
          type="text" 
          placeholder="Nouvelle tâche..." 
          class="flex-1 p-3 border rounded-lg shadow-sm focus:ring-2 focus:ring-blue-500 outline-none"
        />
        <button 
          @click="addNewTask"
          class="bg-blue-600 text-white px-6 py-2 rounded-lg hover:bg-blue-700 shadow-md transition"
        >
          Ajouter
        </button>
      </div>

      <ul class="space-y-3">
        <li 
          v-for="task in taskStore.tasks" 
          :key="task.id" 
          class="bg-white p-4 rounded-lg shadow flex justify-between items-center group"
        >
          <div class="flex items-center gap-3">
            <input 
              type="checkbox" 
              :checked="task.completed" 
              @change="taskStore.toggleTask(task.id)"
              class="w-5 h-5 text-blue-600 rounded focus:ring-blue-500"
            />
            <span 
              :class="{'line-through text-gray-400': task.completed, 'text-gray-800': !task.completed}"
              class="text-lg transition-colors"
            >
              {{ task.title }}
            </span>
          </div>
          
          <button 
            @click="taskStore.removeTask(task.id)"
            class="text-red-400 hover:text-red-600 opacity-0 group-hover:opacity-100 transition-opacity"
          >
            Supprimer
          </button>
        </li>
      </ul>
    </main>
  </div>
</template>