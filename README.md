# 🐾 Mi Refugio Digital: Gestión de Mascotas 🐶🐱

Una aplicación web moderna (SPA) desarrollada con **Vue.js 3**, diseñada para la administración eficiente de refugios de animales. Permite llevar un control detallado de cada mascota, su estado de salud, vacunación y características especiales, todo con una interfaz premium y responsiva.

---

## ✨ Características Principales

- **Dashboard de Estadísticas**: Visualización en tiempo real del estado de salud del refugio, incluyendo el porcentaje global de inmunización y conteo por tipo de mascota.
- **Gestión Integral de Perfiles (CRUD)**:
  - Registro de nuevas mascotas con fotos (URLs o carga local).
  - Edición completa de datos (Nombre, Edad, Tipo).
  - Eliminación segura de perfiles desde la vista detallada.
- **Control de Vacunación**: Sistema de "Toggle" dinámico con alertas visuales para mascotas con protocolos pendientes.
- **Etiquetado de Rasgos**: Cuadrícula interactiva de checkboxes para rasgos comunes y opción de añadir observaciones personalizadas.
- **Persistencia de Datos**: Integración con `LocalStorage` para que tus cambios, nuevas mascotas y estados de salud persistan incluso al cerrar el navegador.
- **Aesthetics Premium**: Uso de la tipografía **Inter**, paletas de colores HSL armoniosas, micro-animaciones y diseño totalmente adaptativo (Mobile Friendly).

---

## 🛠️ Tecnologías Utilizadas

- **Core**: [Vue.js 3 (Options/Composition API)](https://vuejs.org/)
- **Routing**: [Vue Router](https://router.vuejs.org/)
- **Estilos**: Vanilla CSS con diseño moderno y Grid/Flexbox.
- **Tipografía**: Google Fonts (Inter).
- **Almacenamiento**: LocalStorage API.
- **Iconografía**: Emojis y símbolos visuales personalizados.

---

## 🚀 Cómo Ejecutar el Proyecto

Si ya tienes el proyecto en tu computadora, sigue estos pasos para ponerlo en marcha:

1. **Instalar dependencias**:
   ```bash
   npm install
   ```

2. **Iniciar el servidor de desarrollo**:
   ```bash
   npm run serve
   ```

3. **Ver la aplicación**:
   Visita `http://localhost:8080` (o el puerto indicado en tu terminal).

---

## 📂 Estructura del Proyecto

```text
src/
├── assets/         # Imágenes, logos y CSS global (main.css)
├── components/     # Componentes reutilizables (MascotaCard.vue)
├── data/           # Datos iniciales estáticos (mascotas.js)
├── router/         # Configuración de Vue Router (index.js)
├── views/          # Páginas principales:
│   ├── HomeView.vue         # Listado y filtros
│   ├── DetalleView.vue      # Perfil y edición
│   ├── CrearMascotaView.vue # Formulario de carga
│   └── AboutView.vue        # Estadísticas del refugio
└── App.vue         # Componente raíz y Layout
```

---

## 🎓 Proyecto Académico
Este proyecto forma parte del **Módulo 6 - Desarrollo Frontend con Vue.js**, enfocado en el manejo de directivas, reactividad, componentes y persistencia de datos.

Desarrollado como ejercicio práctico de aprendizaje. 🚀
