import { createRouter, createWebHistory } from 'vue-router'

// 1. Importamos las vistas (las páginas principales)
import HomeView from '../views/HomeView.vue'
import DetalleView from '../views/DetalleView.vue'
import ConfigView from '../views/ConfigView.vue'
import CrearMascotaView from '../views/CrearMascotaView.vue'

const routes = [
  {
    path: '/',
    name: 'home',
    component: HomeView,
    meta: { title: 'Mis Mascotas' }
  },
  {
    path: '/nueva',
    name: 'nueva',
    component: CrearMascotaView,
    meta: { title: 'Cargar Mascota' }
  },
  {
    // El :id permite que la URL sea /mascota/1, /mascota/2, etc.
    path: '/mascota/:id',
    name: 'detalle',
    component: DetalleView,
    props: true, // Permite pasar el ID directamente como prop al componente
    meta: { title: 'Detalle de Mascota' }
  },
  {
    path: '/config',
    name: 'config',
    component: ConfigView,
    meta: { title: 'Ajustes' }
  },
  {
    path: '/about',
    name: 'about',
    component: () => import('../views/AboutView.vue'),
    meta: { title: 'Estadísticas' }
  },
  {
    // Ruta para manejar errores 404 (opcional pero profesional)
    path: '/:pathMatch(.*)*',
    redirect: '/'
  }
]

const router = createRouter({
  // Usa el historial del navegador para que funcionen las flechas atrás/adelante
  history: createWebHistory(process.env.BASE_URL),
  routes,
  // Al cambiar de página, siempre vuelve arriba de todo
  scrollBehavior() {
    return { top: 0 }
  }
})

// Opcional: Cambia el título de la pestaña del navegador automáticamente
router.beforeEach((to, from, next) => {
  document.title = to.meta.title || 'Mascota App'
  next()
})

export default router