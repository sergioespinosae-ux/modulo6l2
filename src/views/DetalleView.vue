<template>
  <div v-if="mascota" class="container detalle-view">
    <router-link to="/" class="btn-back">⬅️ Volver al listado</router-link>
    
    <div class="card animate-in detail-card">
      <div class="header-detalle">
          <div class="photo-container">
            <img :src="obtenerFoto(mascota)" class="perfil-img" />
            <div class="photo-overlay" v-if="!mascota.foto">
              <span>{{ mascota.tipo }}</span>
            </div>
          </div>
          <div class="info-principal">
              <h1>{{ mascota.nombre }}</h1>
              <div class="badges-row">
                <span class="badge type-badge">{{ mascota.tipo }}</span>
                <span v-if="mascota.vacunado" class="badge badge-vacunado">✅ Vacunado</span>
                <span v-else class="badge badge-pendiente">⚠️ Pendiente de vacuna</span>
                <span class="badge badge-edad">🎂 {{ mascota.edad }} años</span>
                
                <!-- Resumen de características en la cabecera -->
                <span v-for="(rasgo, index) in mascota.caracteristicas" :key="'badge-'+index" class="badge-rasgo">
                  {{ rasgo }}
                </span>
              </div>
          </div>
      </div>

      <hr class="separator">

      <div class="edit-section">
        <h3>Editar Información</h3>
        <div class="form-grid">
          <div class="form-group">
            <label>Nombre:</label>
            <input type="text" v-model="mascota.nombre" placeholder="Nombre de la mascota" />
          </div>
          
          <div class="form-group">
            <label>Edad:</label>
            <input type="number" v-model="mascota.edad" min="0" />
          </div>

          <div class="form-group">
            <label>Tipo:</label>
            <select v-model="mascota.tipo">
              <option value="Perro">🐶 Perro</option>
              <option value="Gato">🐱 Gato</option>
              <option value="Otro">🐾 Otro</option>
            </select>
          </div>

          <div class="form-group">
            <label>Estado de Vacunación:</label>
            <div class="vaccine-toggle">
              <button 
                :class="['btn-toggle', { active: mascota.vacunado }]" 
                @click="mascota.vacunado = true"
              >✅ Vacunado</button>
              <button 
                :class="['btn-toggle', { active: !mascota.vacunado, alert: !mascota.vacunado }]" 
                @click="mascota.vacunado = false"
              >⚠️ Pendiente</button>
            </div>
            <p v-if="!mascota.vacunado" class="vaccine-hint">
              💡 Recuerda marcar como vacunado una vez completado el protocolo.
            </p>
          </div>
        </div>

        <div class="form-group full-width">
          <label>Foto (URL):</label>
          <input type="text" v-model="mascota.foto" placeholder="Pega una URL de imagen" />
        </div>

        <div class="characteristics-section">
          <h3>Características / Observaciones</h3>
          
          <!-- Cuadrícula de tiqueo (checkboxes) -->
          <div class="checkbox-grid">
            <label v-for="(opcion, idx) in opcionesCaracteristicas" :key="idx" class="checkbox-option">
              <input type="checkbox" :value="opcion" v-model="mascota.caracteristicas" />
              {{ opcion }}
            </label>
          </div>

          <!-- Listado de rasgos personalizados (los que no están en el grid) -->
          <div class="features-tags" v-if="caracteristicasPersonalizadas.length > 0">
            <div v-for="(rasgo, index) in caracteristicasPersonalizadas" :key="'cust-'+index" class="feature-tag-edit">
              <span>{{ rasgo }}</span>
              <button @click="eliminarRasgo(rasgo)" class="btn-remove">×</button>
            </div>
          </div>

          <div class="add-feature">
            <input 
              v-model="nuevoRasgo" 
              @keyup.enter="agregarRasgo" 
              placeholder="Nueva característica personalizada..."
            />
            <button @click="agregarRasgo" class="btn-add">+</button>
          </div>
        </div>
      </div>

      <div class="actions-row">
        <button @click="guardar" class="btn-save" :disabled="guardando">
          {{ guardando ? 'Guardando...' : '💾 Guardar Cambios' }}
        </button>
        <button @click="confirmarEliminar" class="btn-delete-action">
          🗑️ Eliminar Perfil
        </button>
      </div>

      <transition name="fade">
        <div v-if="mensajeExito" class="success-toast">
          {{ mensajeExito }}
        </div>
      </transition>
    </div>
  </div>
  <div v-else class="loading">
    <p>Cargando información de mascota...</p>
  </div>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue';
import { useRoute, useRouter } from 'vue-router';
import { MIS_MASCOTAS } from '../data/mascotas';

import fotoPerro from '../assets/Perro.png';
import fotoGato from '../assets/Gato.png';
import fotoLogo from '../assets/logo.png';

const route = useRoute();
const router = useRouter();
const mascota = ref(null);
const nuevoRasgo = ref('');
const guardando = ref(false);
const mensajeExito = ref('');

const opcionesCaracteristicas = ["Amigable", "Juguetón", "Dormilón", "Guardián", "Independiente", "Glotón", "Cariñoso", "Tranquilo"];

const caracteristicasPersonalizadas = computed(() => {
    if (!mascota.value || !mascota.value.caracteristicas) return [];
    return mascota.value.caracteristicas.filter(c => !opcionesCaracteristicas.includes(c));
});

const obtenerFoto = (m) => {
    if (m.foto) return m.foto;
    if (m.tipo === 'Perro') return fotoPerro;
    if (m.tipo === 'Gato') return fotoGato;
    return fotoLogo;
};

onMounted(() => {
  const id = route.params.id;
  const listaGuardada = JSON.parse(localStorage.getItem('mis_mascotas') || '[]');
  const listaCompleta = [...listaGuardada, ...MIS_MASCOTAS];
  
  const encontrada = listaCompleta.find(m => m.id == id);
  if (encontrada) {
    mascota.value = JSON.parse(JSON.stringify(encontrada));
    // Asegurar que caracteristicas sea un array
    if (!mascota.value.caracteristicas) mascota.value.caracteristicas = [];
  } else {
    router.push('/');
  }
});

const agregarRasgo = () => {
    const rasgo = nuevoRasgo.value.trim();
    if (rasgo !== "") {
        if (!mascota.value.caracteristicas) mascota.value.caracteristicas = [];
        if (!mascota.value.caracteristicas.includes(rasgo)) {
          mascota.value.caracteristicas.push(rasgo);
        }
        nuevoRasgo.value = "";
    }
};

const eliminarRasgo = (rasgo) => {
    const index = mascota.value.caracteristicas.indexOf(rasgo);
    if (index > -1) {
      mascota.value.caracteristicas.splice(index, 1);
    }
};

const guardar = () => {
  guardando.value = true;
  const todasLasMascotas = JSON.parse(localStorage.getItem('mis_mascotas') || '[]');
  const index = todasLasMascotas.findIndex(m => m.id == mascota.value.id);
  
  if (index !== -1) {
    todasLasMascotas[index] = mascota.value;
  } else {
    todasLasMascotas.push(mascota.value);
  }
  
  localStorage.setItem('mis_mascotas', JSON.stringify(todasLasMascotas));
  
  setTimeout(() => {
    guardando.value = false;
    mensajeExito.value = '¡Cambios guardados correctamente!';
    setTimeout(() => mensajeExito.value = '', 3000);
  }, 500);
};

const confirmarEliminar = () => {
    if (confirm(`¿Estás seguro de que quieres eliminar a ${mascota.value.nombre}?`)) {
        const todasLasMascotas = JSON.parse(localStorage.getItem('mis_mascotas') || '[]');
        const nuevaLista = todasLasMascotas.filter(m => m.id != mascota.value.id);
        localStorage.setItem('mis_mascotas', JSON.stringify(nuevaLista));
        router.push('/');
    }
}
</script>

<style scoped>
.detalle-view {
  padding: 2rem 1rem;
  max-width: 800px;
  margin: 0 auto;
}

.btn-back {
  display: inline-block;
  text-decoration: none;
  color: #64748b;
  font-weight: 500;
  margin-bottom: 20px;
  transition: color 0.2s;
}

.btn-back:hover {
  color: #4f46e5;
}

.detail-card {
  background: white;
  border-radius: 20px;
  padding: 30px;
  box-shadow: 0 10px 25px rgba(0,0,0,0.05);
  position: relative;
}

.header-detalle {
  display: flex;
  align-items: center;
  gap: 30px;
  margin-bottom: 25px;
}

@media (max-width: 600px) {
  .header-detalle {
    flex-direction: column;
    text-align: center;
  }
}

.photo-container {
  position: relative;
  width: 150px;
  height: 150px;
  flex-shrink: 0;
}

.perfil-img {
  width: 100%;
  height: 100%;
  border-radius: 50%;
  object-fit: cover;
  border: 4px solid #f8fafc;
  box-shadow: 0 4px 15px rgba(0,0,0,0.1);
}

.info-principal h1 {
  margin: 0 0 10px 0;
  font-size: 2rem;
  color: #1e293b;
}

.badges-row {
  display: flex;
  flex-wrap: wrap;
  gap: 10px;
}

@media (max-width: 600px) {
  .badges-row {
    justify-content: center;
  }
}

.badge {
  padding: 6px 12px;
  border-radius: 100px;
  font-size: 0.85rem;
  font-weight: 600;
}

.type-badge { background: #e0e7ff; color: #4338ca; }
.badge-vacunado { background: #dcfce7; color: #166534; }
.badge-pendiente { background: #fee2e2; color: #991b1b; }
.badge-edad { background: #f1f5f9; color: #475569; }

.separator {
  margin: 30px 0;
  border: 0;
  border-top: 1px solid #f1f5f9;
}

.edit-section h3 {
  margin-bottom: 20px;
  color: #475569;
  font-size: 1.2rem;
}

.form-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 20px;
  margin-bottom: 20px;
}

@media (max-width: 600px) {
  .form-grid {
    grid-template-columns: 1fr;
  }
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.form-group label {
  font-weight: 600;
  font-size: 0.9rem;
  color: #64748b;
}

.form-group input, .form-group select {
  padding: 12px;
  border: 1px solid #e2e8f0;
  border-radius: 10px;
  font-size: 1rem;
  transition: border-color 0.2s, box-shadow 0.2s;
}

.form-group input:focus, .form-group select:focus {
  outline: none;
  border-color: #4f46e5;
  box-shadow: 0 0 0 3px rgba(79, 70, 229, 0.1);
}

.full-width {
  grid-column: 1 / -1;
  margin-bottom: 20px;
}

.vaccine-toggle {
  display: flex;
  gap: 10px;
}

.btn-toggle {
  flex: 1;
  padding: 10px;
  border: 2px solid #e2e8f0;
  background: white;
  border-radius: 10px;
  cursor: pointer;
  font-weight: 600;
  transition: all 0.2s;
  color: #64748b;
}

.btn-toggle.active {
  border-color: #22c55e;
  background: #f0fdf4;
  color: #166534;
}

.btn-toggle.active.alert {
  border-color: #ef4444;
  background: #fef2f2;
  color: #991b1b;
}

.vaccine-hint {
  font-size: 0.8rem;
  color: #64748b;
  margin: 5px 0 0 0;
}

.characteristics-section {
  margin-top: 30px;
}

/* Sincronización exacta con CrearMascotaView */
.checkbox-grid {
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 10px;
  background: #f8fafc;
  padding: 15px;
  border-radius: 8px;
  border: 1px solid #e2e8f0;
  margin-bottom: 15px;
}

.checkbox-option {
  display: flex;
  align-items: center;
  gap: 8px;
  cursor: pointer;
  font-size: 15px;
  color: #1e293b;
}

.checkbox-option input {
  width: 18px;
  height: 18px;
  cursor: pointer;
  accent-color: #4f46e5;
}

.features-tags {
  display: flex;
  flex-direction: column;
  gap: 6px;
  margin-bottom: 15px;
  list-style: none;
  padding: 0;
}

.feature-tag-edit {
  display: flex;
  justify-content: space-between;
  align-items: center;
  background: #f1f5f9;
  padding: 8px 12px;
  border-radius: 8px;
  font-size: 14px;
}

.btn-remove {
  background: #fee2e2;
  color: #ef4444;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-weight: bold;
  padding: 4px 8px;
}

.btn-remove:hover {
  background: #fca5a5;
}

.add-feature {
  display: flex;
  gap: 10px;
}

.add-feature input {
  flex: 1;
  padding: 10px;
  border: 1px solid #e2e8f0;
  border-radius: 8px;
}

.add-feature .btn-add {
  background: #4f46e5;
  color: white;
  border: none;
  width: 40px;
  border-radius: 8px;
  font-size: 1.5rem;
  cursor: pointer;
}

.actions-row {
  margin-top: 40px;
  display: flex;
  gap: 15px;
}

@media (max-width: 600px) {
  .actions-row {
    flex-direction: column;
  }
}

.btn-save {
  flex: 2;
  background: #4f46e5;
  color: white;
  padding: 15px;
  border: none;
  border-radius: 12px;
  font-size: 1.1rem;
  font-weight: bold;
  cursor: pointer;
  transition: background 0.2s, transform 0.1s;
}

.btn-save:hover:not(:disabled) {
  background: #4338ca;
  transform: translateY(-2px);
}

.btn-save:active {
  transform: translateY(0);
}

.btn-save:disabled {
  opacity: 0.7;
  cursor: not-allowed;
}

.btn-delete-action {
  flex: 1;
  background: white;
  color: #ef4444;
  border: 2px solid #fee2e2;
  padding: 15px;
  border-radius: 12px;
  font-size: 1rem;
  font-weight: 600;
  cursor: pointer;
  transition: all 0.2s;
}

.btn-delete-action:hover {
  background: #fef2f2;
  border-color: #fca5a5;
}

.success-toast {
  position: absolute;
  bottom: -60px;
  left: 50%;
  transform: translateX(-50%);
  background: #166534;
  color: white;
  padding: 12px 25px;
  border-radius: 100px;
  font-weight: 600;
  box-shadow: 0 4px 15px rgba(0,0,0,0.2);
  z-index: 100;
}

.loading {
  text-align: center;
  padding: 50px;
  color: #64748b;
}

.fade-enter-active, .fade-leave-active {
  transition: opacity 0.5s, transform 0.5s;
}
.fade-enter-from, .fade-leave-to {
  opacity: 0;
  transform: translateX(-50%) translateY(20px);
}
</style>