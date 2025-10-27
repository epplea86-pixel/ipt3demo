# 🎓 Sistema Web IPT Don Bosco - Guía Completa

## 📋 Índice
1. [Estructura del Proyecto](#estructura-del-proyecto)
2. [Ubicación de Cada Componente](#ubicación-de-cada-componente)
3. [Archivos HTML](#archivos-html)
4. [Archivos CSS](#archivos-css)
5. [Archivos JavaScript](#archivos-javascript)
6. [Animación de Carga](#animación-de-carga)
7. [Cómo Quitar/Modificar el Loader](#cómo-quitarmodificar-el-loader)
8. [Imágenes y Placeholders](#imágenes-y-placeholders)
9. [Personalización](#personalización)
10. [Solución de Problemas](#solución-de-problemas)

---

## 📁 Estructura del Proyecto

```
proyecto-ipt-donbosco/
│
├── 📄 index.html              # Página principal (Inicio)
├── 📄 oferta.html             # Oferta Académica
├── 📄 profesores.html         # Equipo Docente
├── 📄 noticias.html           # Noticias y Eventos
├── 📄 contacto.html           # Contacto y Mapa
├── 🖼️ favicon.ico             # Icono del sitio
├── 📖 README.md               # Este archivo
│
├── 📁 css/                    # Carpeta de estilos
│   ├── main.css               # Estilos principales
│   ├── loader.css             # Animación de carga
│   ├── header.css             # Navegación y header
│   └── footer.css             # Pie de página
│
├── 📁 js/                     # Carpeta de scripts
│   ├── nav.js                 # Menú hamburguesa
│   ├── loader.js              # Control del loader ⚡
│   └── map.js                 # Mapa responsive
│
└── 📁 img/                    # Carpeta de imágenes
    └── placeholder.png        # Imagen placeholder (reemplazar)
```

---

## 🗺️ Ubicación de Cada Componente

### 🎨 **COLORES DEL SITIO**
**Ubicación:** `css/main.css` (línea ~15)
```css
background: linear-gradient(135deg, #1e3c72 0%, #2a5298 100%);
```
**Colores usados:**
- Azul oscuro: `#1e3c72`
- Azul medio: `#2a5298`
- Azul claro: `#3b6cb8`
- Fondo: `#f8f9fa`

---

### 🏠 **PÁGINA DE INICIO (index.html)**

#### Logo SVG del Hero
**Ubicación:** `index.html` (línea ~88-95)
```html
<div class="hero-logo">
  <svg width="120" height="120" viewBox="0 0 120 120" fill="none">
    <circle cx="60" cy="60" r="55" fill="white" opacity="0.2"/>
    <circle cx="60" cy="60" r="45" stroke="white" stroke-width="3"/>
    <text x="60" y="70" text-anchor="middle" fill="white" font-size="40" font-weight="bold">DB</text>
  </svg>
</div>
```

#### Título Principal
**Ubicación:** `index.html` (línea ~98)
```html
<h1>Bienvenidos al Instituto Profesional y Técnico Don Bosco</h1>
```

#### Misión
**Ubicación:** `index.html` (línea ~109-116)
```html
<div class="content-card">
  <h2>Nuestra Misión</h2>
  <p>Proporcionar una educación técnica integral...</p>
  <div class="image-placeholder">
    <img src="img/placeholder.png" alt="Misión IPT Don Bosco">
  </div>
</div>
```

#### Visión
**Ubicación:** `index.html` (línea ~118-125)
```html
<div class="content-card">
  <h2>Visión</h2>
  <p>Ser una institución líder...</p>
  <div class="image-placeholder">
    <img src="img/placeholder.png" alt="Visión IPT Don Bosco">
  </div>
</div>
```

---

### 🎓 **OFERTA ACADÉMICA (oferta.html)**

#### Carreras Técnicas
**Ubicación:** `oferta.html` (línea ~40-70)

**Informática:**
- Línea ~42-50
- Imagen: `img/placeholder.png`

**Electricidad:**
- Línea ~52-60
- Imagen: `img/placeholder.png`

**Refrigeración:**
- Línea ~62-70
- Imagen: `img/placeholder.png`

**Para cambiar imágenes:**
```html
<!-- ANTES -->
<img src="img/placeholder.png" alt="Informática">

<!-- DESPUÉS -->
<img src="img/informatica.jpg" alt="Laboratorio de Informática">
```

---

### 👨‍🏫 **PROFESORES (profesores.html)**

#### Coordinadores
**Ubicación de cada coordinador:**

**Informática:**
- Línea ~43-51
- Badge: "COORDINADOR DE MATERIA"
- Imagen: `img/placeholder.png`
- Nombre: "Nombre Placeholder"

**Electricidad:**
- Línea ~80-88
- Imagen: `img/placeholder.png`

**Refrigeración:**
- Línea ~109-117
- Imagen: `img/placeholder.png`

#### Profesores Regulares
**Grid de profesores:**
- Después de cada coordinador
- Todas las imágenes: `img/placeholder.png`
- Todos los nombres: "Nombre Placeholder"

**Para actualizar profesores:**
```html
<!-- ANTES -->
<div class="teacher-card">
  <div class="teacher-image">
    <img src="img/placeholder.png" alt="Profesor">
  </div>
  <h5>Nombre Placeholder</h5>
  <p>Programación</p>
</div>

<!-- DESPUÉS -->
<div class="teacher-card">
  <div class="teacher-image">
    <img src="img/profesor-juan.jpg" alt="Profesor Juan Pérez">
  </div>
  <h5>Juan Pérez</h5>
  <p>Programación</p>
</div>
```

---

### 📰 **NOTICIAS (noticias.html)**

#### Artículos
**Ubicación:** `noticias.html` (línea ~40-70)

**Feria Técnica:**
- Línea ~42-49
- Imagen: `img/placeholder.png`

**Laboratorio:**
- Línea ~51-58
- Imagen: `img/placeholder.png`

**Visita:**
- Línea ~60-67
- Imagen: `img/placeholder.png`

---

### 📞 **CONTACTO (contacto.html)**

#### Información de Contacto
**Ubicación:** `contacto.html` (línea ~43-48)
```html
<p><strong>📍 Ubicación:</strong> Avenida Ricardo J. Alfaro, Tumba Muerto, Panamá</p>
<p><strong>📞 Teléfono:</strong> +507 555-5555</p>
<p><strong>✉️ Correo:</strong> contacto@ipt-donbosco.edu.pa</p>
<p><strong>🕓 Horario:</strong> Lunes a Viernes, 7:00 a.m. - 3:00 p.m.</p>
```

#### Mapa de Google
**Ubicación:** `contacto.html` (línea ~51-60)
```html
<iframe id="mapIframe" src="https://www.google.com/maps/embed?pb=...">
```

**Tamaños del mapa (automáticos):**
- Móvil (<768px): 400x300
- Tablet (768-1024px): 600x450
- Desktop (>1024px): 800x600

---

## 🎨 Archivos CSS

### 📄 **css/main.css** - Estilos Principales

| Sección | Líneas Aprox | Qué Contiene |
|---------|--------------|--------------|
| Reset | 1-10 | Reseteo de estilos base |
| Body | 12-18 | Configuración general del body |
| Utilidades | 20-23 | Clases helper (.text-center) |
| Hero | 25-56 | Banner principal con gradiente |
| Sections | 58-70 | Contenedores de contenido |
| Content Cards | 72-84 | Tarjetas de misión/visión |
| Cards Grid | 86-112 | Tarjetas de oferta académica |
| Subject Sections | 114-122 | Secciones de materias |
| Coordinadores | 124-175 | Tarjetas de coordinadores |
| Profesores | 177-220 | Grid de profesores |
| Noticias | 222-240 | Grid de noticias |
| Contacto | 242-268 | Info de contacto y mapa |
| Map Responsive | 270-290 | Tamaños automáticos del mapa |
| Responsive General | 292-310 | Media queries globales |

**Para cambiar colores del sitio:** Busca y reemplaza `#1e3c72` y `#2a5298` en todo el archivo

---

### 📄 **css/loader.css** - Animación de Carga ⚡

| Componente | Líneas Aprox | Descripción |
|------------|--------------|-------------|
| Overlay | 11-20 | Pantalla completa morada |
| Logo | 23-29 | Texto "IPT Don Bosco" animado |
| Círculos | 32-58 | 3 círculos giratorios de colores |
| Barra progreso | 61-75 | Barra que llena en 5 segundos |
| Texto | 78-84 | "Cargando recursos..." pulsante |
| Partículas | 87-97 | 4 círculos flotantes desde abajo |
| Animaciones | 100-145 | Todos los @keyframes |

**⚡ IMPORTANTE:** Este archivo controla toda la animación visual del loader

**Colores del loader:**
- Fondo: Gradiente morado `#667eea` → `#764ba2`
- Círculo 1: Blanco `#fff`
- Círculo 2: Amarillo `#fbbf24`
- Círculo 3: Azul `#60a5fa`

---

### 📄 **css/header.css** - Navegación

| Sección | Líneas Aprox | Qué Contiene |
|---------|--------------|--------------|
| Header | 11-20 | Barra fija superior con gradiente |
| Nav | 23-29 | Contenedor flex de navegación |
| Logo | 32-39 | Estilo del logo "IPT Don Bosco" |
| Burger | 42-48 | Icono ☰ para menú móvil |
| Nav Links | 51-67 | Enlaces de navegación con hover |
| Responsive | 70-98 | Menú desplegable en móviles |

---

### 📄 **css/footer.css** - Pie de Página

| Sección | Líneas Aprox | Qué Contiene |
|---------|--------------|--------------|
| Footer | 11-22 | Fondo oscuro `#0d1f3c` y texto blanco |
| Responsive | 25-33 | Ajustes de padding para móvil |

---

## ⚙️ Archivos JavaScript

### 📄 **js/nav.js** - Menú Hamburguesa

| Función | Líneas Aprox | Descripción |
|---------|--------------|-------------|
| Event Listener | 14 | Espera que el DOM cargue |
| Obtener elementos | 17-20 | Selecciona #burger y #navLinks |
| Validación | 23-26 | Verifica que elementos existan |
| Toggle menú | 31-33 | Abre/cierra menú móvil al click |
| Cerrar en links | 39-43 | Cierra menú al clickear enlace |
| Click fuera | 49-56 | Cierra menú al clickear afuera |
| Console log | 58 | Confirma inicialización |

**Consola esperada:**
```
✓ Navegación inicializada correctamente
```

---

### 📄 **js/loader.js** - Control del Loader ⚡⚡⚡

| Función | Líneas Aprox | Descripción |
|---------|--------------|-------------|
| Event Listener | 14 | Espera que el DOM cargue |
| Obtener loader | 17-20 | Selecciona elemento #loader |
| Validación | 23-26 | Verifica que loader exista |
| Verificar caché | 31 | Lee sessionStorage('hasLoaded') |
| hideLoader() | 38-46 | Oculta loader con transición |
| Primera carga | 52-58 | Muestra 5 segundos, guarda caché |
| Cargas siguientes | 60-63 | Oculta inmediatamente |
| Timestamp | 69 | Guarda hora en localStorage |
| Window load | 76-79 | Confirma todos los recursos |

**🔑 CLAVE PARA MODIFICAR:**
- **Duración 5s:** Línea 58 → cambiar `5000`
- **Quitar caché:** Eliminar línea 31 y 56

**Consola esperada (1ra vez):**
```
Primera carga - Mostrando animación completa (5s)
✓ Animación completada - Marcado como cargado
✓ Loader removido del DOM
✓ Todos los recursos cargados
```

**Consola esperada (2da vez):**
```
Recarga - Ocultando loader inmediatamente
✓ Loader removido del DOM
✓ Todos los recursos cargados
```

---

### 📄 **js/map.js** - Mapa Responsive

| Función | Líneas Aprox | Descripción |
|---------|--------------|-------------|
| Event Listener | 14 | Espera que el DOM cargue |
| Obtener mapa | 17-20 | Selecciona #mapIframe |
| Validación | 23-26 | Verifica si existe (solo contacto.html) |
| Tamaños | 32-36 | Define small/medium/large |
| updateMapSize() | 42-53 | Cambia width/height del iframe |
| getResponsiveSize() | 59-65 | Detecta ancho de ventana |
| Inicialización | 71-73 | Establece tamaño inicial |
| Resize listener | 80-88 | Ajusta al redimensionar (debounce 300ms) |

**Consola esperada:**
```
✓ Mapa actualizado a tamaño: large (800x600)
✓ Mapa inicializado
✓ Listener de resize configurado
```

---

## 🎬 Animación de Carga (Loader)

### ¿Cómo Funciona?

```
┌─────────────────────────────────────────────┐
│  PRIMERA VEZ que abres el sitio             │
├─────────────────────────────────────────────┤
│  1. Muestra animación (5 segundos)          │
│  2. Guarda en sessionStorage('hasLoaded')   │
│  3. Oculta loader con fade-out              │
│  4. Remueve del DOM después de 800ms        │
└─────────────────────────────────────────────┘

┌─────────────────────────────────────────────┐
│  NAVEGAS a otra página (misma sesión)       │
├─────────────────────────────────────────────┤
│  1. Lee sessionStorage('hasLoaded')         │
│  2. Detecta que ya cargó antes              │
│  3. Oculta loader INMEDIATAMENTE            │
│  4. NO vuelve a mostrar animación           │
└─────────────────────────────────────────────┘

┌─────────────────────────────────────────────┐
│  CIERRAS el navegador y lo REABRES          │
├─────────────────────────────────────────────┤
│  1. sessionStorage se BORRA automáticamente │
│  2. Vuelve a mostrar animación (5 segundos) │
│  3. Guarda marca nuevamente                 │
└─────────────────────────────────────────────┘
```

### Componentes Visuales

1. **Overlay morado** - Fondo degradado (`css/loader.css` línea 12)
2. **Logo "IPT Don Bosco"** - Texto grande blanco animado (línea 24)
3. **3 círculos giratorios** - Blanco, amarillo, azul (líneas 37-57)
4. **Barra de progreso** - Llena de 0 a 100% en 5s (línea 67)
5. **Texto "Cargando..."** - Pulsa con efecto scale (línea 78)
6. **4 partículas** - Flotan desde abajo hacia arriba (líneas 87-96)

---

## ⚡ Cómo Quitar/Modificar el Loader

### ✅ OPCIÓN 1: Quitar el Loader Completamente

**Paso 1:** Elimina los archivos del loader
```bash
# En terminal/CMD (si usas)
rm css/loader.css
rm js/loader.js

# O simplemente borra los archivos en tu explorador
```

**Paso 2:** Edita TODOS los HTML (5 archivos)

En cada archivo HTML (index, oferta, profesores, noticias, contacto):

**A) Borra el link CSS** (busca en el `<head>`):
```html
<!-- BORRAR ESTA LÍNEA -->
<link rel="stylesheet" href="css/loader.css">
```

**B) Borra todo el bloque HTML del loader** (busca después de `<body>`):
```html
<!-- ============================================
     BORRAR TODO ESTE BLOQUE (unas 20 líneas)
     ============================================ -->
<div class="loader-overlay" id="loader">
  <div class="particle"></div>
  <div class="particle"></div>
  <div class="particle"></div>
  <div class="particle"></div>
  
  <div class="loader-logo">IPT Don Bosco</div>
  
  <div class="loader-circles">
    <div class="circle"></div>
    <div class="circle"></div>
    <div class="circle"></div>
  </div>
  
  <div class="progress-bar-container">
    <div class="progress-bar"></div>
  </div>
  
  <div class="loader-text">Cargando recursos...</div>
</div>
<!-- ============================================ -->
```

**C) Borra la referencia al script** (busca antes de `</body>`):
```html
<!-- BORRAR ESTA LÍNEA -->
<script src="js/loader.js"></script>
```

**✅ ¡Listo! El sitio ya no tiene loader**

---

### ✅ OPCIÓN 2: Reducir Tiempo del Loader

**Archivo:** `js/loader.js`
**Línea:** ~58

**De 5 segundos a 2 segundos:**
```javascript
// ANTES
}, 5000);  // 5 segundos

// DESPUÉS
}, 2000);  // 2 segundos
```

**Otras opciones:**
```javascript
}, 1000);   // 1 segundo
}, 500);    // 0.5 segundos
}, 3000);   // 3 segundos
```

---

### ✅ OPCIÓN 3: Quitar la Caché (Siempre mostrar 5s)

**Archivo:** `js/loader.js`
**Líneas:** ~48-63

**Reemplaza todo el bloque `if/else`:**

```javascript
// ==================== ANTES ====================
if (!hasLoadedBefore) {
  console.log('Primera carga - Mostrando animación completa (5s)');
  setTimeout(function() {
    hideLoader();
    sessionStorage.setItem('hasLoaded', 'true');
    console.log('✓ Animación completada - Marcado como cargado');
  }, 5000);
} else {
  console.log('Recarga - Ocultando loader inmediatamente');
  hideLoader();
}

// ==================== DESPUÉS ====================
// Siempre mostrar animación de 5 segundos
console.log('Mostrando animación (5s)');
setTimeout(function() {
  hideLoader();
  console.log('✓ Animación completada');
}, 5000);
```

**Resultado:** El loader SIEMPRE aparecerá 5 segundos en todas las páginas

---

### ✅ OPCIÓN 4: Cambiar Colores del Loader

**Archivo:** `css/loader.css`

**Cambiar fondo del loader** (línea ~12):
```css
/* ANTES - Morado */
background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);

/* OPCIÓN 1 - Azul (igual que header) */
background: linear-gradient(135deg, #1e3c72 0%, #2a5298 100%);

/* OPCIÓN 2 - Verde */
background: linear-gradient(135deg, #10b981 0%, #059669 100%);

/* OPCIÓN 3 - Rojo */
background: linear-gradient(135deg, #ef4444 0%, #dc2626 100%);

/* OPCIÓN 4 - Negro */
background: linear-gradient(135deg, #1f2937 0%, #111827 100%);
```

**Cambiar color de los círculos** (líneas ~47, 52, 57):
```css
/* Círculo 1 - Blanco */
.circle:nth-child(1) {
  border-top-color: #fff;  /* Cambia este color */
  animation-duration: 1.5s;
}

/* Círculo 2 - Amarillo */
.circle:nth-child(2) {
  border-right-color: #fbbf24;  /* Cambia este color */
  animation-duration: 2s;
  animation-direction: reverse;
}

/* Círculo 3 - Azul */
.circle:nth-child(3) {
  border-bottom-color: #60a5fa;  /* Cambia este color */
  animation-duration: 2.5s;
}
```

**Cambiar color de la barra de progreso** (línea ~68):
```css
/* ANTES */
background: linear-gradient(90deg, #fbbf24, #fff, #60a5fa);

/* DESPUÉS - Tonos azules */
background: linear-gradient(90deg, #1e3c72, #2a5298, #60a5fa);
```

---

### ✅ OPCIÓN 5: Cambiar Texto del Loader

**Archivo:** Todos los HTML (5 archivos)
**Ubicación:** Buscar `<div class="loader-text">`

```html
<!-- ANTES -->
<div class="loader-text">Cargando recursos...</div>

<!-- OPCIONES -->
<div class="loader-text">Bienvenido a IPT Don Bosco</div>
<div class="loader-text">Preparando tu experiencia...</div>
<div class="loader-text">Cargando contenido...</div>
<div class="loader-text">Un momento por favor...</div>
```

---

## 🖼️ Imágenes y Placeholders

### Ubicación de la Carpeta

```
proyecto/
└── img/
    └── placeholder.png  ← Esta imagen se usa en TODO el sitio
```

### Dónde se Usa `img/placeholder.png`

| Página | Ubicación | Veces Usada |
|--------|-----------|-------------|
| **index.html** | Misión y Visión | 2 veces |
| **oferta.html** | Las 3 carreras | 3 veces |
| **profesores.html** | Coordinadores y profesores | 14 veces |
| **noticias.html** | Las 3 noticias | 3 veces |
| **TOTAL** | — | **22 veces** |

### Cómo Reemplazar Imágenes

**Opción 1: Reemplazar el archivo placeholder.png**
1. Crea tu imagen genérica
2. Nómbrala `placeholder.png`
3. Reemplaza el archivo en `img/`
4. ✅ Todas las páginas se actualizan automáticamente

**Opción 2: Usar imágenes específicas**
1. Coloca tus imágenes en `img/`
2. Edita cada HTML y cambia las rutas:

```html
<!-- ANTES -->
<img src="img/placeholder.png" alt="Informática">

<!-- DESPUÉS -->
<img src="img/informatica-laboratorio.jpg" alt="Laboratorio de Informática">
```

### Estructura Recomendada de Imágenes

```
img/
├── placeholder.png           # Imagen genérica actual
├── logo.png                 # Logo oficial (opcional)
│
├── carreras/                # Imágenes de oferta académica
│   ├── informatica.jpg
│   ├── electricidad.jpg
│   └── refrigeracion.jpg
│
├── profesores/              # Fotos del equipo docente
│   ├── coord-informatica.jpg
│   ├── coord-electricidad.jpg
│   ├── coord-refrigeracion.jpg
│   ├── profesor-1.jpg
│   ├── profesor-2.jpg
│   └── ...
│
├── noticias/                # Fotos de eventos
│   ├── feria-tecnica.jpg
│   ├── laboratorio.jpg
│   └── visita.jpg
│
└── general/                 # Imágenes generales
    ├── mision.jpg
    └── vision.jpg
```

### Tamaños Recomendados de Imágenes

| Tipo | Tamaño Recomendado | Dónde se Usa |
|------|-------------------|--------------|
| **Coordinadores** | 400x400px (cuadrada) | profesores.html |
| **Profesores** | 300x300px (cuadrada) | profesores.html |
| **Carreras** | 800x500px (16:10) | oferta.html |
| **Noticias** | 1200x800px (3:2) | noticias.html |
| **Misión/Visión** | 1600x800px (2:1) | index.html |

### Optimizar Imágenes

**Antes de subir, optimiza con:**
- [TinyPNG](https://tinypng.com/) - Comprime sin perder calidad
- [Squoosh](https://squoosh.app/) - Herramienta de Google
- [ImageOptim](https://imageoptim.com/) - Para Mac

**Formato recomendado:**
- `.jpg` para fotos con muchos colores
- `.png` para logos y gráficos con transparencia
- `.webp` para mejor compresión (navegadores modernos)

---

## 🎨 Personalización Común

### 1. Cambiar Nombre del Instituto

**Buscar en todos los archivos:** "IPT Don Bosco"

**Archivos a modificar:**
- ✅ `index.html` - Logo hero, título, header, footer
- ✅ `oferta.html` - Header, footer
- ✅ `profesores.html` - Header, footer  
- ✅ `noticias.html` - Header, footer
- ✅ `contacto.html` - Header, footer
- ✅ Todos los loaders (si los mantienes)

**Buscar y reemplazar:**
```
Buscar: IPT Don Bosco
Reemplazar: Tu Nuevo Nombre
```

---

### 2. Cambiar Información de Contacto

**Email**
- **Archivo:** `contacto.html` (línea ~46) e `index.html` (footer)
```html
<!-- ANTES -->
<p><strong>✉️ Correo:</strong> contacto@ipt-donbosco.edu.pa</p>

<!-- DESPUÉS -->
<p><strong>✉️ Correo:</strong> info@tunuevo-instituto.edu.pa</p>
```

**Teléfono**
- **Archivo:** `contacto.html` (línea ~45)
```html
<!-- ANTES -->
<p><strong>📞 Teléfono:</strong> +507 555-5555</p>

<!-- DESPUÉS -->
<p><strong>📞 Teléfono:</strong> +507 123-4567</p>
```

**Dirección**
- **Archivo:** `contacto.html` (línea ~44)
```html
<!-- ANTES -->
<p><strong>📍 Ubicación:</strong> Avenida Ricardo J. Alfaro, Tumba Muerto, Panamá</p>

<!-- DESPUÉS -->
<p><strong>📍 Ubicación:</strong> Tu Dirección Completa, Ciudad, País</p>
```

**Horario**
- **Archivo:** `contacto.html` (línea ~47)
```html
<!-- ANTES -->
<p><strong>🕓 Horario:</strong> Lunes a Viernes, 7:00 a.m. - 3:00 p.m.</p>

<!-- DESPUÉS -->
<p><strong>🕓 Horario:</strong> Lunes a Viernes, 8:00 a.m. - 5:00 p.m.</p>
```

---

### 3. Cambiar Ubicación del Mapa

**Archivo:** `contacto.html` (línea ~54)

**Paso 1:** Ve a [Google Maps](https://google.com/maps)

**Paso 2:** Busca tu dirección

**Paso 3:** Haz clic en el botón "Compartir"

**Paso 4:** Selecciona "Insertar un mapa"

**Paso 5:** Copia el código del `<iframe>`

**Paso 6:** Reemplaza el `src` del iframe en `contacto.html`:

```html
<!-- ANTES -->
<iframe 
  id="mapIframe"
  src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d2786.103930574594!2d-79.41648404617568!3d9.050447476786669!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x8fab55702a10c1e7%3A0xd7e129755a542fbf!2sInstituto%20Profesional%20y%20T%C3%A9cnico%20Don%20Bosco!5e0!3m2!1ses!2spa!4v1761346400690!5m2!1ses!2spa"
  allowfullscreen="" 
  loading="lazy" 
  referrerpolicy="no-referrer-when-downgrade">
</iframe>

<!-- DESPUÉS -->
<iframe 
  id="mapIframe"
  src="TU_NUEVO_SRC_DE_GOOGLE_MAPS"
  allowfullscreen="" 
  loading="lazy" 
  referrerpolicy="no-referrer-when-downgrade">
</iframe>
```

**⚠️ IMPORTANTE:** Mantén el atributo `id="mapIframe"` para que el script `js/map.js` funcione correctamente.

---

### 4. Cambiar Colores del Sitio

**Archivo:** `css/main.css`

**Busca y reemplaza estos colores:**

| Color Actual | Dónde se Usa | Reemplazar con |
|--------------|--------------|----------------|
| `#1e3c72` | Azul oscuro principal | Tu color oscuro |
| `#2a5298` | Azul medio | Tu color medio |
| `#3b6cb8` | Azul claro | Tu color claro |
| `#0d1f3c` | Footer (negro-azul) | Tu color de footer |

**Ejemplo para cambiar a verde:**
```css
/* Buscar todas las apariciones de: */
#1e3c72  →  #047857  (Verde oscuro)
#2a5298  →  #059669  (Verde medio)
#3b6cb8  →  #10b981  (Verde claro)
```

**Tip:** Usa [Coolors.co](https://coolors.co/) para generar paletas de colores.

---

### 5. Actualizar Texto de Misión y Visión

**Archivo:** `index.html`

**Misión** (línea ~111):
```html
<p>Tu texto de misión aquí...</p>
```

**Visión** (línea ~120):
```html
<p>Tu texto de visión aquí...</p>
```

---

### 6. Agregar/Quitar Carreras

**Archivo:** `oferta.html` (línea ~40-70)

**Para agregar una carrera nueva:**
```html
<!-- Copia este bloque después de las carreras existentes -->
<div class="card">
  <h3>Nueva Carrera</h3>
  <p>Descripción de la nueva carrera técnica.</p>
  <div class="card-image">
    <img src="img/nueva-carrera.jpg" alt="Nueva Carrera">
  </div>
</div>
```

**Para quitar una carrera:**
- Simplemente borra el bloque `<div class="card">...</div>` completo de esa carrera

---

### 7. Modificar Profesores

**Archivo:** `profesores.html`

**Cambiar coordinador:**
```html
<!-- Buscar el coordinador que quieres cambiar -->
<div class="coordinator-card">
  <div class="coordinator-badge">COORDINADOR DE MATERIA</div>
  <div class="coordinator-image">
    <img src="img/profesores/coord-informatica.jpg" alt="Coordinador">
  </div>
  <h4>Juan Carlos Méndez</h4>  <!-- Cambiar nombre aquí -->
  <p>Coordinador de Informática</p>
</div>
```

**Cambiar profesor regular:**
```html
<div class="teacher-card">
  <div class="teacher-image">
    <img src="img/profesores/maria-gonzalez.jpg" alt="Profesora">
  </div>
  <h5>María González</h5>  <!-- Cambiar nombre aquí -->
  <p>Programación</p>  <!-- Cambiar especialidad aquí -->
</div>
```

**Agregar un profesor:**
```html
<!-- Copia este bloque dentro del <div class="teachers-grid"> -->
<div class="teacher-card">
  <div class="teacher-image">
    <img src="img/profesores/nuevo-profesor.jpg" alt="Profesor">
  </div>
  <h5>Nombre del Profesor</h5>
  <p>Especialidad</p>
</div>
```

---

### 8. Actualizar Noticias

**Archivo:** `noticias.html` (línea ~40-70)

**Cambiar una noticia:**
```html
<article class="news-card">
  <h3>Título de la Noticia</h3>  <!-- Cambiar aquí -->
  <p>Descripción breve de la noticia.</p>  <!-- Cambiar aquí -->
  <div class="card-image">
    <img src="img/noticias/mi-noticia.jpg" alt="Noticia">  <!-- Cambiar imagen -->
  </div>
</article>
```

**Agregar una noticia nueva:**
```html
<!-- Copia este bloque dentro del <div class="news-grid"> -->
<article class="news-card">
  <h3>Nueva Noticia</h3>
  <p>Descripción de la nueva noticia.</p>
  <div class="card-image">
    <img src="img/noticias/nueva.jpg" alt="Nueva Noticia">
  </div>
</article>
```

---

### 9. Cambiar el Logo SVG del Hero

**Archivo:** `index.html` (línea ~88-95)

**Opción 1: Cambiar las iniciales**
```html
<!-- ANTES -->
<text x="60" y="70" text-anchor="middle" fill="white" font-size="40" font-weight="bold">DB</text>

<!-- DESPUÉS -->
<text x="60" y="70" text-anchor="middle" fill="white" font-size="40" font-weight="bold">TU</text>
```

**Opción 2: Reemplazar con imagen**
```html
<!-- ANTES (línea ~87-96) - Borrar todo el div -->
<div class="hero-logo">
  <svg width="120" height="120" viewBox="0 0 120 120" fill="none">
    ...
  </svg>
</div>

<!-- DESPUÉS -->
<div class="hero-logo">
  <img src="img/logo-instituto.png" alt="Logo" style="width: 120px; height: 120px;">
</div>
```

---

## 🐛 Solución de Problemas

### ❌ El loader no desaparece

**Posibles causas:**
1. Error en JavaScript
2. Archivo `js/loader.js` no cargó
3. ID incorrecto en el HTML

**Solución:**
1. Abre la consola del navegador (F12)
2. Busca errores en rojo
3. Verifica que veas: `✓ Loader removido del DOM`
4. Si no aparece, revisa que el archivo `js/loader.js` exista
5. Verifica que la línea `<script src="js/loader.js"></script>` esté antes de `</body>`

---

### ❌ El loader aparece cada vez que cambio de página

**Esto es NORMAL si:**
- Primera vez: 5 segundos
- Páginas siguientes en la misma sesión: Instantáneo (0 segundos)

**Si quieres que NUNCA aparezca después de la primera vez:**
- Ya está implementado así por defecto

**Si quieres quitarlo completamente:**
- Ver "OPCIÓN 1: Quitar el Loader Completamente" arriba

---

### ❌ El menú hamburguesa no funciona en móvil

**Posibles causas:**
1. Error en `js/nav.js`
2. IDs incorrectos en el HTML
3. CSS no cargó

**Solución:**
1. Abre la consola (F12)
2. Busca: `✓ Navegación inicializada correctamente`
3. Si no aparece, revisa el archivo `js/nav.js`
4. Verifica que en el HTML tengas:
   - `id="burger"` en el menú hamburguesa
   - `id="navLinks"` en el `<ul>` de navegación
5. Reduce el ancho de la ventana a menos de 768px para activar el modo móvil

---

### ❌ Las imágenes no cargan (aparece ícono roto)

**Posibles causas:**
1. La carpeta `img/` no existe
2. El archivo `placeholder.png` no existe
3. Ruta incorrecta

**Solución:**
1. Verifica que exista la carpeta `img/` en la raíz del proyecto
2. Verifica que dentro haya un archivo `placeholder.png`
3. Estructura correcta:
```
proyecto/
├── index.html
├── img/
│   └── placeholder.png  ← Debe estar aquí
└── css/
```
4. Si estás usando otras imágenes, verifica que las rutas sean correctas:
```html
<img src="img/mi-imagen.jpg">  ✅ Correcto
<img src="/img/mi-imagen.jpg"> ❌ Incorrecto (barra inicial)
<img src="mi-imagen.jpg">      ❌ Incorrecto (falta img/)
```

---

### ❌ El mapa de Google no se ve

**Posibles causas:**
1. Sin conexión a internet
2. Bloqueador de anuncios activo
3. API de Google Maps bloqueada

**Solución:**
1. Verifica tu conexión a internet
2. Desactiva bloqueadores de anuncios (uBlock, AdBlock)
3. Prueba en modo incógnito del navegador
4. Verifica que el iframe tenga el atributo `id="mapIframe"`
5. Si sigue sin funcionar, regenera el embed de Google Maps

---

### ❌ El mapa no cambia de tamaño al redimensionar

**Posibles causas:**
1. Archivo `js/map.js` no cargó
2. ID incorrecto en el iframe
3. Error en el script

**Solución:**
1. Abre la consola (F12)
2. Busca: `✓ Mapa inicializado`
3. Si no aparece, verifica:
   - Que `js/map.js` existe
   - Que el iframe tiene `id="mapIframe"`
   - Que el script se carga antes de `</body>`
4. Redimensiona la ventana y verifica en consola:
   ```
   ✓ Mapa actualizado a tamaño: medium (600x450)
   ```

---

### ❌ Los estilos no se aplican

**Posibles causas:**
1. Archivos CSS no existen
2. Rutas incorrectas en el HTML
3. CSS cacheado por el navegador

**Solución:**
1. Verifica que la carpeta `css/` existe con los 4 archivos:
   - main.css
   - loader.css
   - header.css
   - footer.css
2. Verifica que en el `<head>` del HTML tengas:
```html
<link rel="stylesheet" href="css/main.css">
<link rel="stylesheet" href="css/loader.css">
<link rel="stylesheet" href="css/header.css">
<link rel="stylesheet" href="css/footer.css">
```
3. Fuerza la recarga sin caché: `Ctrl + Shift + R` (Windows) o `Cmd + Shift + R` (Mac)

---

### ❌ El sitio se ve diferente en cada navegador

**Esto puede ser normal**, pero verifica:

**Navegadores soportados:**
- ✅ Chrome/Edge (últimas 2 versiones)
- ✅ Firefox (últimas 2 versiones)
- ✅ Safari (últimas 2 versiones)
- ⚠️ Internet Explorer NO soportado

**Si usas IE11 o más viejo:**
- Actualiza a un navegador moderno
- El sitio usa CSS Grid y Flexbox que IE no soporta bien

---

### ❌ La animación del loader se ve entrecortada

**Posibles causas:**
1. Hardware antiguo
2. Demasiadas pestañas abiertas
3. GPU deshabilitada

**Solución:**
1. Cierra pestañas innecesarias
2. En Chrome: `chrome://flags` → busca "Hardware acceleration" → Activar
3. O simplemente reduce el tiempo del loader (ver OPCIÓN 2 arriba)

---

### ❌ Errores en la consola

**Errores comunes:**

**1. "Failed to load resource: net::ERR_FILE_NOT_FOUND"**
```
Causa: Archivo no encontrado
Solución: Verifica que el archivo existe en la ruta indicada
```

**2. "Uncaught TypeError: Cannot read property 'classList' of null"**
```
Causa: Elemento no encontrado en el DOM
Solución: Verifica que los IDs sean correctos (burger, navLinks, loader, mapIframe)
```

**3. "Refused to execute inline script"**
```
Causa: CSP (Content Security Policy) muy estricto
Solución: Este sitio no tiene scripts inline, verifica tu servidor
```

---

## 📊 Resumen del Sistema

### Archivos HTML (5)
| Archivo | Tamaño Aprox | Líneas | Propósito |
|---------|--------------|--------|-----------|
| index.html | 4KB | 140 | Página principal con hero |
| oferta.html | 3KB | 80 | Carreras técnicas |
| profesores.html | 6KB | 140 | Equipo docente |
| noticias.html | 3KB | 75 | Noticias y eventos |
| contacto.html | 3.5KB | 75 | Contacto y mapa |

### Archivos CSS (4)
| Archivo | Tamaño Aprox | Líneas | Propósito |
|---------|--------------|--------|-----------|
| main.css | 5KB | 310 | Estilos principales |
| loader.css | 2.5KB | 145 | Animación de carga |
| header.css | 1.5KB | 98 | Navegación |
| footer.css | 0.5KB | 33 | Pie de página |

### Archivos JavaScript (3)
| Archivo | Tamaño Aprox | Líneas | Propósito |
|---------|--------------|--------|-----------|
| nav.js | 1.5KB | 56 | Menú móvil |
| loader.js | 2KB | 76 | Control del loader |
| map.js | 2.5KB | 86 | Mapa responsive |

**Tamaño Total:** ~35KB (sin imágenes)

**Rendimiento:**
- ⚡ Carga ultra rápida
- 📱 100% responsive
- ♿ Accesible
- 🎨 Moderno y profesional

---

## 🚀 Lista de Tareas (Checklist)

### Antes de Publicar

**Contenido:**
- [ ] Reemplazar todos los "Nombre Placeholder"
- [ ] Actualizar información de contacto (email, teléfono, dirección)
- [ ] Cambiar ubicación del mapa de Google
- [ ] Escribir misión y visión reales
- [ ] Agregar/editar carreras técnicas
- [ ] Actualizar lista de profesores
- [ ] Agregar noticias reales

**Imágenes:**
- [ ] Crear/obtener imagen `placeholder.png`
- [ ] Tomar/conseguir fotos de profesores
- [ ] Obtener imágenes de las carreras
- [ ] Obtener imágenes de noticias
- [ ] Optimizar todas las imágenes (TinyPNG)
- [ ] Verificar que todas las imágenes cargan

**Personalización:**
- [ ] Cambiar colores del sitio (opcional)
- [ ] Modificar logo SVG del hero (opcional)
- [ ] Decidir si mantener o quitar el loader
- [ ] Ajustar tiempo del loader si lo mantienes
- [ ] Generar favicon en favicon.io
- [ ] Colocar favicon.ico en la raíz

**Testing:**
- [ ] Probar en Chrome
- [ ] Probar en Firefox
- [ ] Probar en Safari
- [ ] Probar en móvil (o usar DevTools)
- [ ] Verificar que el menú hamburguesa funciona
- [ ] Verificar que el mapa carga y es responsive
- [ ] Verificar que el loader funciona correctamente
- [ ] Revisar todas las páginas sin errores en consola

**SEO y Optimización:**
- [ ] Verificar que todas las imágenes tienen `alt` descriptivos
- [ ] Revisar títulos de página (`<title>`)
- [ ] Agregar meta description si lo deseas
- [ ] Verificar ortografía y gramática
- [ ] Comprimir imágenes

**Hosting:**
- [ ] Elegir hosting (GitHub Pages, Netlify, etc.)
- [ ] Subir todos los archivos
- [ ] Verificar que funciona online
- [ ] Configurar dominio personalizado (opcional)

---

## 🌐 Opciones de Hosting Gratuito

### GitHub Pages (Recomendado)
**Ventajas:**
- ✅ 100% Gratis
- ✅ HTTPS automático
- ✅ Fácil de actualizar (git push)
- ✅ Dominio personalizado gratis

**Pasos:**
1. Crea cuenta en [GitHub.com](https://github.com)
2. Crea un repositorio nuevo
3. Sube todos los archivos
4. Ve a Settings → Pages
5. Selecciona la rama `main`
6. ¡Tu sitio está en: `username.github.io/repositorio`!

**Tutorial:** [docs.github.com/pages](https://docs.github.com/pages)

---

### Netlify
**Ventajas:**
- ✅ Gratis
- ✅ Deploy con drag & drop
- ✅ HTTPS automático
- ✅ Dominio personalizado

**Pasos:**
1. Ve a [netlify.com](https://netlify.com)
2. Crea cuenta
3. Arrastra la carpeta del proyecto
4. ¡Listo!

---

### Vercel
**Ventajas:**
- ✅ Gratis
- ✅ Deploy automático desde GitHub
- ✅ Muy rápido

**Pasos:**
1. Ve a [vercel.com](https://vercel.com)
2. Conecta con GitHub
3. Importa repositorio
4. Deploy automático

---

## 📚 Recursos Adicionales

### Herramientas de Diseño
- **Canva** - [canva.com](https://canva.com) - Crear imágenes
- **Figma** - [figma.com](https://figma.com) - Diseño UI/UX
- **Remove.bg** - [remove.bg](https://remove.bg) - Quitar fondos

### Iconos e Imágenes
- **Unsplash** - [unsplash.com](https://unsplash.com) - Fotos gratis
- **Pexels** - [pexels.com](https://pexels.com) - Fotos y videos gratis
- **Flaticon** - [flaticon.com](https://flaticon.com) - Iconos gratis
- **Font Awesome** - [fontawesome.com](https://fontawesome.com) - Iconos

### Optimización
- **TinyPNG** - [tinypng.com](https://tinypng.com) - Comprimir imágenes
- **Squoosh** - [squoosh.app](https://squoosh.app) - Comprimir imágenes
- **PageSpeed Insights** - [pagespeed.web.dev](https://pagespeed.web.dev) - Analizar velocidad

### Colores
- **Coolors** - [coolors.co](https://coolors.co) - Paletas de colores
- **Adobe Color** - [color.adobe.com](https://color.adobe.com) - Rueda de colores

### Favicon
- **Favicon.io** - [favicon.io](https://favicon.io) - Generar favicons
- **RealFaviconGenerator** - [realfavicongenerator.net](https://realfavicongenerator.net)

### Testing
- **BrowserStack** - [browserstack.com](https://browserstack.com) - Probar en múltiples navegadores
- **Responsively** - [responsively.app](https://responsively.app) - Ver en múltiples tamaños

---

## 📞 Soporte y Documentación

### Estructura del Código

**Cada archivo tiene comentarios que explican:**
```html
<!-- ===================================
     SECCIÓN ESPECÍFICA
     Descripción de qué hace
     =================================== -->
```

**En JavaScript:**
```javascript
/**
 * Función específica
 * @param parametro - Descripción
 * @returns - Qué devuelve
 */
```

**En CSS:**
```css
/* --- SECCIÓN --- */
/* Descripción de los estilos */
```

### Console Logs Útiles

Al abrir el sitio, verás en la consola:
```
✓ Navegación inicializada correctamente
Primera carga - Mostrando animación completa (5s)
✓ Animación completada - Marcado como cargado
✓ Loader removido del DOM
✓ Todos los recursos cargados
```

En la página de contacto también:
```
✓ Mapa actualizado a tamaño: large (800x600)
✓ Mapa inicializado
✓ Listener de resize configurado
```

**Si no ves estos mensajes**, hay un error. Revisa la consola para ver qué falló.

---

## 🎯 Próximos Pasos Sugeridos

### Funcionalidades Adicionales (Opcional)

**1. Formulario de Contacto**
- Agregar form en `contacto.html`
- Usar Formspree o Netlify Forms (gratis)

**2. Galería de Fotos**
- Crear nueva página `galeria.html`
- Usar Lightbox o Fancybox

**3. Sistema de Blog**
- Expandir `noticias.html`
- Agregar páginas individuales de noticias

**4. Redes Sociales**
- Agregar íconos en footer
- Links a Facebook, Instagram, etc.

**5. WhatsApp Button**
- Botón flotante para contacto directo
```html
<a href="https://wa.me/5075555555" class="whatsapp-btn">
  💬 Chat
</a>
```

**6. Google Analytics**
- Agregar código de tracking
- Medir visitas y comportamiento

---

## 📄 Licencia y Créditos

**© 2025 Instituto Profesional y Técnico Don Bosco**  
Todos los derechos reservados.

**Sistema creado con:**
- HTML5
- CSS3 (Flexbox, Grid, Animations)
- JavaScript Vanilla (ES6)
- Google Maps Embed API

**Sin dependencias externas** (excepto Google Maps)

---

## 📝 Historial de Versiones

**v1.0** - Enero 2025
- ✅ Sistema modular completo
- ✅ 5 páginas HTML
- ✅ 4 módulos CSS
- ✅ 3 scripts JavaScript
- ✅ Animación de carga con caché
- ✅ Responsive design completo
- ✅ Mapa responsive automático
- ✅ 100% documentado

---

## 🎓 ¡Tu Sitio Está Listo!

Has completado el sistema web para IPT Don Bosco. Este README te guiará en cualquier modificación que necesites hacer.

**Recuerda:**
1. 📖 Todo está documentado en el código
2. 🔍 Usa Ctrl+F para buscar en este README
3. 🐛 Revisa la consola (F12) si algo no funciona
4. 💡 Los console.log te ayudarán a debugging
5. 🎨 Personaliza según tus necesidades

**¿Necesitas más ayuda?**
- Revisa los comentarios en cada archivo
- Busca en este README
- Consulta la sección "Solución de Problemas"

---

**Última actualización:** Enero 2025  
**Versión:** 1.0  
**Mantenedor:** Tu Instituto  

¡Éxito con tu nuevo sitio web! 🚀