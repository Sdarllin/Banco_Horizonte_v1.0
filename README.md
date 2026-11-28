# 🏦 Banco Horizonte — Portal Institucional de Banca Múltiple (RD)

Portal web institucional original diseñado bajo los estándares de arquitectura de la **Banca Múltiple de la República Dominicana**, tomando como referencia estructural los portales financieros modernos (como Banreservas, Banco Popular y Banco BHD), pero creado desde cero con identidad visual, paleta cromática y contenido 100 % originales.

---

## 🎯 Objetivo del Proyecto

Diseñar y desarrollar una interfaz bancaria completa que demuestre:
1. **Arquitectura de información financiera** clara, jerárquica y orientada al usuario.
2. **Estructura de menús y submenús multinivel (Mega-Menús) construidos con CSS puro** (`:hover`, `:focus-within` y *checkbox hack* responsivo).
3. **Contenido textual completo y contextualizado** por cada opción del menú (Cuentas, Tarjetas, Préstamos, Inversiones, Seguros y canales institucionales).
4. **Herramientas interactivas funcionales** en JavaScript modular sin dependencias de frameworks pesados.

---

## 📁 Estructura de Archivos y Enlaces

El proyecto está organizado de manera modular separando responsabilidades entre marcado, hojas de estilo, lógica de negocio y recursos gráficos:

```text
banco-horizonte/
├── index.html                 # Estructura semántica principal (HTML5) y enlaces a CSS/JS/SVG
├── README.md                  # Documentación técnica y guía de despliegue del proyecto
├── assets/
│   └── logo-horizonte.svg     # Isotipo vectorial institucional (favicon, header, footer y modal)
├── css/
│   ├── styles.css             # Variables CSS (:root), tipografía, sistema de grillas, botones y footer
│   ├── menus.css              # Barra de segmentos, mega-menús desplegables CSS y menú móvil
│   └── components.css         # Carrusel hero, accesos rápidos, calculadoras, vista detalle y modal
└── js/
    ├── data.js                # Base de datos con los textos, beneficios y requisitos por opción de menú
    ├── calculators.js         # Simulador de préstamos (amortización francesa) y conversor de divisas
    └── app.js                 # Controlador del carrusel, enrutador dinámico de vistas y teclado virtual
```

---

## 🧩 Arquitectura y Funcionalidades Principales

### 1. Sistema de Navegación y Mega-Menús con CSS (`css/menus.css`)
* **Barra Superior de Segmentos:** Permite alternar entre los perfiles *Personal*, *Empresarial* y *Horizonte Preferente*, actualizando dinámicamente la barra informativa superior.
* **Encabezado Fijo (*Sticky Header*):** Mantiene accesible la identidad visual, las categorías principales y el botón de acceso a banca en línea durante el desplazamiento.
* **Mega-Menús Desplegables con CSS Puro:** Activados mediante pseudo-clases `:hover` y `:focus-within` (garantizando accesibilidad por teclado) con transiciones suaves de opacidad y desplazamiento (`transform: translateY`), organizados en 3 columnas: subcategorías detalladas y tarjeta promocional destacada.
* **Menú Móvil Responsivo:** Implementado mediante la técnica *Checkbox Hack* (`#mobile-menu-toggle:checked`) que despliega un panel lateral adaptable en pantallas menores a `980px`.

### 2. Contenido Textual Dinámico por Opción (`js/data.js` & `js/app.js`)
Al hacer clic en cualquiera de las **20 opciones de productos** o en las **6 secciones institucionales** del menú y pie de página, la aplicación renderiza dinámicamente una vista de detalle con:
* Ruta de navegación (*Breadcrumb*) para regresar al inicio.
* Indicadores clave (tasas referenciales, montos mínimos de apertura, plazos).
* Descripción comercial, lista de beneficios y requisitos de solicitud en República Dominicana.
* Formulario funcional de solicitud en línea con generación de número de seguimiento (`#BH-XXXXXX`).

### 3. Herramientas Financieras Interactivas (`js/calculators.js`)
* **Simulador de Préstamos en Pesos Dominicanos (`RD$`):** Calcula la cuota mensual estimada mediante la fórmula de amortización francesa ajustando automáticamente tasas y topes según el tipo de crédito (*Personal*, *Vehículo* o *Hipotecario*).
* **Tabla y Conversor de Divisas:** Muestra tasas de compra y venta referenciales para **USD**, **EUR** y **CAD**, permitiendo calcular equivalencias en tiempo real.

### 4. Acceso a "TuBanco en Línea" con Teclado Virtual (`index.html` & `js/app.js`)
* Ventana modal interactiva que incorpora un **teclado numérico aleatorio** generado dinámicamente en cada apertura para simular medidas de seguridad bancaria contra *keyloggers*.

---

## 🚀 Cómo Ejecutar o Publicar el Proyecto

### Ejecución Local
1. Descarga o descomprime la carpeta `banco-horizonte/`.
2. Haz doble clic sobre el archivo `index.html` para abrirlo directamente en cualquier navegador moderno (Chrome, Edge, Firefox, Safari), o ábrelo mediante la extensión **Live Server** en Visual Studio Code.

### Despliegue en Línea (Para obtener URL de entrega)
* **Netlify Drop:** Ingresa a [app.netlify.com/drop](https://app.netlify.com/drop) y arrastra la carpeta `banco-horizonte/` para obtener una URL pública `HTTPS` al instante.
* **GitHub Pages:** Sube los archivos a un repositorio público en GitHub, ve a **Settings → Pages**, selecciona la rama `main` y guarda para generar el enlace web.

---

## 📋 Nota Académica

Este sitio web es un producto **100 % original** desarrollado con fines educativos para demostrar el diseño de arquitectura web bancaria, maquetación modular en HTML5/CSS3 y programación interactiva en JavaScript Vanilla. La entidad **Banco Horizonte, S.A.** es ficticia y sus tasas se muestran únicamente con carácter ilustrativo.