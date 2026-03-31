<template>
    <div class="card animate-in relative" style="position: relative;">
        <!-- Botón para eliminar mascota -->
        <button class="btn-delete" @click="emit('eliminar', mascota.id)" title="Eliminar mascota">🗑️</button>
        
        <!-- Foto real con diseño profesional -->
        <div class="photo-wrapper">
            <img :src="obtenerFoto(mascota)" :alt="`Foto de ${mascota.nombre}`" class="mascota-img" />
        </div>
        
        <div class="content">
            <div style="margin-bottom: 12px;">
                <span class="badge">{{ mascota.tipo === 'Perro' ? '🐶' : (mascota.tipo === 'Gato' ? '🐱' : '🐾') }} {{ mascota.tipo }}</span>
                <span class="badge badge-edad">🎂 {{ mascota.edad }} años</span>
            </div>
            <div style="margin-bottom: 10px;">
                <span v-if="mascota.vacunado" class="badge badge-vacunado">✅ Vacunado</span>
                <span v-else class="badge badge-pendiente">⚠️ Por vacunar</span>
            </div>
            
            <h2 style="margin: 0 0 10px 0;">{{ mascota.nombre }}</h2>

            <!-- Renderización de listas (v-for) con estilo de etiquetas compactas -->
            <div class="features-container" v-if="mascota.caracteristicas && mascota.caracteristicas.length > 0">
                <span v-for="(rasgo, i) in mascota.caracteristicas" :key="i" class="feature-tag">
                    {{ rasgo }}
                </span>
            </div>
            
            <router-link :to="'/mascota/' + mascota.id" class="btn-view">Ver Perfil</router-link>
        </div>
    </div>
</template>

<script setup>
/* eslint-disable no-undef */
import fotoPerro from '../assets/Perro.png';
import fotoGato from '../assets/Gato.png';
import fotoLogo from '../assets/logo.png';

// Definimos qué datos necesita y qué eventos emite este componente
defineProps(['mascota']);
const emit = defineEmits(['eliminar']);

const obtenerFoto = (mascota) => {
    if (mascota.foto) return mascota.foto;
    if (mascota.tipo === 'Perro') return fotoPerro;
    if (mascota.tipo === 'Gato') return fotoGato;
    return fotoLogo;
};
</script>

<style scoped>
/* Estilos compactos para características */
.features-container {
    display: flex;
    flex-wrap: wrap;
    gap: 6px;
    margin-bottom: 15px;
}

.feature-tag {
    background: #f1f5f9;
    color: #475569;
    padding: 3px 8px;
    border-radius: 6px;
    font-size: 0.7rem;
    font-weight: 500;
    border: 1px solid #e2e8f0;
}

.badge-edad {
    background: #f1f5f9;
    color: #475569;
    margin-left: 5px;
}

.badge-vacunado {
    background: #dcfce7;
    color: #166534;
}

.badge-pendiente {
    background: #fee2e2;
    color: #991b1b;
}

.btn-view {
    display: block;
    text-align: center;
    background: #4f46e5;
    color: white;
    padding: 10px;
    border-radius: 8px;
    text-decoration: none;
    margin-top: 10px;
    font-weight: bold;
}

.btn-delete {
    position: absolute;
    top: 8px;
    right: 8px;
    background: rgba(255, 255, 255, 0.8);
    border: none;
    border-radius: 50%;
    width: 30px;
    height: 30px;
    cursor: pointer;
    box-shadow: 0 2px 4px rgba(0,0,0,0.1);
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 14px;
    transition: transform 0.2s;
    z-index: 10;
}

.btn-delete:hover {
    transform: scale(1.15);
    background: #fee2e2;
}

.photo-wrapper {
    height: 140px;
    width: 100%;
    overflow: hidden;
}

.mascota-img {
    width: 100%;
    height: 100%;
    object-fit: cover;
}

.card:hover .mascota-img {
    transform: scale(1.05); /* Efecto zoom profesional al pasar el mouse */
}

.grid-layout {
    display: flex;
    gap: 20px;
    flex-wrap: wrap;
    justify-content: center;
}
</style>