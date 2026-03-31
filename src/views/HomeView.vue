<template>
  <div class="home-container">
    <!-- Barra de Herramientas -->
    <div class="toolbar">
      <input v-model="busqueda" placeholder="🔍 Buscar por nombre..." class="search-input">
      
      <select v-model="filtroTipo" class="type-select">
        <option value="Todos">🐾 Todos</option>
        <option value="Perro">🐶 Perros</option>
        <option value="Gato">🐱 Gatos</option>
      </select>
    </div>

    <!-- Mensaje si no hay resultados -->
    <p v-if="mascotasFiltradas.length === 0" class="no-results">
      No encontramos mascotas que coincidan con tu búsqueda. 
    </p>

    <!-- Lista Filtrada -->
    <div class="grid-layout">
      <MascotaCard 
        v-for="animal in mascotasFiltradas" 
        :key="animal.id" 
        :mascota="animal" 
        @eliminar="borrarMascota"
      />
    </div>
  </div>
</template>

<script setup>
import { ref, computed, onMounted } from 'vue';
import { MIS_MASCOTAS } from '../data/mascotas';
import MascotaCard from '../components/MascotaCard.vue';

// 1. Estados para los filtros
const busqueda = ref("");
const filtroTipo = ref("Todos");
const mascotasLocales = ref([]);
const mascotasBorradas = ref([]);

onMounted(() => {
  mascotasLocales.value = JSON.parse(localStorage.getItem('mis_mascotas') || '[]');
  mascotasBorradas.value = JSON.parse(localStorage.getItem('mascotas_borradas') || '[]');
});

// 2. Propiedad Computada: La magia del filtrado
const mascotasFiltradas = computed(() => {
  // Combinamos las listas priorizando las de LocalStorage
  const idsLocales = mascotasLocales.value.map(m => m.id);
  const todasSinDuplicados = [
    ...mascotasLocales.value,
    ...MIS_MASCOTAS.filter(m => !idsLocales.includes(m.id))
  ];
  
  // Aplicamos borrado (por ID)
  const todasFiltradasPorBorrado = todasSinDuplicados.filter(m => !mascotasBorradas.value.includes(m.id));
  
  // Finalmente filtramos por búsqueda y tipo
  return todasFiltradasPorBorrado.filter(m => {
    const coincideNombre = m.nombre.toLowerCase().includes(busqueda.value.toLowerCase());
    const coincideTipo = filtroTipo.value === "Todos" || m.tipo === filtroTipo.value;
    return coincideNombre && coincideTipo;
  });
});

// 3. Método para borrar mascota
const borrarMascota = (id) => {
  const indexLocal = mascotasLocales.value.findIndex(m => m.id === id);
  if (indexLocal !== -1) {
    mascotasLocales.value.splice(indexLocal, 1);
    localStorage.setItem('mis_mascotas', JSON.stringify(mascotasLocales.value));
  } else {
    // Si es una predeterminada, guardamos su ID para ocultarla
    if (!mascotasBorradas.value.includes(id)) {
      mascotasBorradas.value.push(id);
      localStorage.setItem('mascotas_borradas', JSON.stringify(mascotasBorradas.value));
    }
  }
};
</script>

<style scoped>
.toolbar {
  display: flex;
  gap: 15px;
  margin-bottom: 2rem;
  padding: 0 2rem;
  justify-content: center;
}

.search-input, .type-select {
  padding: 12px;
  border-radius: 12px;
  border: 2px solid #e2e8f0;
  font-size: 1rem;
}

.search-input { flex-grow: 1; max-width: 400px; }

.grid-layout {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(200px, 1fr));
  gap: 1.5rem;
  padding: 0 1.5rem;
}

.no-results { text-align: center; color: #64748b; margin-top: 3rem; }
</style>