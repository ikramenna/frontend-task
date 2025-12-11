<script setup>
import { useRouter } from 'vue-router'

const router = useRouter()
// Pour l'exemple, l'inscription redirige juste vers le login
const handleRegister = () => {
  alert("Compte créé avec succès !")
  router.push('/login')
}
</script>

<template>
  <div class="flex min-h-screen items-center justify-center bg-gray-100">
    <div class="w-full max-w-md bg-white p-8 rounded-lg shadow-md">
      <h2 class="text-2xl font-bold text-center text-gray-800 mb-6">Inscription</h2>
      
      <form @submit.prevent="handleRegister" class="space-y-4">
        <div>
          <label class="block text-gray-700">Nom complet</label>
          <input type="text" class="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500" required />
        </div>
        <div>
          <label class="block text-gray-700">Email</label>
          <input type="email" class="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500" required />
        </div>
        <div>
          <label class="block text-gray-700">Mot de passe</label>
          <input type="password" class="w-full px-4 py-2 border rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500" required />
        </div>

        <button type="submit" class="w-full bg-green-600 text-white py-2 rounded-lg hover:bg-green-700 transition">Créer mon compte</button>
      </form>

      <p class="mt-4 text-center text-sm">
        Déjà un compte ? <RouterLink to="/login" class="text-green-600 hover:underline">Se connecter</RouterLink>
      </p>
    </div>
  </div>
</template>