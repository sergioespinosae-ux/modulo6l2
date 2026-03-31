<template>
  <div v-if="datosMascota">
    <h1>Ficha de la Mascota #{{ idMascota }}</h1>
    <!-- Aquí reutilizas tu diseño de tarjeta -->
  </div>
</template>

<script setup>
import { useRoute } from 'vue-router'
import { ref, onMounted } from 'vue'

const route = useRoute()
const idMascota = route.params.id // Aquí capturamos el "1", "2", etc.
const datosMascota = ref(null)

onMounted(() => {
  // Aquí podrías buscar en un array o API usando el idMascota
  console.log("Cargando datos para la mascota ID:", idMascota)
})
</script>

<style scoped></style>
