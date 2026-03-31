import { createApp } from 'vue';
import App from './App.vue';
import router from './router';
import './assets/main.css'; // Tus estilos responsivos globales

const app = createApp(App);
app.use(router);
app.mount('#app');