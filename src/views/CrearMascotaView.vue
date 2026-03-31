<template>
  <div class="container crear-view">
    <h1>Nueva Mascota</h1>
    <div class="card animate-in form-card">
      <form @submit.prevent="guardarMascota">
        <div class="form-group">
          <label>Nombre:</label>
          <input type="text" v-model="nuevaMascota.nombre" required placeholder="Ej: Firulais" />
        </div>
        
        <div class="form-group">
          <label>Edad (años):</label>
          <input type="number" v-model="nuevaMascota.edad" required min="0" max="40" placeholder="Ej: 2" />
        </div>
        
        <div class="form-group">
          <label>Tipo:</label>
          <select v-model="nuevaMascota.tipo" required>
            <option value="Perro">🐶 Perro</option>
            <option value="Gato">🐱 Gato</option>
            <option value="Otro">🐾 Otro</option>
          </select>
        </div>

        <div class="form-group">
          <label>Estado de Vacunación:</label>
          <select v-model="nuevaMascota.vacunado" required>
            <option :value="true">✅ Vacunado</option>
            <option :value="false">⚠️ Por vacunar</option>
          </select>
        </div>

        <div class="form-group">
          <label>Foto de la mascota (URL o Archivo local):</label>
          <input type="text" v-model="nuevaMascota.foto" placeholder="Pega una URL o ruta local" style="margin-bottom: 10px;" />
          
          <span style="font-size: 14px; color: #64748b; margin-bottom: 5px;">O sube una imagen directamente:</span>
          <input type="file" accept="image/*" @change="cargarImagen" style="border: none; padding: 0;" />
        </div>

        <div class="form-group">
          <label>Características / Observaciones (Elige varias opciones):</label>
          <div class="checkbox-grid">
            <label v-for="(opcion, idx) in opcionesCaracteristicas" :key="idx" class="checkbox-option">
              <input type="checkbox" :value="opcion" v-model="nuevaMascota.caracteristicas" />
              {{ opcion }}
            </label>
          </div>
          
          <div style="margin-top: 10px; display: flex; gap: 8px;">
            <input type="text" v-model="nuevaCaracteristica" @keypress.enter.prevent="agregarRasgo" placeholder="O escribe una personalizada..." style="flex-grow: 1;" />
            <button type="button" @click.prevent="agregarRasgo" class="btn-add-custom">+</button>
          </div>
          
          <ul class="features-list" v-if="caracteristicasPersonalizadas.length > 0">
            <li v-for="(rasgo, index) in caracteristicasPersonalizadas" :key="'cust-'+index">
              {{ rasgo }} 
              <button type="button" class="btn-del" @click="eliminarRasgoPersonalizado(rasgo)" title="Eliminar este rasgo">X</button>
            </li>
          </ul>
        </div>

        <!-- Vista previa de la mascota (muy útil) -->
        <div class="preview-container" style="text-align: center; margin-bottom: 20px;">
          <label style="display: block; font-weight: bold; margin-bottom: 8px;">Vista Previa:</label>
          <img :src="obtenerFoto(nuevaMascota)" style="width: 120px; height: 120px; object-fit: cover; border-radius: 8px; box-shadow: 0 2px 5px rgba(0,0,0,0.1);" />
        </div>

        <button type="submit" class="btn-save">Guardar e Importar</button>
      </form>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue';
import { useRouter } from 'vue-router';

import fotoPerro from '../assets/Perro.png';
import fotoGato from '../assets/Gato.png';
import fotoLogo from '../assets/logo.png';

const router = useRouter();

const nuevaMascota = ref({
  nombre: '',
  edad: 1,
  tipo: 'Perro',
  vacunado: true,
  foto: '',
  caracteristicas: []
});

const nuevaCaracteristica = ref("");
const opcionesCaracteristicas = ["Amigable", "Juguetón", "Dormilón", "Guardián", "Independiente", "Glotón", "Cariñoso", "Tranquilo"];

import { computed } from 'vue';

const caracteristicasPersonalizadas = computed(() => {
    return nuevaMascota.value.caracteristicas.filter(c => !opcionesCaracteristicas.includes(c));
});

const agregarRasgo = () => {
    const rasgo = nuevaCaracteristica.value.trim();
    if (rasgo !== "" && !nuevaMascota.value.caracteristicas.includes(rasgo)) {
        nuevaMascota.value.caracteristicas.push(rasgo);
        nuevaCaracteristica.value = ""; // Limpiar el input
    }
};

const eliminarRasgoPersonalizado = (rasgo) => {
    const index = nuevaMascota.value.caracteristicas.indexOf(rasgo);
    if (index > -1) {
        nuevaMascota.value.caracteristicas.splice(index, 1);
    }
};

const obtenerFoto = (m) => {
    if (m.foto) return m.foto;
    if (m.tipo === 'Perro') return fotoPerro;
    if (m.tipo === 'Gato') return fotoGato;
    return fotoLogo;
};

const cargarImagen = (event) => {
    const file = event.target.files[0];
    if (file) {
        const reader = new FileReader();
        reader.onload = (e) => {
            nuevaMascota.value.foto = e.target.result;
        };
        reader.readAsDataURL(file);
    }
};

const guardarMascota = () => {
  const lista = JSON.parse(localStorage.getItem('mis_mascotas') || '[]');
  
  // Generar ID único usando la fecha actual (timestamp) para evitar colisiones
  const idUnico = Date.now().toString();
  
  const mascotaAGuardar = {
    id: idUnico,
    nombre: nuevaMascota.value.nombre,
    edad: nuevaMascota.value.edad,
    tipo: nuevaMascota.value.tipo,
    vacunado: nuevaMascota.value.vacunado,
    foto: nuevaMascota.value.foto || null,
    caracteristicas: [...nuevaMascota.value.caracteristicas]
  };

  lista.push(mascotaAGuardar);
  localStorage.setItem('mis_mascotas', JSON.stringify(lista));
  
  // Redirigir al inicio para verla en la cuadrícula
  router.push('/');
};
</script>

<style scoped>
.crear-view {
  padding: 2rem 1rem;
  max-width: 600px;
  margin: auto;
}
.form-card {
  padding: 30px;
  background: white;
  border-radius: 20px;
  box-shadow: 0 10px 25px rgba(0,0,0,0.05);
}
.form-group {
  margin-bottom: 20px;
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
.btn-save {
  background: #4f46e5;
  color: white;
  padding: 15px;
  border: none;
  font-size: 1.1rem;
  font-weight: bold;
  width: 100%;
  border-radius: 12px;
  cursor: pointer;
  transition: background 0.2s, transform 0.1s;
}
.btn-save:hover {
  background: #4338ca;
  transform: translateY(-2px);
}
.btn-save:active {
  transform: translateY(0);
}

/* Estilos de las características (Sincronizados con DetalleView) */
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
  font-weight: 500;
}
.checkbox-option input {
  width: 18px;
  height: 18px;
  cursor: pointer;
  accent-color: #4f46e5;
}

.features-list {
  display: flex;
  flex-direction: column;
  gap: 6px;
  margin-top: 10px;
  list-style: none;
  padding: 0;
}
.features-list li {
  display: flex;
  justify-content: space-between;
  align-items: center;
  background: #f1f5f9;
  padding: 8px 12px;
  border-radius: 8px;
  font-size: 14px;
}
.btn-del {
  background: #fee2e2;
  color: #ef4444;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-weight: bold;
  padding: 4px 8px;
}
.btn-del:hover {
  background: #fca5a5;
}
.btn-add-custom {
  background: #4f46e5;
  color: white;
  border: none;
  width: 40px;
  border-radius: 8px;
  font-size: 1.5rem;
  cursor: pointer;
}
.checkbox-grid {
  background: #f8fafc;
}
</style>
