# La Casita de Ginger 🎄🍪

Sitio web oficial de **La Casita de Ginger**, pastelería temática ubicada en Chillán, Chile, donde la magia y los sabores de la Navidad se viven durante los 365 días del año.

## 🌐 Enlace de Despliegue
* **Sitio en producción (Netlify):** [https://casita-ginger.netlify.app/](https://casita-ginger.netlify.app/)
* **Repositorio en GitHub:** `https://github.com/TU-USUARIO/TU-REPOSITORIO`

---

## 📋 Descripción del Proyecto
Este proyecto fue desarrollado como evaluación final de la asignatura de Diseño Web. El objetivo principal es presentar la identidad de marca del emprendimiento, exhibir su catálogo de repostería artesanal y facilitar la gestión de pedidos y consultas de clientes de manera directa, rápida y responsiva tanto en escritorio como en dispositivos móviles.

---

## ✨ Funcionalidades Implementadas

* **Navegación unificada y responsiva:** Acceso directo a las secciones de *Inicio*, *Productos* y *Contacto y Pedidos*, adaptado a pantallas móviles y de escritorio mediante Bootstrap 4.1.3 y estilos personalizados.
* **Filtro dinámico de catálogo:** Permite filtrar los productos por categoría (*Todos*, *Tortas*, *Galletas y Repostería*) mediante manipulación del DOM.
* **Carrito de compras interactivo:**
  * Agregar productos al carrito con cálculo automático del total en pesos chilenos (CLP).
  * Control de cantidades (sumar, restar o eliminar ítems).
  * Persistencia de datos en el navegador mediante `localStorage`.
  * Generación automática de resumen de pedido para envío directo por **WhatsApp**.
* **Formulario de contacto y cotización:** Selector dinámico de productos con actualización de valor de referencia en tiempo real, validación de campos y generación de enlaces directos a correo electrónico (`mailto:`) y WhatsApp (`wa.me`).
* **Botón flotante de navegación rápida:** Acceso directo para volver suavemente al inicio de la página (`window.scrollTo`).

---

## 🛠️ Tecnologías Utilizadas

* **HTML5:** Estructura semántica (`header`, `nav`, `main`, `section`, `form`, `footer`).
* **CSS3 & Bootstrap 4.1.3:** Grilla responsiva, tipografías personalizadas (`fonts.css`) y hoja de estilos de marca (`plugins.css`).
* **JavaScript (Vanilla JS):** Manejo de eventos del DOM, lógica del carrito, filtros, validaciones y persistencia con `localStorage` (`casita-ginger.js`).
* **Despliegue:** GitHub y Netlify.

---

## 📁 Estructura del Proyecto

```text
la-casita-de-ginger/
├── index.html              # Página principal del sitio
├── README.md               # Documentación del proyecto
├── css/
│   ├── fonts.css           # Definición de fuentes tipográficas
│   └── plugins.css         # Estilos personalizados y responsividad
├── js/
│   └── casita-ginger.js    # Lógica del carrito, filtros, formularios y navegación
├── images/                 # Recursos gráficos, logo y fotografías de productos
└── fonts/                  # Archivos de fuentes locales