<template>
    <div class="container about">
        <header class="about-header">
            <h1>Estadísticas del Refugio</h1>
            <p>Monitoreo en tiempo real de nuestros compañeros.</p>
        </header>

        <div class="stats-grid">
            <div class="stat-card">
                <h3>Total Mascotas</h3>
                <div class="number">{{ total }}</div>
            </div>
            <div class="stat-card">
                <h3>Perros</h3>
                <div class="number">🐶 {{ perros }}</div>
            </div>
            <div class="stat-card">
                <h3>Gatos</h3>
                <div class="number">🐱 {{ gatos }}</div>
            </div>
        </div>

        <div class="vaccination-dashboard card animate-in">
            <h2>Estado de Salud Global</h2>
            <div class="progress-container">
                <div class="progress-labels">
                    <span>Inmunización General</span>
                    <span>{{ porcentajeVacunacion }}%</span>
                </div>
                <div class="progress-bar">
                    <div class="progress-fill" :style="{ width: porcentajeVacunacion + '%' }"></div>
                </div>
            </div>
            <div class="stats-detail">
                <div class="detail-item">
                    <span class="dot green"></span>
                    <span class="label">Vacunados:</span>
                    <span class="val">{{ vacunados }}</span>
                </div>
                <div class="detail-item">
                    <span class="dot red"></span>
                    <span class="label">Pendientes:</span>
                    <span class="val">{{ porVacunar }}</span>
                </div>
            </div>
        </div>

        <div class="mission-section card animate-in">
            <h2>Nuestra Misión</h2>
            <p><strong>Mi Refugio Digital</strong> es una aplicación construida con Vue.js orientada a simplificar la administración y
                seguimiento de animales en adopción.</p>
            <p>Esta plataforma te permite registrar, editar y filtrar eficientemente a cada uno de nuestros queridos
                compañeros, interactuando en tiempo real con datos de memoria segura (LocalStorage).</p>
            <div class="tech-badges">
                <span class="tech-badge">Vue 3</span>
                <span class="tech-badge">Vite</span>
                <span class="tech-badge">SPA</span>
                <span class="tech-badge">Responsive</span>
            </div>
        </div>
    </div>
</template>

<script setup>
import { ref, onMounted, computed } from 'vue';
import { MIS_MASCOTAS } from '../data/mascotas';

const total = ref(0);
const perros = ref(0);
const gatos = ref(0);
const vacunados = ref(0);
const porVacunar = ref(0);

const porcentajeVacunacion = computed(() => {
    if (total.value === 0) return 0;
    return Math.round((vacunados.value / total.value) * 100);
});

onMounted(() => {
    // Calculamos las estadísticas leyendo la misma fuente de datos que el Inicio
    const mascotasLocales = JSON.parse(localStorage.getItem('mis_mascotas') || '[]');
    const borradas = JSON.parse(localStorage.getItem('mascotas_borradas') || '[]');

    // Priorizamos las editadas (LocalStorage) sobre las iniciales del JS
    const idsLocales = mascotasLocales.map(m => m.id);
    const todas = [
      ...mascotasLocales,
      ...MIS_MASCOTAS.filter(m => !idsLocales.includes(m.id))
    ].filter(m => !borradas.includes(m.id));

    total.value = todas.length;
    perros.value = todas.filter(m => m.tipo === 'Perro').length;
    gatos.value = todas.filter(m => m.tipo === 'Gato').length;
    vacunados.value = todas.filter(m => m.vacunado).length;
    porVacunar.value = total.value - vacunados.value;
});
</script>

<style scoped>
.about {
    padding: 2rem 1rem;
    max-width: 900px;
    margin: 0 auto;
}

.about-header {
    text-align: center;
    margin-bottom: 3rem;
}

.about-header h1 {
    font-size: 2.5rem;
    color: #1e293b;
    margin-bottom: 0.5rem;
}

.about-header p {
    color: #64748b;
    font-size: 1.1rem;
}

.stats-grid {
    display: flex;
    gap: 20px;
    margin-bottom: 2rem;
}

.stat-card {
    flex: 1;
    background: white;
    padding: 25px;
    border-radius: 20px;
    text-align: center;
    box-shadow: 0 10px 25px rgba(0,0,0,0.05);
    border: 1px solid #f1f5f9;
}

.stat-card h3 {
    margin: 0 0 10px 0;
    color: #64748b;
    font-size: 0.9rem;
    text-transform: uppercase;
    letter-spacing: 1px;
}

.stat-card .number {
    font-size: 3rem;
    font-weight: 800;
    color: #4f46e5;
}

.vaccination-dashboard {
    padding: 30px;
    margin-bottom: 2rem;
    background: white;
    border-radius: 24px;
}

.progress-container {
    margin: 20px 0;
}

.progress-labels {
    display: flex;
    justify-content: space-between;
    font-weight: 600;
    margin-bottom: 10px;
    color: #475569;
}

.progress-bar {
    height: 12px;
    background: #f1f5f9;
    border-radius: 10px;
    overflow: hidden;
}

.progress-fill {
    height: 100%;
    background: linear-gradient(90deg, #4f46e5, #8b5cf6);
    transition: width 1s ease-out;
}

.stats-detail {
    display: flex;
    gap: 30px;
    margin-top: 20px;
}

.detail-item {
    display: flex;
    align-items: center;
    gap: 8px;
    font-weight: 500;
    color: #64748b;
}

.dot {
    width: 10px;
    height: 10px;
    border-radius: 50%;
}

.dot.green { background: #22c55e; }
.dot.red { background: #ef4444; }

.val {
    font-weight: 700;
    color: #1e293b;
    margin-left: 5px;
}

.mission-section {
    padding: 30px;
    background: #f8fafc;
    border-radius: 24px;
}

.tech-badges {
    display: flex;
    gap: 10px;
    margin-top: 20px;
    flex-wrap: wrap;
}

.tech-badge {
    padding: 6px 15px;
    background: white;
    border: 1px solid #e2e8f0;
    border-radius: 100px;
    font-size: 0.8rem;
    font-weight: 600;
    color: #64748b;
}

@media (max-width: 600px) {
    .stats-grid {
        flex-direction: column;
    }
}

/* Interaction with layout.css if exists, or global modes */
:global(body.dark-mode) .stat-card,
:global(body.dark-mode) .vaccination-dashboard,
:global(body.dark-mode) .mission-section {
    background: #1e293b;
    border-color: #334155;
}

:global(body.dark-mode) .stat-card h3,
:global(body.dark-mode) .progress-labels,
:global(body.dark-mode) .about-header p {
    color: #cbd5e1;
}

:global(body.dark-mode) .about-header h1 {
    color: white;
}
</style>

