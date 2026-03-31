<template>
  <div class="container config-view">
    <h1>Ajustes de la App</h1>
    <p>Esta es la página de configuración de Mis Mascotas. Aquí podrás personalizar tu experiencia en el futuro.</p>
    
    <div class="card animate-in">
        <h3> Preferencias Visuales </h3>
        <label>
            <input type="checkbox" v-model="modoOscuro" @change="toggleDarkMode" /> Activar Modo Oscuro
        </label>
    </div>
    
    <div class="card animate-in" style="margin-top: 20px;">
        <h3> Privacidad y Datos </h3>
        <p style="color: #64748b; font-size: 14px; margin-bottom: 10px;">Eliminará todas las mascotas creadas y restaurará las mascotas por defecto de la aplicación.</p>
        <button class="btn-danger" @click="borrarDatos">Restaurar aplicación (Borrar datos)</button>
    </div>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue';

const modoOscuro = ref(false);

onMounted(() => {
    modoOscuro.value = localStorage.getItem('modo_oscuro') === 'true';
});

const toggleDarkMode = () => {
    localStorage.setItem('modo_oscuro', modoOscuro.value);
    if (modoOscuro.value) {
        document.body.classList.add('dark-mode');
    } else {
        document.body.classList.remove('dark-mode');
    }
};

const borrarDatos = () => {
    if (window.confirm('¿Estás seguro de que quieres borrar todas tus mascotas personalizadas y volver al estado inicial de fábrica? Esta acción no se puede deshacer.')) {
        localStorage.removeItem('mis_mascotas');
        localStorage.removeItem('mascotas_borradas');
        window.location.href = '/'; // Recarga y limpia la app
    }
};
</script>

<style scoped>
.config-view {
  padding: 2rem;
  max-width: 800px;
  margin: auto;
}
.card {
    padding: 20px;
    background: #f8fafc;
    border-radius: 12px;
    box-shadow: 0 4px 6px rgba(0, 0, 0, 0.05);
}
.btn-danger {
    margin-top: 10px;
    padding: 10px 15px;
    background-color: #ef4444;
    color: white;
    border: none;
    border-radius: 8px;
    cursor: pointer;
}
.btn-danger:hover {
    background-color: #dc2626;
}
</style>
