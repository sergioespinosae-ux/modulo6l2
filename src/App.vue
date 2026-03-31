<script setup>
import { onMounted } from 'vue';

onMounted(() => {
    if (localStorage.getItem('modo_oscuro') === 'true') {
        document.body.classList.add('dark-mode');
    }
});
</script>

<template>
  <div id="layout">
    <header>
      <nav>
    <!-- router-link evita que la página se recargue (es súper rápido) -->
    <router-link to="/">Inicio</router-link>
    <router-link to="/nueva">Cargar Mascota</router-link>
    <router-link to="/about">Estadísticas</router-link>
    <router-link to="/config">Ajustes</router-link>
  </nav>
    </header>

    <!-- Aquí Vue Router "inyecta" el componente según la URL -->
    <main class="container">
      <router-view />
    </main>
  </div>
</template>

<style>
/* Animación suave entre páginas */
.fade-enter-active, .fade-leave-active { transition: opacity 0.3s ease; }
.fade-enter-from, .fade-leave-to { opacity: 0; }

#layout { max-width: 1200px; margin: 0 auto; }
nav { display: flex; gap: 20px; padding: 20px; background: white; }
.router-link-active { color: #4f46e5; font-weight: bold; } /* Se activa sola */
</style>
