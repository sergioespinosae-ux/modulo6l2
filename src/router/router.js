import { createRouter, createWebHistory } from 'vue-router'
import HomeView from './views/HomeView.vue'
import SettingsView from './views/SettingsView.vue'

const routes = [
  { path: '/', component: HomeView },          // Página principal (tu tarjeta)
  { path: '/config', component: SettingsView } // Nueva página de ajustes
]

const router = createRouter({
  history: createWebHistory(),
  routes
})

export default router