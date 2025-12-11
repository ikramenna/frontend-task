<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'

const router = useRouter()
const email = ref('')
const password = ref('')

const handleLogin = () => {
  // Simulation de login simple
  if(email.value && password.value) {
    localStorage.setItem('user', email.value)
    router.push('/')
  } else {
    alert("Veuillez remplir les champs")
  }
}
</script>

<template>
  <div class="flex min-h-screen items-center justify-center bg-gray-100">
    <div class="w-full max-w-md bg-white p-8 rounded-lg shadow-md">
      <h2 class="text-2xl font-bold text-center text-gray-800 mb-6">Connexion</h2>
      
      <form @submit.prevent="handleLogin" class="space-y-4">
        <div>
          <label class="block text-gray-700">Email</label>
          <input v-model="email" type="email" class="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="exemple@mail.com" required />
        </div>
        
        <div>
          <label class="block text-gray-700">Mot de passe</label>
          <input v-model="password" type="password" class="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500" placeholder="******" required />
        </div>

        <button type="submit" class="w-full bg-blue-600 text-white py-2 rounded-lg hover:bg-blue-700 transition">Se connecter</button>
      </form>

      <p class="mt-4 text-center text-sm">
        Pas de compte ? <RouterLink to="/register" class="text-blue-600 hover:underline">S'inscrire</RouterLink>
      </p>
    </div>
  </div>
</template>