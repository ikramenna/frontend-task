import './assets/main.css' // Ton fichier CSS (Tailwind)

import { createApp } from 'vue'
import { createPinia } from 'pinia'

import App from './App.vue'
import router from './router' // <-- Vérifie que cette ligne existe

const app = createApp(App)

app.use(createPinia())
app.use(router) // <-- C'EST LA LIGNE CRUCIALE QUI MANQUE SOUVENT

app.mount('#app')